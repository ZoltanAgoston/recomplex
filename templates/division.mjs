import { esc, attr } from '../lib/html.mjs';
import { head, header, footer } from './parts.mjs';

export function renderDivision(site, page, { base = '', path = '/' }) {
  const highlights = page.highlights.map(x => `
    <div class="glass-card info-card">
      <h3>${esc(x.title)}</h3>
      <p>${esc(x.text)}</p>
    </div>`).join('');

  const details = page.details.map(d => `<li>${esc(d)}</li>`).join('');
  const external = page.external ? `<a class="btn btn--ghost" href="${attr(page.external.href)}" target="_blank" rel="noopener noreferrer">${esc(page.external.label)}</a>` : '';
  const ctaTarget = page.cta.external ? ' target="_blank" rel="noopener noreferrer"' : '';
  const accentClass = page.separate ? ' page-hero--separate' : '';

  return `${head(site, { title: page.title, description: page.lead, path, base })}
<body>
<div class="bg-orb bg-orb--a"></div><div class="bg-orb bg-orb--b"></div><div class="bg-grid"></div>
${header(site, path, base)}
<main>
  <section class="page-hero${accentClass}">
    <div class="container hero__grid">
      <div class="hero__copy">
        <div class="eyebrow">${esc(page.eyebrow)}</div>
        <div class="pill">${esc(page.status)}</div>
        <h1>${esc(page.title)}</h1>
        <p class="subtitle">${esc(page.subtitle)}</p>
        <p class="lead">${esc(page.lead)}</p>
        <div class="actions">
          <a class="btn btn--primary" href="${attr(page.cta.href)}"${ctaTarget}>${esc(page.cta.label)}</a>
          ${external}
        </div>
      </div>
      <div class="hero__visual glass-card">
        <img src="${attr(base + page.image)}" alt="${attr(page.title)}">
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow">Amit kínál</div>
        <h2>${esc(page.title)} – fő területek</h2>
        <p>A részleg jelenleg kialakítás alatt áll, az alábbi irányok mentén épül.</p>
      </div>
      <div class="grid-3">${highlights}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="glass-card detail-card">
        <div>
          <div class="eyebrow">Részletek</div>
          <h2>Fókuszpontok</h2>
        </div>
        <ul class="detail-list">${details}</ul>
      </div>
    </div>
  </section>
</main>
${footer(site, base)}
</body>
</html>`;
}
