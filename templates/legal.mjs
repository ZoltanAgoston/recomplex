import { esc, attr } from '../lib/html.mjs';
import { head, header, footer } from './parts.mjs';

export function renderLegal(site, { base = '', path = '/legal/' }) {
  const sections = site.legal.sections.map(s => `
    <section class="glass-card info-card legal-card">
      <h2>${esc(s.h)}</h2>
      ${s.p.map(p => `<p>${esc(p)}</p>`).join('')}
    </section>`).join('');

  return `${head(site, { title: site.legal.title, description: site.legal.intro, path, base })}
<body>
<div class="bg-orb bg-orb--a"></div><div class="bg-orb bg-orb--b"></div><div class="bg-grid"></div>
${header(site, path, base)}
<main>
  <section class="page-hero">
    <div class="container narrow">
      <div class="eyebrow">Jogi</div>
      <h1>${esc(site.legal.title)}</h1>
      <p class="lead">${esc(site.legal.intro)}</p>
    </div>
  </section>
  <section class="section">
    <div class="container narrow legal-stack">${sections}
      <p class="muted">${esc(site.legal.updated)}</p>
    </div>
  </section>
</main>
${footer(site, base)}
</body>
</html>`;
}
