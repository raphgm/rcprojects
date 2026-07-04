import { courseContents } from '../src/data/courseContent';

const targetCourses = [
  'devops-intro', 'cicd-pipelines', 'iac-terraform', 'ansible-config', 
  'jenkins-mastery', 'devops-k8s', 'sre-fundamentals', 'devops-monitoring', 
  'devsecops-pipeline', 'gitops-argo-flux', 'pulumi-automation',
  'docker-fundamentals', 'k8s-docker-orchestration'
];

const lessons = [];

for (const c of courseContents) {
  if (targetCourses.includes(c.courseId)) {
    for (const l of c.lessons) {
      if (l.demoType === 'terminal' || !l.demoType) { // Usually fallback lessons have demoType 'terminal'
        lessons.push({
          id: l.id,
          title: l.title,
          courseId: c.courseId,
          type: l.demoType || 'terminal'
        });
      }
    }
  }
}

console.log(JSON.stringify(lessons, null, 2));
