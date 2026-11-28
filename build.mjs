#!/usr/bin/env node
/**
 * Builds the static site for recomplex.hu.
 *   node build.mjs
 *
 * Output goes to dist/ and is plain HTML — upload it to any static host.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import en from './content/en.js';
import hu from './content/hu.js';
import ro from './content/ro.js';
import es from './content/es.js';

import { renderPage } from './templates/page.mjs';
import { renderLegal } from './templates/legal.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://recomplex.hu';

const LANGS = { en, hu, ro, es };
const ORDER = ['en', 'hu', 'ro', 'es'];

const rm = (target) => fs.rmSync(target, { recursive: true, force: true });
const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return file;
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

/* Solo se publica lo que la web usa; el resto de variantes queda en el repo. */
const PUBLISHED_IMG = [
  'favicon.png', 'rcx-mark-color.png', 'rcx-r.png',
  'og-en.png', 'og-es.png', 'og-hu.png', 'og-ro.png',
  'upload-1.png', 'upload-2.png', 'upload-3.png', 'upload-4.png', 'upload-5.png',
  'departify-logo-circle.png',
];

/* ------------------------------------------------------------------ build -- */
rm(DIST);
fs.mkdirSync(DIST, { recursive: true });

copyDir(path.join(ROOT, 'assets', 'css'), path.join(DIST, 'assets', 'css'));
copyDir(path.join(ROOT, 'assets', 'js'), path.join(DIST, 'assets', 'js'));
fs.mkdirSync(path.join(DIST, 'assets', 'img'), { recursive: true });
for (const name of PUBLISHED_IMG) {
  fs.copyFileSync(path.join(ROOT, 'assets', 'img', name), path.join(DIST, 'assets', 'img', name));
}

const pageAlternates = ORDER.map((code) => ({ code, href: LANGS[code].url }));
const legalAlternates = ORDER.map((code) => ({ code, href: LANGS[code].legalUrl }));

/* Rutas relativas al archivo: el mismo build sirve en la raíz del dominio
   (recomplex.hu) y en una subcarpeta (github.io/recomplex). */
const baseFor = (relPath) => {
  const depth = path.dirname(relPath)
    .split(path.sep)
    .filter((d) => d && d !== '.')
    .length;
  return depth ? '../'.repeat(depth) : './';
};

let count = 0;
for (const code of ORDER) {
  const c = LANGS[code];

  // landing page
  const landingPath = code === 'en' ? 'index.html' : path.join(code, 'index.html');
  write(
    path.join(DIST, landingPath),
    renderPage(c, { alternates: pageAlternates, base: baseFor(landingPath) })
  );
  count++;

  // legal notice
  const legalPath =
    code === 'en' ? path.join('legal', 'index.html') : path.join('legal', code, 'index.html');
  write(
    path.join(DIST, legalPath),
    renderLegal(c, { url: c.legalUrl, alternates: legalAlternates, base: baseFor(legalPath) })
  );
  count++;
}

/* robots + sitemap */
write(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
);

const urls = [
  ...ORDER.map((code) => ({ loc: SITE + LANGS[code].url, priority: code === 'en' ? '1.0' : '0.9' })),
  ...ORDER.map((code) => ({ loc: SITE + LANGS[code].legalUrl, priority: '0.3' })),
];

write(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><changefreq>monthly</changefreq><priority>${u.priority}</priority></url>`)
    .join('\n')}\n</urlset>\n`
);

/* favicon shortcut */
fs.copyFileSync(path.join(ROOT, 'assets', 'img', 'favicon.png'), path.join(DIST, 'favicon.png'));

console.log(`✓ ${count} páginas generadas en dist/`);
for (const code of ORDER) {
  console.log(`  ${LANGS[code].url.padEnd(12)} ${LANGS[code].legalUrl}`);
}
