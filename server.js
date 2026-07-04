// Minimal Express server to serve the Vite SPA build on Hostinger Node.js hosting.
import express from 'express';
import path from 'path';
import fs from 'fs';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const DIST = path.join(__dirname, 'dist');

// Static assets with long-term caching (filenames are hashed by Vite).
app.use(
  express.static(DIST, {
    maxAge: '1y',
    etag: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('index.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
    index: false // disable default index.html serving to handle it via the dynamic wildcard route
  })
);

// SPA fallback — inject dynamic Open Graph tags for labs and serve index.html
app.get('*', (req, res) => {
  const indexPath = path.join(DIST, 'index.html');
  if (!fs.existsSync(indexPath)) {
    return res.status(404).send('Not Found: index.html is missing. Run npm run build.');
  }

  let html = fs.readFileSync(indexPath, 'utf8');

  // Load projects metadata
  let projectsMeta = null;
  const projectsMetaPath = path.join(DIST, 'projects_meta.json');
  try {
    if (fs.existsSync(projectsMetaPath)) {
      projectsMeta = JSON.parse(fs.readFileSync(projectsMetaPath, 'utf8'));
    }
  } catch (e) {
    console.error('Failed to load projects_meta.json', e);
  }

  let lab_id = null;
  const match = req.originalUrl.match(/\/(?:lab|project)\/([a-zA-Z0-9_-]+)/);
  if (match) {
    lab_id = match[1];
  }

  let title = "Realcloud Projects";
  let description = "The world's most advanced hands-on learning platform for cloud engineers. Master real infrastructure.";
  let image = "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=800&auto=format&fit=crop";

  if (lab_id && projectsMeta && projectsMeta[lab_id]) {
    title = projectsMeta[lab_id].title + " | Realcloud Projects";
    description = projectsMeta[lab_id].description;
    image = projectsMeta[lab_id].image || image;
  }

  const replacementMetaTags = `
    <title>${title}</title>
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
  `;

  html = html.replace(/<title>[\s\S]*?<\/title>/, replacementMetaTags);
  res.set('Cache-Control', 'no-cache');
  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Realcloud Projects listening on :${PORT}`);
});
