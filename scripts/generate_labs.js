import { Project, SyntaxKind } from 'ts-morph';
import * as dotenv from 'dotenv';
import * as fs from 'fs';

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
        console.log(`[Rate Limited] Waiting 15 seconds before retrying... (${i + 1}/${retries})`);
        await sleep(15000);
        continue;
      }
      throw new Error(`Groq API Error: ${response.status} ${response.statusText}\n${errText}`);
    }

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  }
  throw new Error('Groq API Error: Exceeded maximum retries for rate limits.');
}

async function generateLabsForPath(apiKey, model, projectInstance, pathId, exportName, filePath) {
  const learningPathsFile = projectInstance.getSourceFile('src/data/learningPaths.ts');
  const lpArray = learningPathsFile.getVariableDeclaration('learningPaths')?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  
  const targetProjects = [];

  if (lpArray) {
    for (const element of lpArray.getElements()) {
      if (element.getKind() === SyntaxKind.ObjectLiteralExpression) {
        const idProp = element.getProperty('id');
        const pId = idProp ? idProp.getInitializer().getText().replace(/['"]/g, '') : null;
        if (pId === pathId) {
          const projectsProp = element.getProperty('projects');
          if (projectsProp) {
            const projectsArray = projectsProp.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
            if (projectsArray) {
              for (const p of projectsArray.getElements()) {
                 const projId = p.getProperty('id')?.getInitializer().getText().replace(/['"]/g, '');
                 const projTitle = p.getProperty('title')?.getInitializer().getText().replace(/['"]/g, '');
                 if (projId) targetProjects.push({ id: projId, title: projTitle, pathId });
              }
            }
          }
        }
      }
    }
  }

  console.log(`Found ${targetProjects.length} labs for ${pathId}.`);
  if (targetProjects.length === 0) return;

  // Initialize file if not exists
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, `import { LabContent } from '../types/content';\\n\\nexport const ${exportName}: LabContent[] = [\\n];\\n`);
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

  const missingLabs = targetProjects.filter(l => !existingLabIds.has(l.id));
  console.log(`Missing ${missingLabs.length} labs in ${exportName}. Generating...`);

  for (const [index, lab] of missingLabs.entries()) {
    console.log(`[${index + 1}/${missingLabs.length}] Generating lab: ${lab.id} (${lab.title})`);
    
    let prompt = `
You are an expert technical writer and instructional designer. Generate a hands-on terminal lab.
Project ID: ${lab.id}
Project Title: ${lab.title}
Domain: ${lab.pathId}

Requirements:
1. Generate between 3 to 6 step-by-step instructions (LabSteps).
2. Each step must have: id (e.g. 'step-1'), title, instruction, summary, whyNeeded, pillarConnection, and an array of commands (with 'text' and 'explanation').
3. The content MUST be extremely accurate, technical, and professional.
4. Output MUST be strictly valid JSON matching this exact structure:
{
  "projectId": "${lab.id}",
  "environment": "kubernetes",
  "description": "Lab description here.",
  "objective": "Lab objective here.",
  "missionNumber": 1,
  "totalMissions": ${missingLabs.length},
  "xpReward": 250,
  "steps": [
    {
      "id": "step-1",
      "title": "Step Title",
      "instruction": "Do something.",
      "summary": "Short summary",
      "whyNeeded": "Why we do this.",
      "pillarConnection": "Security/Reliability/Cost",
      "repository": {
        "name": "my-lab-repo",
        "url": "https://github.com/my-lab-repo",
        "explanation": "Clone this to run locally or push your work."
      },
      "commands": [
        { "text": "command-to-run", "explanation": "Why run this command." }
      ]
    }
  ]
}

CRITICAL RULES TO FOLLOW:
- DO NOT chain commands using && or |. Keep commands atomic and simple to follow.
- Provide options or variations in the "instruction" or "detailedSteps" for users to use AKS (Azure Kubernetes Service) and EKS (Elastic Kubernetes Service) in addition to standard kubeadm, so they have the choice of platform.
- For tasks where users create manifests or code, include a "repository" block so they can choose to send their work to GitHub or test locally.
    `;

    if (lab.pathId === 'cka') {
      prompt += `\nCRITICAL FOR CKA: Ensure this content strictly adheres to the official CNCF Certified Kubernetes Administrator curriculum for the domain "${lab.title}". It MUST be highly accurate and use valid Kubernetes commands (kubectl, kubeadm, etc).`;
      prompt += `\nUse environment: 'kubernetes'.`;
    }

    try {
      const generatedData = await callGroq(prompt, apiKey, model);
      // Clean up stringified JSON for insertion
      const newText = JSON.stringify(generatedData, null, 2).replace(/"([^"]+)":/g, '$1:');
      
      targetArray.addElement(newText);
      await projectInstance.save();
      console.log(`✅ Saved lab ${lab.id}`);
      
      await sleep(2000); // Rate limit buffer
    } catch (error) {
      console.error(`❌ Error generating lab ${lab.id}:`, error.message);
    }
  }
}

async function main() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("Please set GROQ_API_KEY in your .env file.");
    process.exit(1);
  }
  const model = process.env.GROQ_FAST_MODEL || 'llama-3.1-8b-instant';

  const projectInstance = new Project();
  projectInstance.addSourceFileAtPath('src/data/learningPaths.ts');
  
  const paths = [
    { id: 'ckad', export: 'ckadLabs' },
    { id: 'docker', export: 'dockerLabs' },
    { id: 'k8s-helm', export: 'helmLabs' },
    { id: 'k8s-terraform', export: 'terraformLabs' },
    { id: 'k8s-argocd', export: 'argocdLabs' },
    { id: 'k8s-prometheus', export: 'prometheusLabs' },
    { id: 'k8s-grafana', export: 'grafanaLabs' },
    { id: 'k8s-fluentd', export: 'fluentdLabs' },
    { id: 'k8s-istio', export: 'istioLabs' },
    { id: 'k8s-nginx-ingress', export: 'nginxIngressLabs' },
    { id: 'k8s-keda', export: 'kedaLabs' },
    { id: 'k8s-vault', export: 'vaultLabs' },
    { id: 'k8s-opa', export: 'opaLabs' },
    { id: 'k8s-kubecost', export: 'kubecostLabs' },
    { id: 'k8s-crossplane', export: 'crossplaneLabs' },
    { id: 'k8s-cilium', export: 'ciliumLabs' },
    { id: 'k8s-kubeflow', export: 'kubeflowLabs' },
    { id: 'k8s-mlflow', export: 'mlflowLabs' },
    { id: 'k8s-kserve', export: 'kserveLabs' },
    { id: 'k8s-ollama', export: 'ollamaLabs' },
    { id: 'k8s-envoy', export: 'envoyLabs' },
    { id: 'k8s-inference-gateway', export: 'inferenceGatewayLabs' }
  ];

  for (const path of paths) {
    await generateLabsForPath(apiKey, model, projectInstance, path.id, path.export, `src/data/${path.export}.ts`);
  }

  console.log("Lab generation complete.");
}

main().catch(console.error);
