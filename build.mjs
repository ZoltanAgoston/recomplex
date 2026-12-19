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
import { NYELVEK, forditHtml, linkek, gyujt } from './lib/i18n.mjs';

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
  // Öt nyelv: / (magyar), /en/, /de/, /es/, /ro/
  for (const lang of CS_LANGS) {
    write(path.join(DIST, csPath(lang).slice(1), 'index.html'), renderComingSoon(site, lang));
  }
  write(path.join(DIST, '404.html'), renderComingSoon(site, 'hu'));
  write(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: https://recomplex.hu/sitemap.xml\n`);
  write(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${CS_LANGS.map((l) => `  <url><loc>https://recomplex.hu${csPath(l)}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log('✓ coming soon build kész');
  process.exit(0);
}

// Oldallista: [relatív fájl, renderelő, oldal útvonala]
const oldalak = [
  ['index.html', (st, base) => renderHome(st, { base, path: '/' }), '/'],
  ...Object.values(site.pages).map(page => [path.join(page.slug, 'index.html'), (st, base) => renderDivision(st, st.pages[page.slug], { base, path: page.href }), page.href]),
  [path.join('legal', 'index.html'), (st, base) => renderLegal(st, { base, path: '/legal/' }), '/legal/'],
];

// Departify hivatalos oldalának nyelvi útvonalai (németnek és románnak nincs, oda az angol megy)
const DEP = { hu: 'https://www.departify.app/hu', en: 'https://www.departify.app/en', de: 'https://www.departify.app/en', es: 'https://www.departify.app/', ro: 'https://www.departify.app/en' };

const hianyzik = {};
for (const nyelv of NYELVEK) {
  const st = { ...site, lang: nyelv };
  // Szótár: a változatlanul maradó szövegek (márkanevek, címek) + a nyelv fordításai
  const marad = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n', '_marad.json'), 'utf8')).map(x => [x, x]));
  const dict = nyelv === 'hu' ? null : { ...marad, ...JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n', `${nyelv}.json`), 'utf8')) };
  const hiany = new Set();
  for (const [rel, render] of oldalak) {
    const cel = nyelv === 'hu' ? rel : path.join(nyelv, rel);
    const base = baseFor(cel);
    let html = render(st, base);
    if (dict) {
      html = forditHtml(html, dict, hiany);
      html = linkek(html, base, nyelv);
      html = html.split(DEP.hu).join(DEP[nyelv]);
    }
    write(path.join(DIST, cel), html);
  }
  if (hiany.size) hianyzik[nyelv] = [...hiany];
}
// Hiányzó fordítások listája (a build nem áll le, a magyar szöveg marad a helyén)
if (Object.keys(hianyzik).length) {
  write(path.join(ROOT, 'i18n', '_hianyzo.json'), JSON.stringify(hianyzik, null, 1));
  console.warn('! hiányzó fordítások:', Object.fromEntries(Object.entries(hianyzik).map(([k, v]) => [k, v.length])), '→ i18n/_hianyzo.json');
} else fs.rmSync(path.join(ROOT, 'i18n', '_hianyzo.json'), { force: true });
// Szótár-karbantartás: `node build.mjs --gyujt` kiírja az összes magyar szöveget
if (process.argv.includes('--gyujt')) {
  const h = new Set();
  for (const [rel, render] of oldalak) gyujt(render({ ...site, lang: 'hu' }, baseFor(rel)), h);
  write(path.join(ROOT, 'i18n', '_magyar.json'), JSON.stringify([...h], null, 1));
}

write(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: https://recomplex.hu/sitemap.xml\n`);
const urls = NYELVEK.flatMap(l => oldalak.map(([, , p]) => (l === 'hu' ? '' : '/' + l) + p));
write(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>https://recomplex.hu${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.copyFileSync(path.join(ROOT, 'assets', 'img', 'original-emblem.png'), path.join(DIST, 'favicon.png'));

console.log('✓ build kész', urls);
