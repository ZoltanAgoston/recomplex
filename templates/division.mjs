import { esc, attr } from '../lib/html.mjs';
import { head, header, footer } from './parts.mjs';

export function renderDivision(site, page, { base = '', path = '/' }) {
  const isDep = !!page.separate;
  const accent = isDep ? 'emerald' : 'orange';
  const accentText = isDep ? 'text-emerald-400' : 'text-orange-400';
  const accentBg = isDep ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-orange-500/10 border-orange-500/20';
  const accentBtn = isDep ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30' : 'bg-orange-600 hover:bg-orange-500 shadow-orange-600/30';
  const glow = isDep ? 'bg-emerald-500/10' : 'bg-orange-600/10';

  const highlights = page.highlights.map(x => `
    <div class="glass-panel rounded-2xl p-6 border border-zinc-800 hover:border-${accent}-500/40 transition-all">
      <div class="w-12 h-12 rounded-xl ${accentBg} border flex items-center justify-center ${accentText} text-xl mb-4"><i class="fa-solid fa-check"></i></div>
      <h3 class="text-lg font-bold text-white mb-2">${esc(x.title)}</h3>
      <p class="text-zinc-400 text-sm leading-relaxed">${esc(x.text)}</p>
    </div>`).join('');

  const details = page.details.map(d => `<div class="flex items-start gap-3 text-zinc-300"><i class="fa-solid fa-circle-check ${accentText} mt-1"></i><span>${esc(d)}</span></div>`).join('');
  const extBtn = page.external ? `<a href="${attr(page.external.href)}" target="_blank" class="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all flex items-center gap-2"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${esc(page.external.label)}</a>` : '';
  const ctaTarget = page.cta.external ? ' target="_blank"' : '';

  return `${head(site, { title: page.title, description: page.lead, path, base })}
<body class="bg-[#0a0a0a] text-zinc-100 antialiased selection:bg-orange-500 selection:text-white">
${header(site, path, base)}

<section class="relative pt-20 pb-16 md:pt-28 md:pb-20 overflow-hidden">
  <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ${glow} rounded-full blur-[120px] pointer-events-none"></div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <div class="inline-flex items-center gap-2 ${accentBg} border px-4 py-1.5 rounded-full text-xs font-bold ${accentText} mb-6"><i class="fa-solid fa-layer-group"></i> ${esc(page.eyebrow)}</div>
        <div class="mb-4"><span class="bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-semibold px-3 py-1 rounded-full">${esc(page.status)}</span></div>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4">${esc(page.title)}</h1>
        <p class="text-xl ${accentText} font-medium mb-5">${esc(page.subtitle)}</p>
        <p class="text-zinc-400 text-lg leading-relaxed mb-8">${esc(page.lead)}</p>
        <div class="flex flex-wrap gap-4">
          <a href="${attr(page.cta.href)}"${ctaTarget} class="${accentBtn} text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2">${esc(page.cta.label)}</a>
          ${extBtn}
        </div>
      </div>
      <div class="glass-panel rounded-3xl p-3 border border-zinc-800 ${isDep ? 'glow-green' : 'glow-orange'}">
        <img src="${attr(base + page.image)}" alt="${attr(page.title)}" class="w-full h-[360px] sm:h-[440px] object-cover rounded-2xl">
      </div>
    </div>
  </div>
</section>

<section class="py-20 bg-zinc-900/40 border-t border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-3xl mx-auto mb-12">
      <h2 class="text-xs font-semibold ${accentText} uppercase tracking-widest mb-3">A részleg fő területei</h2>
      <h3 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">${esc(page.title)} – amit kínál</h3>
      <p class="text-zinc-400">A részleg jelenleg kialakítás alatt áll, az alábbi irányok mentén épül.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">${highlights}</div>
  </div>
</section>

<section class="py-20 border-t border-zinc-800">
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="glass-panel rounded-2xl p-8 sm:p-10 border border-zinc-800">
      <h2 class="text-2xl font-bold text-white mb-6">Fókuszpontok</h2>
      <div class="space-y-4 text-sm sm:text-base">${details}</div>
    </div>
  </div>
</section>

${footer(site, base)}
</body>
</html>`;
}
