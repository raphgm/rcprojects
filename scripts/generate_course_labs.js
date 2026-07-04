import fs from 'fs';
import { Project, SyntaxKind } from 'ts-morph';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function callGroq(prompt, apiKey, model, retries = 5) {
  for (let i = 0; i < retries; i++) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        temperature: 0.2
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      if (response.status === 429) {
        console.log(`[Rate Limited] Waiting 30 seconds before retrying... (${i + 1}/${retries})`);
        await sleep(30000);
        continue;
      }
      throw new Error(`Groq API Error: ${response.status} ${response.statusText}\n${errText}`);
    }

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  }
  throw new Error('Groq API Error: Exceeded maximum retries for rate limits.');
}

async function main() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("Please set GROQ_API_KEY in your .env file.");
    process.exit(1);
  }
  const model = process.env.GROQ_FAST_MODEL || 'llama-3.1-8b-instant';

  const rawLessons = JSON.parse(fs.readFileSync('temp_lessons.json', 'utf-8'));
  console.log(`Loaded ${rawLessons.length} course lessons.`);

  const filePath = 'src/data/devopsCourseLabs.ts';
  const exportName = 'devopsCourseLabs';

  const projectInstance = new Project();
  
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, `import { LabContent } from '../types/content';\n\nexport const ${exportName}: LabContent[] = [\n];\n`);
  }
  if (!projectInstance.getSourceFile(filePath)) {
    projectInstance.addSourceFileAtPath(filePath);
  }

  const targetFile = projectInstance.getSourceFile(filePath);
  const targetArray = targetFile.getVariableDeclaration(exportName)?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  
  if (!targetArray) {
    console.error(`Array ${exportName} not found in ${filePath}`);
    return;
  }

  const existingLabIds = new Set();
  for (const element of targetArray.getElements()) {
    if (element.getKind() === SyntaxKind.ObjectLiteralExpression) {
      const pId = element.getProperty('projectId')?.getInitializer().getText().replace(/['"]/g, '');
      if (pId) existingLabIds.add(pId);
    }
  }

  const missingLabs = rawLessons.filter(l => !existingLabIds.has(l.id));
  console.log(`Missing ${missingLabs.length} course labs. Generating...`);

  // To speed this up and not overwhelm rate limits, we'll process sequentially but with strict requirements.
  for (const [index, lab] of missingLabs.entries()) {
    console.log(`[${index + 1}/${missingLabs.length}] Generating course lab: ${lab.id} (${lab.title} from ${lab.courseId})`);
    
    let prompt = `
You are an expert technical writer and instructional designer. Generate a hands-on terminal lab for a DevOps / Container course lesson.
Lesson ID (projectId): ${lab.id}
Lesson Title: ${lab.title}
Course ID: ${lab.courseId}

Requirements:
1. Generate exactly 3 to 5 step-by-step instructions (LabSteps).
2. Each step must have: id (e.g. 'step-1'), title, instruction, summary, whyNeeded, pillarConnection, and an array of commands (with 'text' and 'explanation').
3. The content MUST be extremely accurate, technical, and professional.
4. Output MUST be strictly valid JSON matching this exact structure:
{
  "projectId": "${lab.id}",
  "environment": "linux",
  "description": "Lab description related to ${lab.title}.",
  "objective": "Lab objective here.",
  "missionNumber": 1,
  "totalMissions": 1,
  "xpReward": 100,
  "steps": [
    {
      "id": "step-1",
      "title": "Step Title",
      "instruction": "Do something.",
      "summary": "Short summary",
      "whyNeeded": "Why we do this.",
      "pillarConnection": "Security/Reliability/Cost",
      "commands": [
        { "text": "command-to-run", "explanation": "Why run this command." }
      ]
    }
  ]
}

CRITICAL RULES TO FOLLOW:
- DO NOT chain commands using && or |. Keep commands atomic and simple to read.
- Use environment: 'linux' (or 'kubernetes' if it's explicitly a k8s/helm course).
- Keep the lab focused on the lesson title. Use basic standard tools like docker, kubectl, terraform, git, grep, etc.
- If it requires creating a manifest/code/CI file, write a simple multiline 'cat <<\\'EOF\\' > file' command as one of the steps, ensuring it is formatted exactly like a real YAML or config file.
- For Kubernetes related tasks, include instructions/options in the explanation on how users can connect using AKS, EKS, or kubeadm.
- Include options in the explanation for users who want to perform the task locally on their computers, and include the commands needed to send their end results to GitHub (e.g. git add, git commit, git push).
    `;

    try {
      const generatedData = await callGroq(prompt, apiKey, model);
      // Clean up stringified JSON for insertion
      const newText = JSON.stringify(generatedData, null, 2).replace(/"([^"]+)":/g, '$1:');
      
      targetArray.addElement(newText);
      await projectInstance.save();
      console.log(`✅ Saved course lab ${lab.id}`);
      
      await sleep(3000); // Rate limit buffer increased
    } catch (error) {
      console.error(`❌ Error generating course lab ${lab.id}:`, error.message);
    }
  }
}

main().catch(console.error);
