import { esc, attr } from '../lib/html.mjs';
import { head, header, footer } from './parts.mjs';

export function renderLegal(site, { base = '', path = '/legal/' }) {
  const sections = site.legal.sections.map(s => `
    <section class="glass-panel rounded-2xl p-6 sm:p-8 border border-zinc-800">
      <h2 class="text-xl font-bold text-white mb-4">${esc(s.h)}</h2>
      ${s.p.map(p => `<p class="text-zinc-400 text-sm leading-relaxed mb-3 last:mb-0">${esc(p)}</p>`).join('')}
    </section>`).join('');

  return `${head(site, { title: site.legal.title, description: site.legal.intro, path, base })}
<body class="bg-[#0a0a0a] text-zinc-100 antialiased selection:bg-orange-500 selection:text-white">
${header(site, path, base)}
<section class="relative pt-20 pb-12 md:pt-28 overflow-hidden">
  <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none"></div>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div class="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full text-xs font-bold text-orange-400 mb-6"><i class="fa-solid fa-scale-balanced"></i> Jogi</div>
    <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">${esc(site.legal.title)}</h1>
    <p class="text-zinc-400 text-lg">${esc(site.legal.intro)}</p>
  </div>
</section>
<section class="py-12 pb-20 border-t border-zinc-800">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
    ${sections}
    <p class="text-zinc-500 text-sm">${esc(site.legal.updated)}</p>
  </div>
</section>
${footer(site, base)}
</body>
</html>`;
}
