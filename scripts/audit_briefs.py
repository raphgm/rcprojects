import os
import json
import re
import urllib.request
import urllib.error

# Config standard paths
WORKSPACE = "/Users/raphaelgab-momoh/rcprojects"
LABVIEW_PATH = os.path.join(WORKSPACE, "src/components/LabView.tsx")
ENV_PATH = os.path.join(WORKSPACE, ".env")

def load_env_vars():
    env_vars = {}
    if not os.path.exists(ENV_PATH):
        return env_vars
    with open(ENV_PATH, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" in line:
                key, val = line.split("=", 1)
                env_vars[key.strip()] = val.strip()
    return env_vars

def extract_quest_themes():
    with open(LABVIEW_PATH, "r", encoding="utf-8") as f:
        content = f.read()
    
    start_tag = "const QUEST_THEMES: Record<string,"
    start_idx = content.find(start_tag)
    if start_idx == -1:
        print("QUEST_THEMES start not found.")
        return {}
    
    # Find the closing }; of the object definition
    block_start = content.find("= {", start_idx) + 3
    block_end = content.find("};", block_start)
    if block_end == -1:
        print("QUEST_THEMES end not found.")
        return {}
        
    block_content = content[block_start:block_end].strip()
    lines = block_content.split("\n")
    themes = {}
    
    for line in lines:
        line = line.strip()
        if not line or line.startswith("//"):
            continue
        
        # Match pattern: 'key': { ... briefing: '...', winCondition: '...' }
        key_match = re.match(r"^['\"]([^'\"]+)['\"]\s*:\s*\{(.*?)\},?$", line)
        if key_match:
            key = key_match.group(1)
            props = key_match.group(2)
            
            briefing_m = re.search(r"briefing:\s*['\"](.*?)['\"]", props)
            win_m = re.search(r"winCondition:\s*['\"](.*?)['\"]", props)
            label_m = re.search(r"label:\s*['\"](.*?)['\"]", props)
            callsign_m = re.search(r"callsign:\s*['\"](.*?)['\"]", props)
            
            themes[key] = {
                "label": label_m.group(1) if label_m else "",
                "callsign": callsign_m.group(1) if callsign_m else "",
                "briefing": briefing_m.group(1) if briefing_m else "",
                "winCondition": win_m.group(1) if win_m else ""
            }
    return themes

def run_audit():
    env = load_env_vars()
    api_key = env.get("GROQ_API_KEY")
    model = env.get("GROQ_SMART_MODEL", "llama-3.3-70b-versatile")
    
    if not api_key:
        print("ERROR: GROQ_API_KEY not found in .env file.")
        return

    themes = extract_quest_themes()
    if not themes:
        print("No quest themes to audit.")
        return

    projects_path = os.path.join(WORKSPACE, "src/data/projects.ts")
    with open(projects_path, "r", encoding="utf-8") as f:
        projects_data = f.read()

    print(f"Loaded {len(themes)} quest themes. Initializing Groq audit agent using model: {model}...")

    # Formulate prompts
    system_instructions = (
        "You are an expert Content Quality Assurance Agent. Analyze the Quest Briefings and Win Conditions of each project "
        "against their actual target step implementations and verify if they are accurate. "
        "Determine if they describe the step flow correctly, match the tools involved, and contain no misleading context. "
        "Return a JSON object conforming exactly to this JSON schema:\n"
        "{\n"
        "  \"labs_audited\": [\n"
        "    {\n"
        "      \"project_id\": \"string\",\n"
        "      \"is_accurate\": true,\n"
        "      \"general_findings\": \"string\",\n"
        "      \"steps_audit\": [\n"
        "        {\n"
        "          \"step_id\": \"string\",\n"
        "          \"step_title\": \"string\",\n"
        "          \"is_accurate\": true,\n"
        "          \"step_findings\": \"string\"\n"
        "        }\n"
        "      ],\n"
        "      \"suggested_briefing\": \"string\",\n"
        "      \"suggested_win_condition\": \"string\"\n"
        "    }\n"
        "  ]\n"
        "}"
    )

    user_prompt = (
        f"Here is the quest themes dictionary containing briefings and win conditions:\n"
        f"{json.dumps(themes, indent=2)}\n\n"
        f"Here is a summary list of projects with their step definitions from the data source:\n"
        f"{projects_data[:30000]} # First 30k chars for context\n\n"
        f"Please run the full audit and output the JSON report."
    )

    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": system_instructions},
            {"role": "user", "content": user_prompt}
        ],
        "response_format": {"type": "json_object"},
        "temperature": 0.2
    }

    print("Sending audit request to Groq API...")
    import ssl
    context = ssl._create_unverified_context()
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
    
    try:
        with urllib.request.urlopen(req, context=context) as res:
            response_data = json.loads(res.read().decode("utf-8"))
            content = response_data["choices"][0]["message"]["content"]
            data = json.loads(content)
            
            report_path = "/Users/raphaelgab-momoh/.gemini/antigravity/brain/e7ceafe7-9117-448f-b7d2-c6c1771eb20e/brief_audit_report.md"
            with open(report_path, "w", encoding="utf-8") as f:
                f.write("# Quest Briefing Accuracy Audit Report\n\n")
                f.write("Generated by the **Groq Content Quality Assurance Agent**.\n\n")
                
                f.write("| Project ID | Is Accurate? | General Findings | Suggested Briefing | Suggested Win Condition |\n")
                f.write("|---|---|---|---|---|\n")
                
                for lab in data.get("labs_audited", []):
                    status = "✅ Yes" if lab["is_accurate"] else "❌ No"
                    f.write(f"| `{lab['project_id']}` | {status} | {lab['general_findings']} | {lab['suggested_briefing']} | {lab['suggested_win_condition']} |\n")
                
                f.write("\n## Step-by-Step Verification Details\n\n")
                for lab in data.get("labs_audited", []):
                    f.write(f"### Lab: `{lab['project_id']}`\n")
                    f.write(f"- **General Findings**: {lab['general_findings']}\n\n")
                    f.write("| Step ID | Step Title | Accurate? | Findings |\n")
                    f.write("|---|---|---|---|\n")
                    for step in lab.get("steps_audit", []):
                        step_status = "✅" if step["is_accurate"] else "❌"
                        f.write(f"| `{step['step_id']}` | {step['step_title']} | {step_status} | {step['step_findings']} |\n")
                    f.write("\n---\n\n")
            
            print(f"Audit completed successfully! Report saved to {report_path}")
            
    except urllib.error.HTTPError as e:
        print("HTTP Error:", e.code, e.read().decode("utf-8"))
    except Exception as e:
        print("Error processing request:", e)

if __name__ == "__main__":
    run_audit()
