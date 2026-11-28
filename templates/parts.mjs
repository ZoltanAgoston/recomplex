import { esc, attr } from '../lib/html.mjs';

export function head(site, { title, description, path, base = '' }) {
  const fullTitle = title ? `${title} | ReComplex Kft.` : site.seo.title;
  const desc = description || site.seo.description;
  const url = `https://recomplex.hu${path}`;
  return `<!DOCTYPE html>
<html lang="hu" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${attr(desc)}">
  <link rel="canonical" href="${attr(url)}">
  <meta property="og:title" content="${attr(fullTitle)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${attr(url)}">
  <meta property="og:image" content="https://recomplex.hu/assets/img/upload-2.png">
  <link rel="icon" href="${attr(base)}assets/img/favicon.png" type="image/png">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = { darkMode:'class', theme:{ extend:{ colors:{ brand:{ dark:'#0a0a0a', card:'#141416', border:'#27272a', orange:'#ff6b00', green:'#10b981', blue:'#0284c7' } } } } }
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    body { font-family:'Inter',sans-serif; background:#0a0a0a; color:#f4f4f5; }
    .glow-orange { box-shadow:0 0 35px -5px rgba(255,107,0,.25); }
    .glow-green { box-shadow:0 0 35px -5px rgba(16,185,129,.25); }
    .glass-panel { background:rgba(20,20,22,.75); backdrop-filter:blur(16px); border:1px solid rgba(255,255,255,.08); }
    .gradient-text { background:linear-gradient(135deg,#ff6b00 0%,#10b981 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  </style>
</head>`;
}

export function header(site, activePath = '/', base = '') {
  const nav = site.nav.map(n => {
    const active = n.href === activePath ? ' text-orange-400' : ' hover:text-orange-400';
    const dep = n.href === '/departify/' ? ' flex items-center gap-1.5' : '';
    const dot = n.href === '/departify/' ? '<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>' : '';
    return `<a href="${attr(base + n.href.replace(/^\//,''))}" class="${active}${dep} transition-colors">${dot}${esc(n.label)}</a>`;
  }).join('');
  return `<div class="bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-600 text-xs font-semibold py-1.5 px-4 text-center tracking-wide text-white shadow-md">
  <i class="fa-solid fa-code-branch mr-2"></i> PREVIEW DEPLOYMENT: <span class="underline">test.recomplex.hu</span> — Vercel Git Branch: <code class="bg-black/30 px-1.5 py-0.5 rounded text-orange-200">preview</code> — Kivitelező: <a href="https://omtg.hu" target="_blank" class="underline hover:text-white">OMTG (omtg.hu)</a>
</div>
<header class="sticky top-0 z-50 glass-panel border-b border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
    <a href="${attr(base)}" class="flex items-center space-x-3 group">
      <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-emerald-500 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
        <div class="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center font-black text-xl tracking-tighter text-white">RC<span class="text-orange-500">X</span></div>
      </div>
      <div>
        <span class="text-lg font-bold tracking-tight text-white block">ReComplex <span class="text-xs font-medium text-orange-400 bg-orange-950/60 px-2 py-0.5 rounded border border-orange-800/50">Kft.</span></span>
        <span class="text-[10px] text-zinc-400 tracking-wider uppercase">Ecosystem & Ventures</span>
      </div>
    </a>
    <nav class="hidden lg:flex items-center space-x-7 text-sm font-medium text-zinc-300">${nav}</nav>
    <div class="hidden lg:flex items-center space-x-4">
      <a href="mailto:${attr(site.email)}" class="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 transition-all hover:scale-105">Kapcsolat</a>
    </div>
    <button onclick="toggleMobileMenu()" class="lg:hidden text-zinc-400 hover:text-white p-2 text-xl focus:outline-none"><i class="fa-solid fa-bars" id="menu-icon"></i></button>
  </div>
  <div id="mobile-menu" class="hidden lg:hidden bg-zinc-950 border-b border-zinc-800 px-6 py-4 space-y-3">
    ${site.nav.map(n => `<a href="${attr(base + n.href.replace(/^\//,''))}" onclick="toggleMobileMenu()" class="block text-zinc-300 hover:text-orange-400 py-1">${esc(n.label)}</a>`).join('')}
    <div class="pt-2 border-t border-zinc-800"><a href="mailto:${attr(site.email)}" class="block w-full bg-orange-600 text-white text-center py-2 rounded-lg font-medium text-sm">Kapcsolat</a></div>
  </div>
</header>`;
}

export function footer(site, base = '') {
  return `<footer class="bg-zinc-950 border-t border-zinc-900 text-zinc-500 text-sm py-12">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
    <div class="flex items-center space-x-3">
      <div class="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center font-bold text-white text-xs">RCX</div>
      <div>
        <p class="text-zinc-300 font-semibold text-xs">&copy; 2026 ReComplex Kft. Minden jog fenntartva.</p>
        <p class="text-[11px] text-zinc-500">${esc(site.legalLine)} | Kivitelező: <a href="https://omtg.hu" target="_blank" class="text-orange-400 hover:underline">OMTG (omtg.hu)</a></p>
      </div>
    </div>
    <div class="flex items-center flex-wrap gap-x-6 gap-y-2 text-xs">
      ${site.nav.filter(n=>n.href!=='/').map(n=>`<a href="${attr(base + n.href.replace(/^\//,''))}" class="hover:text-zinc-300 transition-colors">${esc(n.label)}</a>`).join('')}
      <a href="${attr(base)}legal/" class="hover:text-zinc-300 transition-colors">Jogi tájékoztató</a>
    </div>
  </div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pt-4 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-600 font-mono">
    <span>&copy; 2026 ReComplex Kft. | Engineered by OMTG</span>
    <span>VERSION: v${esc(site.buildInfo?.version || '1.0.0')} | BRANCH: ${esc(site.buildInfo?.branch || 'preview')} | COMMIT: ${esc(site.buildInfo?.commit || 'dev')}</span>
  </div>
</footer>
<script>
function toggleMobileMenu(){const m=document.getElementById('mobile-menu'),i=document.getElementById('menu-icon');m.classList.toggle('hidden');i.className=m.classList.contains('hidden')?"fa-solid fa-bars":"fa-solid fa-xmark";}
</script>`;
}
