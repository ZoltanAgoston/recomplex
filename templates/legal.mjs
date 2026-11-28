import { esc, attr } from '../lib/html.mjs';
import { head, header, footer } from './parts.mjs';

export function renderLegal(site, { base = '', path = '/legal/' }) {
  const sections = site.legal.sections.map(s => `
    <section class="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 soft-shadow">
      <h2 class="text-xl font-extrabold text-slate-900 mb-4">${esc(s.h)}</h2>
      ${s.p.map(p => `<p class="text-slate-600 text-sm leading-relaxed mb-3 last:mb-0">${esc(p)}</p>`).join('')}
    </section>`).join('');

  return `${head(site, { title: site.legal.title, description: site.legal.intro, path, base })}
<body class="bg-slate-50 text-slate-900 antialiased">
${header(site, path, base)}
<section class="hero-mesh">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
    <div class="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-4 py-1.5 rounded-full text-xs font-bold text-orange-600 mb-5"><i class="fa-solid fa-scale-balanced"></i> Jogi</div>
    <h1 class="text-4xl font-black tracking-tight text-slate-900 mb-3">${esc(site.legal.title)}</h1>
    <p class="text-slate-600 text-lg">${esc(site.legal.intro)}</p>
  </div>
</section>
<section class="py-10 pb-16">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
    ${sections}
    <p class="text-slate-400 text-sm">${esc(site.legal.updated)}</p>
  </div>
</section>
${footer(site, base)}
</body>
</html>`;
}
