import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { esc, attr } from '../lib/html.mjs';

export function head(site, { title, description, path, base = '' }) {
  const fullTitle = title ? `${title} · ReComplex` : site.seo.title;
  const desc = description || site.seo.description;
  const url = `https://recomplex.hu${path}`;
  return `<!DOCTYPE html>
<html lang="hu">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${attr(desc)}">
  <link rel="canonical" href="${attr(url)}">
  <meta property="og:title" content="${attr(fullTitle)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${attr(url)}">
  <meta property="og:image" content="https://recomplex.hu/assets/img/upload-2.png">
  <meta name="theme-color" content="#0b1020">
  <link rel="icon" href="${attr(base)}assets/img/favicon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${attr(base)}assets/css/site.css">
</head>`;
}

export function header(site, activePath = '/', base = '') {
  const nav = site.nav.map(n => {
    const active = n.href === activePath ? ' class="active"' : '';
    return `<a href="${attr(base + n.href.replace(/^\//, ''))}"${active}>${esc(n.label)}</a>`;
  }).join('');
  return `<header class="site-header">
  <div class="nav-glass">
    <a class="brand" href="${attr(base)}" aria-label="ReComplex főoldal">
      <img src="${attr(base)}assets/img/rcx-mark-color.png" alt="ReComplex" width="44" height="44">
      <span>ReComplex</span>
    </a>
    <button class="nav-toggle" aria-label="Menü" aria-expanded="false"><span></span><span></span></button>
    <nav class="main-nav" aria-label="Fő navigáció">${nav}</nav>
  </div>
</header>`;
}

const version = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const git = (...args) => { try { return execFileSync('git', args, {cwd: new URL('../', import.meta.url), encoding: 'utf8', stdio: ['ignore','pipe','ignore']}).trim(); } catch { return ''; } };
const branch = process.env.VERCEL_GIT_COMMIT_REF || process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || git('branch','--show-current') || 'unknown';
const commit = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || git('rev-parse','HEAD') || 'unknown';

export function footer(site, base = '') {
  return `<footer class="site-footer">
  <div class="footer-glass">
    <div>
      <div class="footer-brand"><img src="${attr(base)}assets/img/rcx-mark-color.png" alt="" width="40" height="40"><strong>ReComplex</strong></div>
      <p>${esc(site.footerNote)}</p>
      <p class="muted">Digitális kivitelező partner: <a href="https://omtg.hu" target="_blank" rel="noopener noreferrer">OMTG</a></p>
    </div>
    <div class="footer-cols">
      <div><div class="footer-title">Részlegek</div>${site.nav.filter(n=>n.href!=='/').map(n=>`<a href="${attr(base + n.href.replace(/^\//,''))}">${esc(n.label)}</a>`).join('')}</div>
      <div><div class="footer-title">Kapcsolat</div><a href="mailto:${attr(site.email)}">${esc(site.email)}</a><a href="${attr(base)}legal/">Jogi tájékoztató</a></div>
    </div>
  </div>
  <div class="footer-bottom"><span>© 2026 ReComplex Kft</span><span>${esc(site.legalLine)}</span></div>
  <div class="build-info" style="text-align:center;padding:12px 16px;font:12px/1.6 ui-monospace,monospace;opacity:.72;overflow-wrap:anywhere;">Version: v${esc(version)} &middot; Branch: ${esc(branch)} &middot; Commit: <span title="${attr(commit)}">${esc(commit.slice(0,7))}</span></div>
</footer>
<script>
const t=document.querySelector('.nav-toggle'),n=document.querySelector('.main-nav');
if(t&&n){t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
</script>`;
}
