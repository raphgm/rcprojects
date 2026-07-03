import json
import asyncio
import re
from typing import List
import pydantic
from google.antigravity import Agent, LocalAgentConfig

class Command(pydantic.BaseModel):
    text: str
    explanation: str

class StepAnalysis(pydantic.BaseModel):
    commands: list[Command]
    checkCommand: str
    expectedOutput: str

async def process_step(agent: Agent, step: dict) -> dict:
    prompt = f"""
Analyze the following lab step.
Criteria:
1. The commands must not be chained together (e.g., avoid &&, ;, || unless absolutely necessary in a single line, and instead split into separate commands in the array).
2. The explanation must be easy to read and explain what the command does clearly.
3. The checkCommand and expectedOutput must accurately verify the command output. Do not chain commands in checkCommand either if possible, or keep it very simple.

Original Step Data:
Commands: {json.dumps(step.get('commands', []))}
CheckCommand: {step.get('checkCommand')}
ExpectedOutput: {step.get('expectedOutput')}

Provide the updated commands, checkCommand, and expectedOutput that adhere to the criteria. Ensure the JSON format matches the schema perfectly.
"""
    try:
        # We use a new conversation for each to avoid history pollution
        conversation = agent.create_conversation()
        response = await conversation.chat(prompt)
        data = await response.structured_output()
        if data:
            return {
                "start": step["start"],
                "end": step["end"],
                "nodeText": step["nodeText"],
                "commands": [c for c in data.get("commands", [])],
                "checkCommand": data.get("checkCommand"),
                "expectedOutput": data.get("expectedOutput")
            }
    except Exception as e:
        print(f"Failed to process step: {e}")
    return None

async def main():
    with open('labs_data.json', 'r') as f:
        data = json.load(f)

    # Filter steps that need fixing
    needs_fix = []
    for step in data:
        has_chained = False
        for cmd in step.get('commands', []):
            text = cmd.get('text', '')
            if '&&' in text or ';' in text or '||' in text:
                has_chained = True
                break
        if has_chained:
            needs_fix.append(step)

    print(f"Total steps to fix: {len(needs_fix)}")

    config = LocalAgentConfig(response_schema=StepAnalysis)
    fixed_steps = []
    
    # Process in small batches
    async with Agent(config) as agent:
        batch_size = 5
        # For testing, let's just do 5 items first. Then we'll do the rest if it works.
        test_batch = needs_fix[:5]
        for i in range(0, len(test_batch), batch_size):
            batch = test_batch[i:i+batch_size]
            tasks = [process_step(agent, step) for step in batch]
            results = await asyncio.gather(*tasks)
            fixed_steps.extend([r for r in results if r])
            print(f"Processed {min(i+batch_size, len(test_batch))} / {len(test_batch)}")

    with open('fixed_steps.json', 'w') as f:
        json.dump(fixed_steps, f, indent=2)

if __name__ == '__main__':
    asyncio.run(main())
