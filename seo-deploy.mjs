import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
const projects = process.env.SITE_NAME === 'idea-projects' || process.env.URL === 'https://idea-projects.netlify.app';
const origin = projects ? 'https://idea-projects.netlify.app' : 'https://idea-catalog.netlify.app';
mkdirSync('dist', { recursive: true });
cpSync('media', 'dist/media', { recursive: true });
writeFileSync('dist/index.html', readFileSync(projects ? 'projects.html' : 'index.html'));
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`);
writeFileSync('dist/_redirects', projects
  ? '/projects.html / 301\n/projects / 301\n/index.html / 301\n'
  : '/projects.html https://idea-projects.netlify.app/ 301\n/projects https://idea-projects.netlify.app/ 301\n/index.html / 301\n');
console.log(`Prepared ${origin} from ${projects ? 'projects.html' : 'index.html'}`);
