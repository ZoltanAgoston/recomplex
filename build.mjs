#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import site from './content/hu.js';
import { renderHome } from './templates/home.mjs';
import { renderDivision } from './templates/division.mjs';
import { renderLegal } from './templates/legal.mjs';
import { renderComingSoon, CS_LANGS, csPath } from './templates/coming-soon.mjs';

const git = (cmd) => { try { return execSync(cmd, {encoding:'utf8'}).trim(); } catch { return 'unknown'; } };
const env = process.env;
site.buildInfo = {
  version: JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url))).version,
  branch: env.VERCEL_GIT_COMMIT_REF || git('git rev-parse --abbrev-ref HEAD'),
  commit: env.VERCEL_GIT_COMMIT_SHA ? env.VERCEL_GIT_COMMIT_SHA.slice(0, 7) : git('git rev-parse --short HEAD'),
};

// A szezonális váltógomb csak a teszt (nem production) környezetben jelenik meg
site.seasonSwitcher = env.VERCEL_ENV !== 'production';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');

const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

const copyDir = (from, to) => {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.name === 'source' || entry.name.startsWith('.')) continue;
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else fs.copyFileSync(src, dst);
  }
};

const baseFor = (relPath) => {
  const depth = path.dirname(relPath).split(path.sep).filter((d) => d && d !== '.').length;
  return depth ? '../'.repeat(depth) : './';
};

rm(DIST);
fs.mkdirSync(DIST, { recursive: true });
copyDir(path.join(ROOT, 'assets', 'css'), path.join(DIST, 'assets', 'css'));
copyDir(path.join(ROOT, 'assets', 'js'), path.join(DIST, 'assets', 'js'));
copyDir(path.join(ROOT, 'assets', 'img'), path.join(DIST, 'assets', 'img'));

/* Coming soon mód (recomplex.hu production): `node build.mjs --coming-soon`
   Csak egy "Hamarosan" oldal készül, a teljes oldal nem kerül ki élesre. */
if (process.argv.includes('--coming-soon')) {
  fs.copyFileSync(path.join(ROOT, 'assets', 'img', 'original-emblem.png'), path.join(DIST, 'favicon.png'));
  // Négy nyelv: / (magyar), /en/, /de/, /es/
  for (const lang of CS_LANGS) {
    write(path.join(DIST, csPath(lang).slice(1), 'index.html'), renderComingSoon(site, lang));
  }
  write(path.join(DIST, '404.html'), renderComingSoon(site, 'hu'));
  write(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: https://recomplex.hu/sitemap.xml\n`);
  write(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${CS_LANGS.map((l) => `  <url><loc>https://recomplex.hu${csPath(l)}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log('✓ coming soon build kész');
  process.exit(0);
}

write(path.join(DIST, 'index.html'), renderHome(site, { base: baseFor('index.html'), path: '/' }));

for (const page of Object.values(site.pages)) {
  const rel = path.join(page.slug, 'index.html');
  write(path.join(DIST, rel), renderDivision(site, page, { base: baseFor(rel), path: page.href }));
}

write(path.join(DIST, 'legal', 'index.html'), renderLegal(site, { base: baseFor('legal/index.html'), path: '/legal/' }));

write(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: https://recomplex.hu/sitemap.xml\n`);
const urls = ['/', ...Object.values(site.pages).map(p => p.href), '/legal/'];
write(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>https://recomplex.hu${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.copyFileSync(path.join(ROOT, 'assets', 'img', 'original-emblem.png'), path.join(DIST, 'favicon.png'));

console.log('✓ build kész', urls);
