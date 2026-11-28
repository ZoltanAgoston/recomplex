import { esc, attr } from '../lib/html.mjs';
import { head, header, footer } from './parts.mjs';

export function renderHome(site, { base = '', path = '/' }) {
  const h = site.home;
  const cards = h.divisions.map(d => `
    <a class="glass-card division-card ${d.accent ? 'division-card--accent' : ''}" href="${attr(base + d.href.replace(/^\//,''))}">
      <div class="division-card__img"><img src="${attr(base + d.image)}" alt="${attr(d.name)}" loading="lazy"></div>
      <div class="division-card__body">
        <div class="pill">${esc(d.status)}</div>
        <h3>${esc(d.name)}</h3>
        <p>${esc(d.desc)}</p>
        <span class="card-link">Részleg megnyitása →</span>
      </div>
    </a>`).join('');

  const points = h.about.points.map(p => `
    <div class="glass-card info-card">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
    </div>`).join('');

  const stats = h.stats.map(s => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('');

  return `${head(site, { title: '', description: site.seo.description, path, base })}
<body>
<div class="bg-orb bg-orb--a"></div><div class="bg-orb bg-orb--b"></div><div class="bg-grid"></div>
${header(site, path, base)}
<main>
  <section class="hero">
    <div class="container hero__grid">
      <div class="hero__copy">
        <div class="eyebrow">${esc(h.eyebrow)}</div>
        <h1>${esc(h.title)}</h1>
        <p class="lead">${esc(h.lead)}</p>
        <div class="actions">
          <a class="btn btn--primary" href="${attr(h.primaryCta.href)}">${esc(h.primaryCta.label)}</a>
          <a class="btn btn--ghost" href="${attr(h.secondaryCta.href)}">${esc(h.secondaryCta.label)}</a>
        </div>
        <div class="stats glass-card">${stats}</div>
      </div>
      <div class="hero__visual glass-card">
        <img src="${attr(base + h.heroImage)}" alt="ReComplex" loading="eager">
      </div>
    </div>
  </section>

  <section class="section" id="rolunk">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow">Összefoglaló</div>
        <h2>${esc(h.about.title)}</h2>
        <p>${esc(h.about.lead)}</p>
      </div>
      <div class="grid-3">${points}</div>
    </div>
  </section>

  <section class="section" id="reszlegek">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow">Részlegek</div>
        <h2>Külön részlegek, külön oldalak</h2>
        <p>Minden ReComplex szolgáltatási ág saját fókuszt, saját identitást és saját oldalt kap.</p>
      </div>
      <div class="division-grid">${cards}</div>
    </div>
  </section>

  <section class="section" id="kapcsolat">
    <div class="container">
      <div class="contact-glass glass-card">
        <div>
          <div class="eyebrow">Kapcsolat</div>
          <h2>${esc(h.contact.title)}</h2>
          <p>${esc(h.contact.lead)}</p>
        </div>
        <div class="contact-actions">
          <a class="btn btn--primary" href="mailto:${attr(h.contact.email)}">${esc(h.contact.email)}</a>
          <a class="btn btn--ghost" href="${attr(h.contact.partnerHref)}" target="_blank" rel="noopener noreferrer">${esc(h.contact.partner)}</a>
        </div>
      </div>
    </div>
  </section>
</main>
${footer(site, base)}
</body>
</html>`;
}
