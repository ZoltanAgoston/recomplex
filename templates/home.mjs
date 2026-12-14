import { esc, attr } from '../lib/html.mjs';
import { arany } from '../lib/kep.mjs';
import { head, header, footer, colorMap } from './parts.mjs';
import {depGraphic} from './departify.mjs';

export function renderHome(site, { base = '', path = '/' }) {
  const h = site.home;
  const c = site.cards;

  const cards = Object.entries(c).filter(([key])=>key!=='departify').map(([key, card]) => {
    const col = colorMap[card.color] || colorMap.sky;
    const isCover = card.fit === 'cover';
    const isDep = key === 'departify';
    const media = isDep
      ? `<div class="w-full h-full bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 flex flex-col items-center justify-center text-white">
          <div class="w-11 h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-lg mb-2"><i class="fa-solid fa-layer-group"></i></div>
          <span class="text-lg font-black tracking-tight leading-none">DEPARTIFY</span>
          <span class="text-[8px] font-bold tracking-[0.22em] text-white/70 mt-1">BUSINESS OS</span>
        </div>`
      : isCover
      ? `<img src="${attr(base + card.image)}" alt="${attr(card.name)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">`
      : `<img src="${attr(base + card.image)}" alt="${attr(card.name)}" class="max-h-[72%] max-w-[82%] object-contain group-hover:scale-105 transition-transform duration-500">`;
    return `
    <a href="${attr(base + card.href.replace(/^\//,''))}" class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 soft-shadow card-hover rcx-3d group">
      <div class="relative ${isCover ? '' : 'h-44'} flex items-center justify-center overflow-hidden ${(isCover || isDep) ? '' : `bg-gradient-to-br ${col.soft} to-white p-6`}"${isCover ? ` style="aspect-ratio:${arany(card.image)}"` : ''}>
        ${media}
        <span class="absolute top-3 right-3 bg-white/90 backdrop-blur text-[9px] font-bold tracking-[0.14em] text-slate-500 px-2.5 py-1 rounded-full border border-slate-200/80">${key==='removepain'?'FOGLALHATÓ':'BEVEZETÉS ALATT'}</span>
      </div>
      <div class="p-5">
        <h3 class="text-lg font-extrabold text-slate-900 mb-1">${esc(card.name)}</h3>
        <p class="text-slate-500 text-sm mb-4">${esc(card.short)}</p>
        <span class="inline-flex items-center gap-2 bg-gradient-to-r ${col.grad} text-white text-xs font-bold px-4 py-2 rounded-lg">Részletek <i class="fa-solid fa-arrow-right text-[9px]"></i></span>
      </div>
    </a>`;
  }).join('');

  const features = h.features.map(f => {
    const col = colorMap[f.color] || colorMap.sky;
    return `<div class="flex items-center gap-3 px-4 py-3"><div class="w-10 h-10 rounded-xl ${col.bg} flex items-center justify-center ${col.icon}"><i class="fa-solid ${f.icon}"></i></div><span class="text-sm font-semibold text-slate-700">${esc(f.title)}</span></div>`;
  }).join('');

  const aboutTiles = ['reactive', 'removepain', 'resauna', 'renter'].map((key, i) => {
    const card = c[key];
    const col = colorMap[card.color] || colorMap.sky;
    return `<div class="rounded-2xl ${col.bg} border ${col.border} h-44 flex flex-col items-center justify-center gap-3 p-5 ${i % 2 === 1 ? 'mt-8' : ''}">
      <img src="${attr(base + card.image)}" alt="${attr(card.name)}" class="max-h-[70%] max-w-[85%] object-contain mix-blend-multiply">
      <span class="text-[9px] font-bold tracking-[0.18em] text-slate-400">${esc(card.logoSub)}</span>
    </div>`;
  }).join('');

  return `${head(site, { title: '', description: site.seo.description, path, base })}
<body class="bg-slate-50 text-slate-900 antialiased">
${header(site, path, base)}

<section class="hero-mesh py-10 lg:py-14">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center max-w-3xl mx-auto mb-8"><p class="text-xs font-bold tracking-widest text-slate-500 mb-3">RECOMPLEX KFT.</p><h1 class="text-4xl sm:text-5xl font-black tracking-tight">Két üzletág. <span class="gradient-text">Egy közös szemlélet.</span></h1><p class="text-slate-600 mt-4">Életminőség és vállalati innováció – válaszd ki, melyik terület érdekel.</p></div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
<article class="rounded-3xl bg-white overflow-hidden border border-orange-100 soft-shadow rcx-3d flex flex-col"><div class="relative overflow-hidden" style="aspect-ratio:${arany('assets/img/reactive-content.jpg')}"><img src="${attr(base)}assets/img/reactive-content.jpg" alt="ReActive fitness – tervezett edzőtermi környezet" class="absolute inset-0 w-full h-full object-cover"><span class="absolute top-4 left-4 bg-white/95 rounded-full px-4 py-2 text-orange-700 text-sm font-bold"><i class="fa-solid fa-clock mr-2"></i>24/7 · tervezett nyitvatartás</span></div><div class="p-6 sm:p-8 flex-1"><p class="text-orange-600 font-bold text-xs tracking-widest mb-2">HEALTH & FITNESS</p><h2 class="text-3xl font-black mb-3">Egészség és fitness</h2><p class="text-slate-600 mb-5">Személyzet nélküli, önkiszolgáló fitness, fizioterápia, regeneráció és egészségtudatos táplálkozás. Mozogj a saját ritmusodban.</p><div class="flex flex-wrap gap-2 mb-6">${['ReActive','ReMovePain','ReSauna','ReFuel','ReNTer'].map(x=>'<span class="rounded-full bg-orange-50 text-orange-800 text-xs font-semibold px-3 py-1">'+x+'</span>').join('')}</div><a href="#szolgaltatasok" class="inline-flex rounded-xl bg-orange-600 text-white font-bold px-5 py-3">Egészség és fitness →</a></div></article>
<article class="rounded-3xl bg-white overflow-hidden border border-violet-100 soft-shadow rcx-3d flex flex-col"><div style="aspect-ratio:${arany('assets/img/reactive-content.jpg')}" class="relative w-full bg-gradient-to-br from-slate-950 via-indigo-900 to-teal-700 p-6 sm:p-9 text-white flex flex-col justify-center"><div class="flex items-center justify-between mb-4"><span class="font-black text-xl tracking-tight">DEPARTIFY</span><span class="text-xs text-teal-200">Powered by ReComplex</span></div><div class="bg-white/10 border border-white/20 rounded-2xl p-4"><div class="text-xs text-teal-200 font-semibold mb-3">BUSINESS OPERATING SYSTEM</div><div class="grid grid-cols-2 sm:grid-cols-3 gap-2">${['Marketing','Értékesítés','Operáció','Adminisztráció','Tartalom','Ügyfélszolgálat'].map((x,i)=>'<div class="rounded-xl bg-white/10 border border-white/10 p-2 text-xs"><i class="fa-solid '+['fa-bullhorn','fa-chart-line','fa-gear','fa-clipboard','fa-pen-nib','fa-headset'][i]+' text-teal-300 mr-1"></i>'+x+'</div>').join('')}</div><p class="text-xs text-white/80 mt-3">Diagnosztika → Javaslat → Jóváhagyás</p></div><span class="text-xs text-white/60 mt-3">Szemléltető grafika</span></div><div class="p-6 sm:p-8 flex-1"><p class="text-violet-600 font-bold text-xs tracking-widest mb-2">BUSINESS & TECHNOLOGY</p><h2 class="text-3xl font-black mb-3">Technológiai megoldások</h2><p class="text-slate-600 mb-5">Van egy üzleti ötleted, vagy a napi ismétlődő feladatokkal küzdesz? A Departify a mikrovállalkozások működésének átgondolásában és a következő lépések megtervezésében támogat.</p><div class="flex flex-wrap gap-2 mb-6"><span class="rounded-full bg-violet-50 text-violet-800 text-xs font-semibold px-3 py-1">Business OS</span><span class="rounded-full bg-violet-50 text-violet-800 text-xs font-semibold px-3 py-1">AI · üzleti diagnosztika</span></div><a href="#technologia" class="inline-flex rounded-xl bg-violet-700 text-white font-bold px-5 py-3">Technológiai megoldások →</a></div></article>
</div></div></section>

<section id="szolgaltatasok" class="py-16 lg:py-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-3xl mx-auto mb-12">
      <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-3">EGÉSZSÉG, FITNESS ÉS KAPCSOLÓDÓ SZOLGÁLTATÁSOK</p>
      <h2 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">Mozgás, regeneráció és aktív életmód.</h2>
      <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full mx-auto mt-5"></div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${cards}</div>
  </div>
</section>

<section id="technologia" class="py-16 bg-white border-y border-slate-200"><div class="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center"><div><p class="text-xs font-bold tracking-widest text-teal-700 mb-3">ÖNÁLLÓ TECHNOLÓGIAI ÜZLETÁG</p><h2 class="text-4xl font-black mb-4">Departify · Business Operating System</h2><p class="text-slate-600 mb-5">${esc(site.pages.departify.lead)}</p><p class="font-semibold mb-2">3–30 fős kisvállalkozásoknak · havi 49 €-tól</p><p class="inline-flex items-center gap-2 text-xs font-bold text-violet-700 bg-violet-50 border border-violet-200 px-3 py-1.5 rounded-full mb-5"><span class="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></span>Hamarosan indul · a bevezetés várhatóan január végén kezdődik</p><a href="${attr(base)}departify/" class="inline-flex bg-teal-700 text-white rounded-xl px-6 py-3 font-semibold">Departify bemutatása →</a><p class="text-xs text-slate-500 mt-4">Powered by ReComplex</p></div>${depGraphic()}<style>.dep-window{background:white;border:1px solid #d6e0d9;border-radius:14px;overflow:hidden;color:#172b30}.dep-window-top,.dep-window-bottom{display:flex;justify-content:space-between;gap:8px;padding:14px;border-bottom:1px solid #d6e0d9;font-size:12px}.dep-window-body{padding:20px}.dep-window-label,.dep-note{font-size:10px;color:#52645f}.dep-window h3{font-size:24px;font-weight:750;margin:8px 0 16px}.dep-task{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #e3ebe5;font-size:13px}.dep-task small{display:block;color:#52645f}.dep-task em{margin-left:auto;font-size:10px;color:#226d62;background:#e6f0e9;padding:5px;border-radius:4px}.dep-dot{display:none}</style></div></section>
<section class="py-6">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="bg-white rounded-3xl border border-slate-200/80 soft-shadow p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">${features}</div>
  </div>
</section>

<section id="rolunk" class="py-16 lg:py-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-3">RÓLUNK</p>
        <h2 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-5">${esc(h.about.title)}</h2>
        <p class="text-slate-600 text-lg leading-relaxed mb-8">${esc(h.about.lead)}</p>
        <div class="space-y-4">
          ${h.about.points.map(p => `<div class="flex gap-4"><div class="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 mt-2 shrink-0"></div><div><h4 class="font-bold text-slate-900">${esc(p.title)}</h4><p class="text-slate-500 text-sm">${esc(p.text)}</p></div></div>`).join('')}
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">${aboutTiles}</div>
    </div>
    <!-- Csapat: a két fejlesztő és szerepük -->
    <div class="mt-14">
      <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-4">${esc(h.team.kicker)}</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${h.team.people.map(m => `<div class="bg-white rounded-3xl border border-slate-200/80 soft-shadow p-6 flex gap-5 items-start">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br ${m.grad} text-white flex items-center justify-center text-xl font-black shrink-0">${esc(m.name.split(' ').map(w => w[0]).join(''))}</div>
          <div>
            <h3 class="text-lg font-extrabold text-slate-900">${esc(m.name)}</h3>
            <p class="text-sm font-semibold ${m.roleColor} mb-2">${esc(m.role)}</p>
            <p class="text-slate-500 text-sm leading-relaxed">${esc(m.text)}</p>
            <div class="flex flex-wrap gap-2 mt-3">${m.tags.map(t => `<span class="text-[11px] font-semibold text-slate-600 bg-slate-100 rounded-full px-2.5 py-1">${esc(t)}</span>`).join('')}</div>
            ${m.link ? `<a href="${attr(m.link.href)}" target="_blank" rel="noopener" class="inline-flex mt-3 text-sm font-semibold ${m.roleColor} hover:underline">${esc(m.link.label)} ↗</a>` : ''}
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section id="kapcsolat" class="py-10 lg:py-14">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-violet-700 to-teal-600 p-8 sm:p-12 text-white soft-shadow">
      <div class="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-white/10"></div>
      <div class="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <h2 class="text-2xl sm:text-3xl font-black tracking-tight mb-2">${esc(h.bottomTitle)}</h2>
          <p class="text-white/80 max-w-2xl mb-3">${esc(h.bottomLead)}</p>
          <p class="text-[11px] text-white/60 font-medium">${esc(h.contact.partner)} · <a href="${attr(h.contact.partnerHref)}" target="_blank" class="underline hover:text-white">omtg.hu</a></p>
        </div>
        <div class="flex flex-wrap gap-3 shrink-0">
          <a href="#szolgaltatasok" class="bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2"><i class="fa-solid fa-chart-simple"></i> Projekt státusz</a>
          <a href="mailto:${attr(h.contact.email)}" class="bg-white text-slate-900 hover:bg-slate-100 font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2"><i class="fa-solid fa-envelope"></i> Kapcsolatfelvétel</a>
        </div>
      </div>
    </div>
  </div>
</section>

${footer(site, base)}
</body>
</html>`;
}
