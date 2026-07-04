const fs = require('fs');
const path = require('path');

const projectsFilePath = path.join(__dirname, '../src/data/projects.ts');
const distDir = path.join(__dirname, '../dist');
const metaJsonPath = path.join(distDir, 'projects_meta.json');

function main() {
  console.log('🔄 Generating dynamic Open Graph sharing index...');

  if (!fs.existsSync(distDir)) {
    console.error('❌ dist directory does not exist. Run npm run build first.');
    process.exit(1);
  }

  // 1. Read projects.ts
  const projectsContent = fs.readFileSync(projectsFilePath, 'utf8');

  // 2. Parse projects using robust regex matching id, title, description, and image
  const projectRegex = /\{\s*id:\s*['"]([^'"]+)['"][\s\S]*?title:\s*['"]([^'"]+)['"][\s\S]*?description:\s*['"]([^'"]+)['"][\s\S]*?(?:image:\s*['"]([^'"]+)['"])?/g;
  
  const projectsMeta = {};
  let match;
  while ((match = projectRegex.exec(projectsContent)) !== null) {
    const id = match[1];
    const title = match[2];
    const description = match[3];
    const image = match[4] || '';
    projectsMeta[id] = { title, description, image };
  }

  // Add explicit backup/fallback projects if regex skips any complex objects
  const fallbackProjects = {
    'linux-navigation-drill': {
      title: 'Filesystem Detective: Navigation Drill',
      description: 'Explore the Linux filesystem, locate important directories, inspect files, and search logs just as a real Linux administrator would.',
      image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=800&auto=format&fit=crop'
    },
    'advanced-git-lab': {
      title: 'Advanced Git: Rebase, Cherry-pick & Reflogs',
      description: 'Master advanced Git operations: rebasing branch histories, cherry-picking specific commits across branches, and navigating Git reflogs.',
      image: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=800&auto=format&fit=crop'
    },
    'git-hooks-lab': {
      title: 'Git Hooks & Pre-commit Automation',
      description: 'Master Git automation: write custom pre-commit validation shell checks, manage executables using chmod, and learn how to bypass pre-commit rejections.',
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop'
    },
    'ci-architecture-lab': {
      title: 'CI Architecture: Webhooks, Runners & Pipelines',
      description: 'Master continuous integration architecture: inspect pipeline workflow definitions, register self-hosted runners, fire Webhook triggers, and trace runner execution logs.',
      image: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=800&auto=format&fit=crop'
    }
  };

  const finalMeta = { ...fallbackProjects, ...projectsMeta };
  fs.writeFileSync(metaJsonPath, JSON.stringify(finalMeta, null, 2));
  console.log(`✅ Saved ${Object.keys(finalMeta).length} project metadata entries to projects_meta.json`);
  console.log('🎉 Open Graph build completed successfully!');
}

main();
