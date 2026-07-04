const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../src/data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

for (const file of files) {
  const filePath = path.join(dataDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // 1. Fix environment: 'k8s-...' -> 'kubernetes'
  if (content.match(/environment:\s*['"]k8s-[a-zA-Z0-9_-]+['"]/)) {
    content = content.replace(/environment:\s*['"]k8s-[a-zA-Z0-9_-]+['"]/g, "environment: 'kubernetes'");
    changed = true;
  }
  if (content.match(/environment:\s*['"]Linux['"]/)) {
    content = content.replace(/environment:\s*['"]Linux['"]/g, "environment: 'linux'");
    changed = true;
  }

  // 2. Fix options inside commands array
  if (content.match(/options:\s*\[[\s\S]*?\],?/)) {
    content = content.replace(/options:\s*\[[\s\S]*?\],?/g, '');
    changed = true;
  }
  
  // 3. Fix command string where object is expected (e.g. excelLabs.ts Type 'string' is not assignable to type '{ text: string; explanation: string; }')
  // This happens when there's `commands: ["Some command string"]` instead of objects.
  if (content.match(/commands:\s*\[\s*['"`][^'"`]+['"`]\s*\]/)) {
    // We can just find all instances of `commands: ["text"]` and replace with `commands: [{text: "text", explanation: "Execute command"}]`
    content = content.replace(/commands:\s*\[\s*(['"`][^'"`]+['"`])\s*\]/g, 'commands: [{text: $1, explanation: "Execute command"}]');
    changed = true;
  }
  
  // 4. Fix `command` inside `commands` array: `command: "..."` -> `text: "..."`
  // `error TS2353: Object literal may only specify known properties, and 'command' does not exist in type '{ text: string; explanation: string; }'.`
  if (content.match(/command:/) && file === 'excelLabs.ts') {
     content = content.replace(/command:\s*(['"`][^'"`]+['"`])/g, 'text: $1');
     changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content);
    console.log(`Fixed ${file}`);
  }
}

