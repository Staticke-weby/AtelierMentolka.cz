#!/usr/bin/env node
/**
 * Generuje statickou sitemapu z hotového `dist/` bez externího balíčku.
 *
 * Projde všechny `index.html` (a `404.html` přeskočí), vynechá statické
 * redirecty (`<meta http-equiv="refresh">`) a zbytek zapíše přímo jako:
 *   dist/sitemap.xml – seznam všech indexovatelných URL
 *
 * Spouští se na konci `npm run build` (a lze ručně `npm run sitemap`).
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://www.ateliermentolka.cz';

if (!fs.existsSync(DIST)) {
  console.error('✖ Chybí dist/ – spusť nejdřív `astro build`.');
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function escapeXml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const urls = [];
for (const file of walk(DIST)) {
  if (!file.endsWith('.html')) continue;
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === '404.html' || rel === 'dekujeme/index.html' || rel.includes('dekujeme')) continue;

  const html = fs.readFileSync(file, 'utf8');
  // Statické redirecty (meta refresh) do sitemapy nepatří.
  if (/http-equiv=["']refresh["']/i.test(html)) continue;

  let route = null;
  if (rel === 'index.html') route = '/';
  else if (rel.endsWith('/index.html')) route = '/' + rel.slice(0, -'index.html'.length);
  if (!route) continue;

  urls.push(`${SITE}${route}`);
}

const unique = [...new Set(urls)].sort();
if (unique.length === 0) {
  console.error('✖ V dist/ se nenašly žádné HTML stránky pro sitemapu.');
  process.exit(1);
}

const lastmod = new Date().toISOString();
const urlEntries = unique
  .map(
    (loc) =>
      `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

console.log(`✔ Sitemap: ${unique.length} URL -> dist/sitemap.xml`);
