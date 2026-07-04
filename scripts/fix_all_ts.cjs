const fs = require('fs');

// 1. Fix learningPaths.ts
try {
  let lp = fs.readFileSync('src/data/learningPaths.ts', 'utf8');
  // First, we know Course objects have `level: "..."` and then `difficulty: "..."`
  // We can just remove difficulty if it is inside a Course, but regex might be tricky.
  // Actually, we can just replace ALL `difficulty: "Easy/Medium/Hard"` with valid values first:
  lp = lp.replace(/difficulty:\s*[\'\"]Easy[\'\"]/g, 'difficulty: "Beginner"');
  lp = lp.replace(/difficulty:\s*[\'\"]Medium[\'\"]/g, 'difficulty: "Intermediate"');
  lp = lp.replace(/difficulty:\s*[\'\"]Hard[\'\"]/g, 'difficulty: "Advanced"');
  
  // To remove difficulty from Course, we notice that Course is in `courses: [ { ... }, ]`. 
  // An easier way is just to remove 'difficulty: "..."' if it's on a line inside courses.
  // Wait, I can just use a global regex:
  // Since we don't know exactly where it is, let's just parse the TS by string matching:
  // Let's replace `\s+difficulty:\s*['"](?:Beginner|Intermediate|Advanced)['"]` but ONLY if there is a `level: ` in the same object block?
  // Let's just do a simpler trick: `courses` arrays contain objects with `level` and `difficulty`.
  // Wait! The easiest is to just add `difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';` to the `Course` interface!
  // That instantly solves the error without parsing!
  lp = lp.replace(/export interface Course \{[\s\S]*?lessons:\s*number;\n\}/, 
    "export interface Course {\n  id: string;\n  title: string;\n  duration: string;\n  level: 'Beginner' | 'Intermediate' | 'Advanced';\n  lessons: number;\n  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';\n}");
  fs.writeFileSync('src/data/learningPaths.ts', lp);
} catch (e) { console.error(e); }

// 2. Fix kedaLabs.ts
try {
  let keda = fs.readFileSync('src/data/kedaLabs.ts', 'utf8');
  // "options does not exist in type { text: string; explanation: string; }"
  keda = keda.replace(/options:\s*\[[\s\S]*?\],?/g, ''); // Removes any `options: [...]` block
  fs.writeFileSync('src/data/kedaLabs.ts', keda);
} catch (e) { console.error(e); }

// 3. Fix kubecostLabs.ts
try {
  let kubecost = fs.readFileSync('src/data/kubecostLabs.ts', 'utf8');
  kubecost = kubecost.replace(/environment:\s*['"]k8s-kubecost['"]/g, "environment: 'kubernetes'");
  fs.writeFileSync('src/data/kubecostLabs.ts', kubecost);
} catch (e) { console.error(e); }

