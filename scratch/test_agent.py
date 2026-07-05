import asyncio
import os
from google.antigravity import Agent, LocalAgentConfig

async def test():
    try:
        config = LocalAgentConfig()
        async with Agent(config=config) as a:
            res = await a.chat("Hello, say 'API connection successful!'")
            print("Response:", await res.text())
    except Exception as e:
        print("ERROR:", e)

if __name__ == "__main__":
    asyncio.run(test())
