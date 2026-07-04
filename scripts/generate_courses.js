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

  const project = new Project();
  
  // 1. Get all courses from learningPaths.ts for the target paths
  const learningPathsFile = project.addSourceFileAtPath('src/data/learningPaths.ts');
  const lpArray = learningPathsFile.getVariableDeclaration('learningPaths')?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  
  const targetPaths = [
    'ckad', 'docker', 'k8s-helm', 'k8s-terraform', 'k8s-argocd', 
    'k8s-prometheus', 'k8s-grafana', 'k8s-fluentd', 'k8s-istio', 
    'k8s-nginx-ingress', 'k8s-keda', 'k8s-vault', 'k8s-opa', 
    'k8s-kubecost', 'k8s-crossplane', 'k8s-cilium', 'k8s-kubeflow', 
    'k8s-mlflow', 'k8s-kserve', 'k8s-ollama', 'k8s-envoy', 
    'k8s-inference-gateway'
  ];
  const neededCourses = []; // { id, title, pathId }

  if (lpArray) {
    for (const element of lpArray.getElements()) {
      if (element.getKind() === SyntaxKind.ObjectLiteralExpression) {
        const idProp = element.getProperty('id');
        const pathId = idProp ? idProp.getInitializer().getText().replace(/['"]/g, '') : null;
        if (targetPaths.includes(pathId)) {
          const coursesProp = element.getProperty('courses');
          if (coursesProp) {
            const coursesArray = coursesProp.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
            if (coursesArray) {
              for (const c of coursesArray.getElements()) {
                 const cId = c.getProperty('id')?.getInitializer().getText().replace(/['"]/g, '');
                 const cTitle = c.getProperty('title')?.getInitializer().getText().replace(/['"]/g, '');
                 if (cId) neededCourses.push({ id: cId, title: cTitle, pathId });
              }
            }
          }
        }
      }
    }
  }

  // 2. Check which courses already exist in courseContent.ts
  const courseContentFile = project.addSourceFileAtPath('src/data/courseContent.ts');
  const ccArray = courseContentFile.getVariableDeclaration('courseContents')?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
  if (!ccArray) {
    console.error("courseContents array not found.");
    return;
  }

  const existingCourseIds = new Set();
  for (const element of ccArray.getElements()) {
    if (element.getKind() === SyntaxKind.ObjectLiteralExpression) {
      const cId = element.getProperty('courseId')?.getInitializer().getText().replace(/['"]/g, '');
      if (cId) existingCourseIds.add(cId);
    }
  }

  console.log(`Found ${neededCourses.length} total target courses.`);
  const missingCourses = neededCourses.filter(c => !existingCourseIds.has(c.id));
  console.log(`Missing ${missingCourses.length} courses. Generating...`);

  for (const [index, course] of missingCourses.entries()) {
    console.log(`[${index + 1}/${missingCourses.length}] Generating course: ${course.id} (${course.title}) [Path: ${course.pathId}]`);
    
    let prompt = `
You are an expert technical writer and instructional designer. Generate the curriculum content for a highly technical course.
Course ID: ${course.id}
Course Title: ${course.title}
Domain: ${course.pathId}

Requirements:
1. Generate between 3 to 5 comprehensive lessons.
2. Each lesson must have: id (slug), title, content (rich markdown text), task (a short instruction), demoType (strictly 'terminal'), and commands (an array of text/explanation objects).
3. The content MUST be extremely accurate, technical, and professional.
4. Output MUST be strictly valid JSON matching this exact structure:
{
  "courseId": "${course.id}",
  "lessons": [
    {
      "id": "lesson-slug-here",
      "title": "Lesson Title",
      "content": "# Markdown Content\\n\\nDetailed explanation...",
      "task": "Do this task.",
      "demoType": "terminal",
      "commands": [
        { "text": "command-to-run", "explanation": "Why run this command." }
      ]
    }
  ]
}
    `;

    if (course.pathId === 'cka') {
      prompt += `\nCRITICAL FOR CKA: Ensure this content strictly adheres to the official CNCF Certified Kubernetes Administrator curriculum for the domain "${course.title}". It MUST be highly accurate and production-grade Kubernetes knowledge.`;
    }

    try {
      const generatedData = await callGroq(prompt, apiKey, model);
      // Clean up stringified JSON for insertion
      const newText = JSON.stringify(generatedData, null, 2).replace(/"([^"]+)":/g, '$1:');
      
      ccArray.addElement(newText);
      await project.save();
      console.log(`✅ Saved course ${course.id}`);
      
      await sleep(2000); // Rate limit buffer
    } catch (error) {
      console.error(`❌ Error generating course ${course.id}:`, error.message);
    }
  }
  console.log("Course generation complete.");
}

main().catch(console.error);
