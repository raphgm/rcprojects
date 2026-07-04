const fs = require('fs');
const path = require('path');

const projectsFilePath = path.join(__dirname, '../src/data/projects.ts');
const distDir = path.join(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const indexPhpPath = path.join(distDir, 'index.php');
const htaccessPath = path.join(distDir, '.htaccess');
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
  // Ensure all our 4 key labs are present in the manifest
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

  // 3. Read index.html
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('❌ index.html not found in dist/. Cannot inject.');
    process.exit(1);
  }
  let html = fs.readFileSync(indexHtmlPath, 'utf8');

  // 4. Inject PHP metadata header block at the absolute top of the index file
  const phpHeader = `<?php
$request_uri = $_SERVER['REQUEST_URI'];
$lab_id = null;

if (preg_match('/\\/lab\\/([a-zA-Z0-9_-]+)/', $request_uri, $matches)) {
    $lab_id = $matches[1];
} elseif (preg_match('/\\/project\\/([a-zA-Z0-9_-]+)/', $request_uri, $matches)) {
    $lab_id = $matches[1];
}

$title = "Realcloud Projects";
$description = "The world's most advanced hands-on learning platform for cloud engineers. Master real infrastructure.";
$image = "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=800&auto=format&fit=crop";

if ($lab_id) {
    $meta_json = @file_get_contents(__DIR__ . '/projects_meta.json');
    if ($meta_json) {
        $projects = json_decode($meta_json, true);
        if (isset($projects[$lab_id])) {
            $p = $projects[$lab_id];
            $title = $p['title'] . " | Realcloud Projects";
            $description = $p['description'];
            if (!empty($p['image'])) {
                $image = $p['image'];
            }
        }
    }
}
?>
`;

  // 5. Insert PHP dynamic values into HTML tags
  const replacementMetaTags = `
    <title><?php echo htmlspecialchars($title); ?></title>
    <meta property="og:title" content="<?php echo htmlspecialchars($title); ?>" />
    <meta property="og:description" content="<?php echo htmlspecialchars($description); ?>" />
    <meta property="og:image" content="<?php echo htmlspecialchars($image); ?>" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="<?php echo htmlspecialchars($title); ?>" />
    <meta name="twitter:description" content="<?php echo htmlspecialchars($description); ?>" />
    <meta name="twitter:image" content="<?php echo htmlspecialchars($image); ?>" />
  `;

  // Replace existing title tag
  html = html.replace(/<title>[\s\S]*?<\/title>/, replacementMetaTags);

  // Combine phpHeader and modified html
  const phpOutput = phpHeader + html;

  fs.writeFileSync(indexPhpPath, phpOutput);
  console.log('✅ Created index.php with dynamic Open Graph injection.');

  // Clean up static index.html so Apache uses index.php for the root directory index
  if (fs.existsSync(indexHtmlPath)) {
    fs.unlinkSync(indexHtmlPath);
    console.log('✅ Removed static index.html from dist folder.');
  }

  // 6. Update .htaccess file inside dist/ to fallback to index.php
  if (fs.existsSync(htaccessPath)) {
    let htaccess = fs.readFileSync(htaccessPath, 'utf8');
    htaccess = htaccess.replace(/index\.html/g, 'index.php');
    htaccess = htaccess.replace(/FilesMatch "index\\.html"/g, 'FilesMatch "index\\.(html|php)"');
    fs.writeFileSync(htaccessPath, htaccess);
    console.log('✅ Updated .htaccess to direct routing fallback to index.php');
  } else {
    console.warn('⚠️ dist/.htaccess not found. Check public/.htaccess.');
  }

  console.log('🎉 Open Graph build injection completed successfully!');
}

main();
