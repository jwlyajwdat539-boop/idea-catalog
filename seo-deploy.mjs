import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
const projects = process.env.SITE_NAME === 'idea-projects' || process.env.URL === 'https://idea-projects.netlify.app';
const origin = projects ? 'https://idea-projects.netlify.app' : 'https://idea-catalog.netlify.app';
mkdirSync('dist', { recursive: true });
cpSync('media', 'dist/media', { recursive: true });
let html = readFileSync(projects ? 'projects.html' : 'index.html', 'utf8');
// Keep media byte-for-byte while making the initial HTML smaller.
mkdirSync('dist/media/catalog', { recursive: true });
html = html.replace(/data:(image\/(?:png|webp|jpeg)|video\/mp4|font\/woff2);base64,([A-Za-z0-9+/=]+)/g, (_, mime, encoded) => {
  const bytes = Buffer.from(encoded, 'base64');
  const type = mime.split('/')[1];
  const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 20)}.${type === 'jpeg' ? 'jpg' : type}`;
  writeFileSync(`dist/media/catalog/${name}`, bytes);
  return `/media/catalog/${name}`;
});
writeFileSync('dist/index.html', html);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`);
writeFileSync('dist/_redirects', projects
  ? '/projects.html / 301\n/projects / 301\n/index.html / 301\n'
  : '/projects.html https://idea-projects.netlify.app/ 301\n/projects https://idea-projects.netlify.app/ 301\n/index.html / 301\n');
console.log(`Prepared ${origin} from ${projects ? 'projects.html' : 'index.html'}`);
