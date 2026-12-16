import { esc, attr } from '../lib/html.mjs';
import { NYELVEK, NYELV_NEV } from '../lib/i18n.mjs';

// Nyelvi előtag: magyar a gyökérben, a többi /en/, /de/, /es/ alatt
const elotag = (l) => (l && l !== 'hu' ? l + '/' : '');

const colorMap = {
  orange: { grad:'from-orange-500 to-amber-500', text:'text-orange-600', bg:'bg-orange-50', border:'border-orange-200', soft:'bg-orange-100', icon:'text-orange-500' },
  teal: { grad:'from-teal-500 to-emerald-500', text:'text-teal-600', bg:'bg-teal-50', border:'border-teal-200', soft:'bg-teal-100', icon:'text-teal-500' },
  amber: { grad:'from-amber-500 to-orange-500', text:'text-amber-600', bg:'bg-amber-50', border:'border-amber-200', soft:'bg-amber-100', icon:'text-amber-500' },
  lime: { grad:'from-lime-500 to-green-500', text:'text-lime-600', bg:'bg-lime-50', border:'border-lime-200', soft:'bg-lime-100', icon:'text-lime-500' },
  sky: { grad:'from-sky-500 to-blue-500', text:'text-sky-600', bg:'bg-sky-50', border:'border-sky-200', soft:'bg-sky-100', icon:'text-sky-500' },
  violet: { grad:'from-violet-500 to-purple-500', text:'text-violet-600', bg:'bg-violet-50', border:'border-violet-200', soft:'bg-violet-100', icon:'text-violet-500' },
  indigo: { grad:'from-indigo-500 to-violet-500', text:'text-indigo-600', bg:'bg-indigo-50', border:'border-indigo-200', soft:'bg-indigo-100', icon:'text-indigo-500' },
};

export function head(site, { title, description, path, base = '' }) {
  const fullTitle = title ? `${title} | ReComplex Kft.` : site.seo.title;
  const desc = description || site.seo.description;
  const nyelv = site.lang || 'hu';
  const url = `https://recomplex.hu/${elotag(nyelv)}${path.replace(/^\//, '')}`;
  const alternativ = NYELVEK.map(l => `<link rel="alternate" hreflang="${l}" href="https://recomplex.hu/${elotag(l)}${attr(path.replace(/^\//, ''))}">`).join('\n  ');
  return `<!DOCTYPE html>
<html lang="${nyelv}" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${attr(desc)}">
  <link rel="canonical" href="${attr(url)}">
  ${alternativ}
  <link rel="alternate" hreflang="x-default" href="https://recomplex.hu/${attr(path.replace(/^\//, ''))}">
  <meta property="og:title" content="${attr(fullTitle)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${attr(url)}">
  <meta property="og:image" content="https://recomplex.hu/assets/img/upload-2.png">
  <link rel="icon" href="${attr(base)}assets/img/original-emblem.png?v=1.2.2" type="image/png">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = { theme:{ extend:{ fontFamily:{ sans:['Inter','sans-serif'] }, colors:{ brand:{ orange:'#ff6b00', teal:'#10b981', blue:'#0284c7', violet:'#8b5cf6' } } } } }
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    body { font-family:'Inter',sans-serif; }
    /* Mobil: fix oldal, nincs vízszintes elcsúszás, nincs dupla koppintásos nagyítás */
    html, body { max-width:100%; overflow-x:clip; overscroll-behavior-x:none; -webkit-text-size-adjust:100%; text-size-adjust:100%; }
    html { touch-action:pan-y; } body { touch-action:pan-y; }
    img, video, svg { max-width:100%; }
    h1, h2, h3 { overflow-wrap:anywhere; hyphens:auto; }
    /* Mobil lenyíló menü: tömör, jól elváló panel (szándékosan nem üveghatású) */
    #mobile-menu:not(.hidden) .rcx-mmenu { animation:rcxMenuBe .22s ease-out; }
    @keyframes rcxMenuBe { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:none; } }
    .rcx-mmenu { background:#ffffff; border:1px solid #cbd5e1; border-radius:18px; overflow:hidden; overflow-y:auto; max-height:calc(100vh - 100px); max-height:calc(100dvh - 100px); box-shadow:0 24px 60px -12px rgba(15,23,42,.45),0 0 0 1px rgba(15,23,42,.04); }
    .rcx-mmenu-pont { color:#1e293b; border-bottom:1px solid #eef2f7; border-radius:12px; }
    .rcx-mmenu-pont:last-child { border-bottom:0; }
    .rcx-mmenu-pont:active,.rcx-mmenu-pont:hover { background:#f1f5f9; }
    .rcx-mmenu-also { background:#f1f5f9; border-top:1px solid #e2e8f0; }
    .rcx-mmenu-csempe { background:#ffffff; border:1px solid #d5dde8; border-radius:12px; box-shadow:0 1px 2px rgba(15,23,42,.06); }
    .rcx-mmenu-csempe:active { transform:scale(.98); }
    .glass-light { background:rgba(255,255,255,.72); backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px); }
    .gradient-text { background:linear-gradient(135deg,#3b82f6 0%,#8b5cf6 50%,#14b8a6 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
    .hero-mesh { background:radial-gradient(900px 500px at 15% 10%,rgba(59,130,246,.14),transparent 55%),radial-gradient(700px 400px at 85% 20%,rgba(139,92,246,.12),transparent 55%),radial-gradient(600px 400px at 50% 100%,rgba(20,184,166,.1),transparent 60%); }
    /* Rétegzett, természetes árnyék minden dobozon */
    .soft-shadow { box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 1px 2px rgba(15,23,42,.06),0 8px 20px -8px rgba(15,23,42,.12),0 24px 48px -18px rgba(15,23,42,.18); }
    .card-hover { transition:transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease; }
    .card-hover:hover { transform:translateY(-4px); box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 2px 4px rgba(15,23,42,.06),0 28px 56px -18px rgba(15,23,42,.26); }
    /* Apple-szerű üveghatás: áttetsző, homályosító, telítő háttér, finom fehér perem */
    .bg-white.rounded-xl,.bg-white.rounded-2xl,.bg-white.rounded-3xl,.rounded-3xl.bg-white\/40 {
      background:rgba(255,255,255,.62)!important;
      -webkit-backdrop-filter:blur(20px) saturate(180%); backdrop-filter:blur(20px) saturate(180%);
      border-color:rgba(255,255,255,.75)!important;
    }
    @supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {
      .bg-white.rounded-xl,.bg-white.rounded-2xl,.bg-white.rounded-3xl { background:rgba(255,255,255,.92)!important; }
    }
    /* 3D kártyák (assets/js/ui.js) */
    /* Régiós fotókártyák: átmenetes fehér szövegmező, napszaktól függetlenül olvasható */
    .rcx-regio-szoveg { background:linear-gradient(to bottom,rgba(255,255,255,0) 0,rgba(255,255,255,.85) 44px,#fff 72px,#fff 100%); }
    .rcx-regio:hover img { transform:scale(1.05); }
    html[data-napszak=ejjel] .rcx-nyelv { background:rgba(15,23,42,.6); border-color:rgba(255,255,255,.18); color:#e2e8f0; }
    html[data-napszak=ejjel] .rcx-regio-szoveg { background:linear-gradient(to bottom,rgba(255,255,255,0) 0,rgba(255,255,255,.82) 44px,rgba(255,255,255,.94) 72px,rgba(255,255,255,.94) 100%); }
    html[data-napszak=ejjel] .rcx-regio img { filter:brightness(.82) saturate(.9); }
    .rcx-3d { transform-style:preserve-3d; will-change:transform; transition:transform .6s cubic-bezier(.2,.8,.2,1), box-shadow .6s ease; }
    .rcx-3d.rcx-3d-aktiv { transition:transform .12s ease-out, box-shadow .2s ease-out; }
    .rcx-feny { position:absolute; inset:0; border-radius:inherit; pointer-events:none; z-index:2; opacity:0; transition:opacity .4s;
      background:radial-gradient(600px circle at var(--fx,50%) var(--fy,0%),rgba(255,255,255,.35),transparent 40%); mix-blend-mode:soft-light; }
    .rcx-3d-aktiv .rcx-feny { opacity:1; }
    /* nem 3D dobozok: az egér alatt halvány, az évszak színét öltő ragyogás */
    .rcx-fenyes:not(.rcx-3d).rcx-3d-aktiv .rcx-feny { animation:none; background:radial-gradient(420px circle at var(--fx,50%) var(--fy,0%),color-mix(in srgb,var(--rcx-a,#3b82f6) 18%,transparent),transparent 45%); mix-blend-mode:normal; }
    .rcx-fenyes:not(.rcx-3d).rcx-3d-aktiv { box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 0 0 1px color-mix(in srgb,var(--rcx-a,#3b82f6) 25%,transparent),0 0 34px -8px color-mix(in srgb,var(--rcx-a,#3b82f6) 45%,transparent),0 24px 48px -18px rgba(15,23,42,.22); }
    @media (prefers-reduced-motion:no-preference) {
      .hero-mesh .rcx-3d:not(.rcx-3d-aktiv) { animation:rcxUszik 9s ease-in-out infinite; }
      .hero-mesh .rcx-3d:nth-child(2):not(.rcx-3d-aktiv) { animation-delay:-4.5s; }
    }
    @keyframes rcxUszik { 0%,100% { translate:0 0; rotate:x 0deg; } 50% { translate:0 -6px; rotate:x 1.5deg; } }
  </style>
  <!-- Szezonális és ünnepi design réteg (assets/js/season.js) -->
  <script>window.RCX_SEASON={switcher:${site.seasonSwitcher ? 'true' : 'false'}};</script>
  <script src="${attr(base)}assets/js/season.js?v=${esc(site.buildInfo?.version || '1')}" defer></script>
  <script src="${attr(base)}assets/js/ui.js?v=${esc(site.buildInfo?.version || '1')}" defer></script>
</head>`;
}

export function header(site, activePath = '/', base = '') {
  const serviceItems = site.serviceBar.map(s => {
    const c = colorMap[s.color] || colorMap.sky;
    return `<a href="${attr(base + s.href.replace(/^\//,''))}" class="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors">
      <span class="w-8 h-8 rounded-lg ${c.bg} ${c.icon} flex items-center justify-center text-xs shrink-0"><i class="fa-solid ${s.icon}"></i></span>
      <span class="leading-tight"><span class="block text-sm font-semibold text-slate-800">${esc(s.name)}</span><span class="block text-[10px] text-slate-400">${esc(s.sub)}</span></span>
    </a>`;
  }).join('');

  const nav = site.nav.map(n => {
    const active = n.href === activePath;
    const cls = active ? 'text-slate-900 font-semibold' : 'text-slate-600 hover:text-slate-900';
    const chev = n.dropdown ? ' <i class="fa-solid fa-chevron-down text-[9px] ml-1"></i>' : '';
    if (n.dropdown) {
      return `<div class="relative group">
        <a href="${attr(base + n.href.replace(/^\//,''))}" class="${cls} transition-colors flex items-center whitespace-nowrap">${esc(n.label)}${chev}</a>
        <div class="absolute left-1/2 -translate-x-1/2 top-full pt-4 hidden group-hover:block z-50">
          <div class="w-72 bg-white rounded-2xl border border-slate-200 soft-shadow p-2">${serviceItems}</div>
        </div>
      </div>`;
    }
    return `<a href="${attr(base + n.href.replace(/^\//,''))}" class="${cls} transition-colors whitespace-nowrap">${esc(n.label)}${chev}</a>`;
  }).join('');

  const bar = site.serviceBar.map(s => {
    const c = colorMap[s.color] || colorMap.sky;
    const active = activePath === s.href;
    const activeCls = active ? `bg-gradient-to-br ${c.grad} text-white shadow-lg` : `bg-white/80 hover:bg-white ${c.text} border border-slate-200/80`;
    return `<a href="${attr(base + s.href.replace(/^\//,''))}" class="${activeCls} rounded-2xl px-4 py-3 flex items-center gap-3 min-w-[170px] card-hover">
      <i class="fa-solid ${s.icon} text-lg ${active ? 'text-white' : c.icon}"></i>
      <span class="leading-tight"><span class="block text-sm font-bold">${esc(s.name)}</span><span class="block text-[11px] ${active?'text-white/80':'text-slate-400'}">${esc(s.sub)}</span></span>
    </a>`;
  }).join('');

  return `<header class="sticky top-0 z-50 glass-light border-b border-slate-200/70">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="h-[80px] flex items-center justify-between gap-1.5 sm:gap-4">
      <a href="${attr(base)}" class="flex items-center min-w-0 shrink">
        <img src="${attr(base)}assets/img/original-company-logo.png" alt="ReComplex Kft." class="block w-full max-w-[170px] sm:max-w-[248px] lg:max-w-[172px] xl:max-w-[248px] h-[56px] sm:h-[68px] object-contain object-left">
      </a>
      <nav class="hidden lg:flex items-center gap-2.5 xl:gap-4 text-sm">${nav}</nav>
      <div class="hidden lg:flex items-center gap-3">
        <a href="mailto:${attr(site.email)}" class="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold px-3 xl:px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2" aria-label="Kapcsolat"><i class="fa-solid fa-envelope"></i><span class="hidden xl:inline">Kapcsolat</span></a>
      </div>
      ${nyelvValto(site, activePath, base)}
      <span data-rcx-sky class="shrink-0"></span>
      <button onclick="toggleMobileMenu()" id="menu-gomb" aria-label="Menü" aria-expanded="false" aria-controls="mobile-menu" class="lg:hidden shrink-0 w-10 h-10 flex items-center justify-center rounded-xl border border-slate-300 text-slate-700 text-lg shadow-sm" style="background:#fff"><i class="fa-solid fa-bars" id="menu-icon"></i></button>
    </div>
    <div class="hidden md:flex items-center gap-2.5 overflow-x-auto pb-3 -mx-1 px-1">${bar}</div>
  </div>
  <div id="mobile-menu-hatter" class="hidden lg:hidden absolute left-0 right-0 top-full h-[100dvh] bg-slate-900/45 z-40" onclick="toggleMobileMenu()"></div>
  <div id="mobile-menu" class="hidden lg:hidden absolute left-0 right-0 top-full z-50 px-3 pt-2">
    <div class="rcx-mmenu">
      <div class="h-1 bg-gradient-to-r from-blue-600 via-violet-600 to-orange-500"></div>
      <p class="text-[10px] font-bold tracking-[0.2em] text-slate-400 px-5 pt-4 pb-1">MENÜ</p>
      <nav class="px-2">
        ${site.nav.map(n => `<a href="${attr(base + n.href.replace(/^\//,''))}" onclick="toggleMobileMenu()" class="rcx-mmenu-pont flex items-center justify-between px-3 py-3 text-[15px] font-semibold">${esc(n.label)}<i class="fa-solid fa-chevron-right text-xs text-slate-300"></i></a>`).join('')}
      </nav>
      <div class="rcx-mmenu-also px-4 pt-3 pb-4 mt-1">
        <p class="text-[10px] font-bold tracking-[0.2em] text-slate-400 pb-2 px-1">SZOLGÁLTATÁSOK</p>
        <div class="grid grid-cols-2 gap-2">
          ${site.serviceBar.map(s => {
            const c = colorMap[s.color] || colorMap.sky;
            return `<a href="${attr(base + s.href.replace(/^\//,''))}" onclick="toggleMobileMenu()" class="rcx-mmenu-csempe flex items-center gap-2 px-3 py-2.5">
              <i class="fa-solid ${s.icon} ${c.icon}"></i>
              <span class="text-xs font-semibold text-slate-700">${esc(s.name)}</span>
            </a>`;
          }).join('')}
        </div>
        <a href="mailto:${attr(site.email)}" class="mt-3 flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white py-3 rounded-xl font-semibold text-sm shadow-lg shadow-blue-500/25"><i class="fa-solid fa-envelope"></i>Kapcsolat</a>
      </div>
    </div>
  </div>
</header>`;
}

// Nyelvváltó: az aktuális oldal megfelelője a többi nyelven (a linkek `<a hreflang=` kezdetűek, a build linkátírása nem nyúl hozzájuk)
function nyelvValto(site, path, base) {
  const most = site.lang || 'hu';
  const tetel = (l) => `<a hreflang="${l}" href="${attr(base + elotag(l) + path.replace(/^\//, ''))}" class="flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm ${l === most ? 'font-bold text-slate-900 bg-slate-50' : 'text-slate-600 hover:bg-slate-50'}"><span>${NYELV_NEV[l]}</span><span class="text-[10px] font-mono text-slate-400">${l.toUpperCase()}</span></a>`;
  return `<div class="relative group shrink-0 ml-auto lg:ml-0">
        <button type="button" class="rcx-nyelv flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-2.5 py-2 rounded-xl border border-slate-200/80 bg-white/70" aria-label="Nyelv / Language" onclick="this.nextElementSibling.classList.toggle('hidden')"><i class="fa-solid fa-globe text-[13px]"></i>${most.toUpperCase()}</button>
        <div class="hidden group-hover:block absolute right-0 top-full pt-2 z-50"><div class="w-44 bg-white rounded-xl border border-slate-200 soft-shadow p-1.5">${NYELVEK.map(tetel).join('')}</div></div>
      </div>`;
}

// Kis betűs build sor a footerbe: v1.4.3 · preview · 96379e7
export function buildLine(site) {
  const b = site.buildInfo || {};
  return esc(`v${b.version || '0.0.0'} · ${b.branch || 'dev'} · ${b.commit || 'dev'}`.toLowerCase());
}

export function footer(site, base = '') {
  // Elérhetőség és cégadatok a content/<nyelv>.js `company` blokkjából; a telefon csak akkor jelenik meg, ha meg van adva
  const c = site.company || {};
  const tel = c.phone ? `<a href="tel:${attr(c.phone.replace(/\s+/g, ''))}" class="flex items-center gap-2 hover:text-white transition-colors"><i class="fa-solid fa-phone text-orange-400 w-4"></i>${esc(c.phone)}</a>` : '';
  const mail = c.email ? `<a href="mailto:${attr(c.email)}" class="flex items-center gap-2 hover:text-white transition-colors"><i class="fa-solid fa-envelope text-orange-400 w-4"></i>${esc(c.email)}</a>` : '';
  return `<footer class="bg-slate-950 text-slate-400 text-sm">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
    <div class="grid gap-8 md:grid-cols-3 md:items-start">
      <div class="flex flex-col items-center md:items-start gap-3">
        <a href="${attr(base)}" class="flex items-center gap-3" aria-label="ReComplex Kft. – főoldal">
          <img src="${attr(base)}assets/img/rcx-mark-light.png" alt="RCX" width="300" height="127" class="h-11 w-auto">
          <span class="h-8 w-px bg-slate-700"></span>
          <span class="text-lg font-extrabold tracking-tight text-white"><span class="text-orange-400">Re</span>Complex <span class="font-semibold text-slate-400">Kft.</span></span>
        </a>
        <p class="text-xs text-slate-500 text-center md:text-left max-w-xs">${esc(c.tagline || '')}</p>
      </div>
      <div class="flex flex-col items-center md:items-start gap-2">
        <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-1">ELÉRHETŐSÉG</p>
        ${mail}
        ${tel}
      </div>
      <div class="flex flex-col items-center md:items-start gap-1 text-xs text-slate-500">
        <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-1">CÉGADATOK</p>
        <p class="text-slate-300 font-semibold">${esc(c.name || 'ReComplex Kft.')}</p>
        ${c.city ? `<p><i class="fa-solid fa-location-dot text-slate-600 w-4"></i>${esc(c.city)}</p>` : ''}
        ${c.taxNumber ? `<p>Adószám: <span class="font-mono text-slate-400">${esc(c.taxNumber)}</span></p>` : ''}
        ${c.regNumber ? `<p>Cégjegyzékszám: <span class="font-mono text-slate-400">${esc(c.regNumber)}</span></p>` : ''}
      </div>
    </div>
    <div class="mt-10 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="text-xs text-slate-500">© 2026 ReComplex Kft. | Engineered by Ágoston Zoltán · <a href="https://omtg.hu" target="_blank" class="text-orange-400 hover:underline">OMTG</a></p>
      <!-- Verzió, ág és commit: build közben töltődik ki (build.mjs → site.buildInfo) -->
      <div class="flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono">
        <span class="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5"><span class="text-slate-500">VERSION:</span> <span class="text-orange-400">v${esc(site.buildInfo?.version || '1.0.0')}</span></span>
        <span class="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5"><span class="text-slate-500">BRANCH:</span> <span class="text-sky-400">${esc(site.buildInfo?.branch || 'preview')}</span></span>
        <span class="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5"><span class="text-slate-500">COMMIT:</span> <span class="text-emerald-400">${esc(site.buildInfo?.commit || 'dev')}</span></span>
      </div>
    </div>
  </div>
</footer>
<script>
function toggleMobileMenu(){const m=document.getElementById('mobile-menu'),h=document.getElementById('mobile-menu-hatter'),g=document.getElementById('menu-gomb'),i=document.getElementById('menu-icon');const nyit=m.classList.contains('hidden');m.classList.toggle('hidden',!nyit);if(h)h.classList.toggle('hidden',!nyit);if(g)g.setAttribute('aria-expanded',nyit);document.documentElement.classList.toggle('rcx-menu-nyitva',nyit);document.body.style.overflow=nyit?'hidden':'';i.className=nyit?"fa-solid fa-xmark":"fa-solid fa-bars";}
</script>`;
}

export { colorMap };
