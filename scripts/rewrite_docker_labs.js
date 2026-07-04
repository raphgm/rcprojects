import { Project, SyntaxKind } from 'ts-morph';
import { GoogleGenAI, Type } from '@google/genai';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Please set GEMINI_API_KEY in your .env file.");
    process.exit(1);
  }
  
  console.log("Initializing Gemini API to rewrite Docker labs...");
  const ai = new GoogleGenAI({ apiKey });

  const project = new Project();
  const sourceFile = project.addSourceFileAtPath('src/data/cloudLabs.ts');
  
  const arrayDecl = sourceFile.getVariableDeclaration('cloudLabs');
  if (!arrayDecl) {
    console.error("Could not find cloudLabs variable declaration.");
    return;
  }
  
  const arrayLiteral = arrayDecl.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  if (!arrayLiteral) {
    console.error("cloudLabs is not an array literal.");
    return;
  }
  
  // Find all Docker labs
  const dockerNodes = [];
  for (const element of arrayLiteral.getElements()) {
    if (element.getKind() === SyntaxKind.ObjectLiteralExpression) {
      const idProp = element.getProperty('projectId');
      if (idProp) {
        const idVal = idProp.getInitializer().getText().replace(/['"]/g, '');
        if (idVal.startsWith('docker') || idVal.includes('docker')) {
          dockerNodes.push(element);
        }
      }
    }
  }

  if (dockerNodes.length === 0) {
    console.error("No Docker labs found in cloudLabs.");
    return;
  }
  console.log(`Found ${dockerNodes.length} Docker labs. Processing them...`);

  for (let i = 0; i < dockerNodes.length; i++) {
    const node = dockerNodes[i];
    const rawText = node.getText();
    
    console.log(`Processing Docker Lab ${i + 1}/${dockerNodes.length}...`);

    const prompt = `
You are an expert DevOps engineer and technical writer. Please rewrite the following Docker lab from our curriculum to ensure industry accuracy and high standards.

Crucial Requirements:
1. Ensure there are NO random or redundant commands (e.g., unnecessary 'ls', redundant status checks that aren't educational, or chained commands that are hard to read).
2. Ensure terminal input/output is accurate and the checkCommand and expectedOutput are correct.
3. Keep the exact same interface structure.
4. Output the result strictly as a valid JSON object matching the Lab interface.
5. The 'commands' array should contain objects with 'text' and 'explanation'.

Original Lab Data:
${rawText}
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            // For cloudLabs, we use a generic object schema because the interface can vary slightly
            // but we expect the LLM to return valid JSON matching the input structure
            responseSchema: {
               type: Type.OBJECT
            }
        }
      });

      const newData = JSON.parse(response.text());
      
      const newText = JSON.stringify(newData, null, 2)
        .replace(/"([^"]+)":/g, '$1:'); // simple quote removal for keys
      
      node.replaceWithText(newText);
    } catch (error) {
      console.error(`Error processing lab ${i + 1}:`, error);
    }
  }
  
  await project.save();
  console.log("Successfully rewrote Docker labs in src/data/cloudLabs.ts");
}

main().catch(console.error);
