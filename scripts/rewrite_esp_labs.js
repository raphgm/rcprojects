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

async function rewriteLabFile(apiKey, model, project, filePath, arrayName) {
  const sourceFile = project.getSourceFile(filePath);
  if (!sourceFile) {
    console.error(`Could not load ${filePath}`);
    return;
  }
  
  const arrayDecl = sourceFile.getVariableDeclaration(arrayName);
  const arrayLiteral = arrayDecl?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  
  if (!arrayLiteral) {
    console.error(`${arrayName} is not an array literal in ${filePath}.`);
    return;
  }

  const elements = arrayLiteral.getElements();
  console.log(`Found ${elements.length} labs in ${arrayName}. Starting rewrite using model: ${model}...`);

  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    if (element.getKind() !== SyntaxKind.ObjectLiteralExpression) continue;

    const idProp = element.getProperty('projectId') || element.getProperty('id');
    const labId = idProp ? idProp.getInitializer().getText().replace(/['"]/g, '') : `unknown-${i}`;
    
    console.log(`Processing lab: ${labId} (${i + 1}/${elements.length})`);
    const rawText = element.getText();

    const prompt = `
You are an expert technical writer and instructional designer. Please rewrite the following lab from our Enterprise Security Simulated Risk Environment (ESP) curriculum to ensure industry accuracy and high standards.

CRITICAL REQUIREMENT:
The user has mandated that EVERY lab in the ESP curriculum must have a COMPLETELY UNIQUE "description", "objective", and steps/content that are specifically and entirely focused on the theme indicated by the "projectId" (e.g. 'esp-phishing' must strictly be about phishing, 'esp-passwords' strictly about credential hygiene, etc.). There must be NO overlap or generic repetition between different labs. 

Requirements:
1. Ensure there are NO random or redundant commands/steps.
2. Ensure terminal input/output or UI instructions are accurate.
3. Fix any spelling or grammar mistakes in titles, descriptions, and instructions.
4. Output the result strictly as a valid JSON object matching the original structure.
5. Do not lose any key properties (e.g. projectId, environment, description, objective, steps/tasks).
6. Return strictly valid JSON that matches the original object structure.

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
  project.addSourceFileAtPath('src/data/espLabs.ts');

  console.log("--- REWRITING ESP (ENTERPRISE SECURITY) LABS ---");
  await rewriteLabFile(apiKey, fastModel, project, 'src/data/espLabs.ts', 'espLabs');

  console.log("\\nAll done!");
}

main().catch(console.error);
