import { Project, SyntaxKind } from 'ts-morph';
import * as dotenv from 'dotenv';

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
      throw new Error(`Groq API Error: ${response.status} ${response.statusText}\\n${errText}`);
    }

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  }
  throw new Error('Groq API Error: Exceeded maximum retries for rate limits.');
}

async function rewritePaths(apiKey, model, project) {
  const sourceFile = project.getSourceFile('src/data/learningPaths.ts');
  if (!sourceFile) {
    console.error("Could not load src/data/learningPaths.ts");
    return;
  }
  
  const arrayDecl = sourceFile.getVariableDeclaration('learningPaths');
  const arrayLiteral = arrayDecl?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  
  if (!arrayLiteral) {
    console.error("learningPaths is not an array literal.");
    return;
  }

  const elements = arrayLiteral.getElements();
  console.log(`Found ${elements.length} learning paths. Starting rewrite using model: ${model}...`);

  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    if (element.getKind() !== SyntaxKind.ObjectLiteralExpression) continue;

    const idProp = element.getProperty('id');
    const pathId = idProp ? idProp.getInitializer().getText().replace(/['"]/g, '') : `unknown-${i}`;
    
    console.log(`Processing path: ${pathId} (${i + 1}/${elements.length})`);
    const rawText = element.getText();

    const prompt = `
You are an expert DevOps engineer, software architect, and technical writer. Please rewrite the following '${pathId}' learning path curriculum data (courses and projects) to ensure industry accuracy, high standards, and a cohesive learning journey.

Requirements:
1. Standardize all project IDs to be lowercase slugs (e.g. 'linux-server-setup').
2. Ensure course and project titles and descriptions are professional, accurate, and have NO random or redundant text.
3. Ensure the duration, level, and difficulty are realistic for the industry.
4. Keep the exact same interface structure.
5. The top level properties (id, title, icon, color, skills, coursesCount, projectsCount) should be preserved or updated carefully if counts change.
6. Be concise, clear, and ensure no fluff in the descriptions.
7. Return strictly valid JSON that matches the original object structure.

Original Data:
${rawText}
    `;

    try {
      const newData = await callGroq(prompt, apiKey, model);
      const newText = JSON.stringify(newData, null, 2).replace(/"([^"]+)":/g, '$1:');
      
      element.replaceWithText(newText);
      await project.save();
      console.log(`✅ Saved ${pathId}`);
      
      // Rate limiting for Groq
      await sleep(1500);
    } catch (error) {
      console.error(`❌ Error processing path ${pathId}:`, error.message);
    }
  }
}

async function rewriteLabs(apiKey, model, project) {
  const sourceFile = project.getSourceFile('src/data/cloudLabs.ts');
  if (!sourceFile) {
    console.error("Could not load src/data/cloudLabs.ts");
    return;
  }
  
  const arrayDecl = sourceFile.getVariableDeclaration('cloudLabs');
  const arrayLiteral = arrayDecl?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  
  if (!arrayLiteral) {
    console.error("cloudLabs is not an array literal.");
    return;
  }

  const elements = arrayLiteral.getElements();
  console.log(`Found ${elements.length} cloud labs. Starting rewrite using model: ${model}...`);

  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    if (element.getKind() !== SyntaxKind.ObjectLiteralExpression) continue;

    const idProp = element.getProperty('id');
    const labId = idProp ? idProp.getInitializer().getText().replace(/['"]/g, '') : `unknown-${i}`;
    
    console.log(`Processing lab: ${labId} (${i + 1}/${elements.length})`);
    const rawText = element.getText();

    const prompt = `
You are an expert DevOps engineer and technical writer. Please rewrite the following lab from our curriculum to ensure industry accuracy and high standards.

Requirements:
1. Ensure there are NO random or redundant commands (e.g., unnecessary 'ls', redundant status checks that aren't educational, or chained commands that are hard to read).
2. Ensure terminal input/output is accurate and the checkCommand and expectedOutput are correct.
3. Fix any spelling or grammar mistakes in titles, descriptions, and instructions.
4. Output the result strictly as a valid JSON object matching the original structure.
5. Do not lose any key properties (id, projectId, title, description, tasks).
6. The 'commands' array should contain objects with 'text' and 'explanation'.

Original Lab Data:
${rawText}
    `;

    try {
      const newData = await callGroq(prompt, apiKey, model);
      const newText = JSON.stringify(newData, null, 2).replace(/"([^"]+)":/g, '$1:');
      
      element.replaceWithText(newText);
      await project.save();
      console.log(`✅ Saved lab ${labId}`);
      
      // Rate limiting for Groq
      await sleep(1500);
    } catch (error) {
      console.error(`❌ Error processing lab ${labId}:`, error.message);
    }
  }
}

async function main() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("Please set GROQ_API_KEY in your .env file.");
    process.exit(1);
  }
  
  const fastModel = process.env.GROQ_FAST_MODEL || 'llama-3.1-8b-instant';

  console.log("Initializing Groq API...");

  const project = new Project();
  project.addSourceFileAtPath('src/data/learningPaths.ts');
  project.addSourceFileAtPath('src/data/cloudLabs.ts');

  console.log("--- STARTING LEARNING PATHS REWRITE ---");
  await rewritePaths(apiKey, fastModel, project);

  console.log("\\n--- STARTING CLOUD LABS REWRITE ---");
  await rewriteLabs(apiKey, fastModel, project);

  console.log("\\nAll done!");
}

main().catch(console.error);
