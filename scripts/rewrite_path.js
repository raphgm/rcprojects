import { Project, SyntaxKind } from 'ts-morph';
import { GoogleGenAI, Type } from '@google/genai';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  const pathId = process.argv[2];
  if (!pathId) {
    console.error("Please provide a path ID as an argument. Usage: node scripts/rewrite_path.js <path_id>");
    process.exit(1);
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("Please set GROQ_API_KEY in your .env file.");
    process.exit(1);
  }
  
  const model = process.env.GROQ_FAST_MODEL || 'llama-3.1-8b-instant';
  console.log(`Initializing Groq API (${model}) to rewrite path: ${pathId}...`);

  const project = new Project();
  const sourceFile = project.addSourceFileAtPath('src/data/learningPaths.ts');
  
  const arrayDecl = sourceFile.getVariableDeclaration('learningPaths');
  if (!arrayDecl) {
    console.error("Could not find learningPaths variable declaration.");
    return;
  }
  
  const arrayLiteral = arrayDecl.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  if (!arrayLiteral) {
    console.error("learningPaths is not an array literal.");
    return;
  }
  
  let targetNode;
  for (const element of arrayLiteral.getElements()) {
    if (element.getKind() === SyntaxKind.ObjectLiteralExpression) {
      const idProp = element.getProperty('id');
      if (idProp && idProp.getInitializer().getText().replace(/['"]/g, '') === pathId) {
        targetNode = element;
        break;
      }
    }
  }

  if (!targetNode) {
    console.error(`Path '${pathId}' not found in learningPaths.`);
    return;
  }

  // Extract raw text to send to Groq
  const targetText = targetNode.getText();

  let prompt = `
You are an expert software engineer, technical writer, and educator. Please rewrite the following '${pathId}' learning path curriculum data (courses and projects) to ensure industry accuracy, high standards, and a cohesive learning journey.

Here are the requirements:
1. Standardize all project IDs to be lowercase slugs (e.g., instead of '1', use 'linux-server-setup').
2. Ensure course and project titles and descriptions (if any) are professional, accurate, and free of errors. No random or redundant redundant wording.
3. Ensure the duration, level, and difficulty are realistic.
4. Keep the exact same interface structure (courses with id, title, duration, level, lessons and projects with id, title, difficulty, estimatedTime).
5. Ensure the topics accurately reflect standard ${pathId} skillsets without redundancy.
6. The top level properties (id, title, icon, color, skills, coursesCount, projectsCount) should be preserved or updated carefully if counts change.
7. Be concise, clear, and ensure no random redundant commands or fluff in the descriptions.
8. ALWAYS return strictly valid JSON matching the provided original structure.
`;

  if (pathId === 'cka') {
    prompt += `
CRITICAL FOR CKA: 
You MUST follow the official CNCF exam curriculum and guidelines. Ensure the courses and projects strictly cover the 5 domains: Cluster Architecture, Workloads & Scheduling, Services & Networking, Storage, and Troubleshooting. It MUST be accurate to the real CKA exam. Generate a robust list of 5 courses and at least 20 hands-on projects/labs for CKA.
`;
  }

  prompt += `
Original Data:
${targetText}
  `;

  console.log(`Calling Groq to rewrite ${pathId} path...`);
  try {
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
      throw new Error(`Groq API Error: ${response.status} ${response.statusText}\\n${errText}`);
    }

    const data = await response.json();
    const newData = JSON.parse(data.choices[0].message.content);
    
    // Replace the node text by stringifying the JSON object and making keys unquoted (valid JS)
    const newText = JSON.stringify(newData, null, 2)
      .replace(/"([^"]+)":/g, '$1:'); // simple quote removal for keys
    
    targetNode.replaceWithText(newText);
    await project.save();
    console.log(`Successfully rewrote ${pathId} path in src/data/learningPaths.ts`);
  } catch (error) {
    console.error("Error generating or saving content:", error);
  }
}

main().catch(console.error);
