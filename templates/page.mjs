import { esc, attr } from '../lib/html.mjs';
import { head, header, footer, scripts } from './parts.mjs';

const hero = (c, base = '') => `      <section class="hero hero--new" id="top">
        <div class="wrap hero__inner hero__inner--new">
          <div class="hero__copy">
            <p class="eyebrow">${esc(c.hero.eyebrow)}</p>
            <h1 class="h-xl hero__title">
              <span class="line"><span>${esc(c.hero.titleLead)}</span></span>
              <span class="line"><span class="accent">${esc(c.hero.titleAccent)}</span></span>
            </h1>
            <p class="lead">${esc(c.hero.lead)}</p>
            <div class="hero__cta">
              <a class="btn btn--primary" href="#services">${esc(c.hero.ctaPrimary)} <span class="btn__arrow" aria-hidden="true">→</span></a>
              <a class="btn btn--link" href="#contact">${esc(c.hero.ctaSecondary)}</a>
            </div>
            <p class="hero__note">${esc(c.hero.note)}</p>
          </div>
          <div class="hero__visual reveal">
            <div class="hero__visual-frame">
              <img src="${attr(base + c.hero.image)}" alt="${attr(c.hero.imageAlt)}" width="1024" height="1024" loading="eager" decoding="async">
              <div class="hero__visual-badge">
                <span class="mono">${esc(c.hero.badge)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>`;

const about = (c) => `      <section class="section section--paper" id="about">
        <div class="wrap">
          <div class="section-head section-head--split reveal">
            <div>
              <p class="eyebrow">${esc(c.about.eyebrow)}</p>
              <h2 class="h-lg">${esc(c.about.title)}</h2>
            </div>
            <p class="lead">${esc(c.about.lead)}</p>
          </div>
          <div class="about__grid reveal">
${c.about.points
  .map(
    (p) => `            <article class="about__card">
              <p class="about__kicker mono">${esc(p.kicker)}</p>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.body)}</p>
            </article>`
  )
  .join('\n')}
          </div>
        </div>
      </section>`;

const services = (c, base = '') => `      <section class="section" id="services">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.services.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.services.title)}</h2>
            <p class="lead" style="margin-top:18px;max-width:62ch">${esc(c.services.lead)}</p>
          </div>
          <div class="services__grid">
${c.services.items
  .map(
    (s) => `            <article class="service-card reveal">
              <div class="service-card__media">
                <img src="${attr(base + s.image)}" alt="${attr(s.imageAlt)}" width="1024" height="682" loading="lazy" decoding="async">
                <span class="service-card__status mono">${esc(s.status)}</span>
              </div>
              <div class="service-card__body">
                <p class="service-card__brand mono">${esc(s.brand)}</p>
                <h3 class="service-card__title">${esc(s.title)}</h3>
                <p class="service-card__text">${esc(s.body)}</p>
                ${s.href ? `<a class="service-card__link" href="${attr(s.href)}" target="_blank" rel="noopener noreferrer">${esc(s.linkLabel)} <span aria-hidden="true">↗</span></a>` : `<span class="service-card__link service-card__link--muted">${esc(s.linkLabel)}</span>`}
              </div>
            </article>`
  )
  .join('\n')}
          </div>
        </div>
      </section>`;

const departify = (c, base = '') => `      <section class="section section--deep departify" id="departify">
        <div class="wrap departify__inner">
          <div class="departify__copy reveal">
            <p class="eyebrow">${esc(c.departify.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.departify.title)}</h2>
            <p class="lead" style="margin-top:18px">${esc(c.departify.lead)}</p>
            <ul class="departify__points">
${c.departify.points.map((p) => `              <li>${esc(p)}</li>`).join('\n')}
            </ul>
            <div class="hero__cta" style="margin-top:28px">
              <a class="btn btn--primary" href="https://departify.app" target="_blank" rel="noopener noreferrer">${esc(c.departify.cta)} <span class="btn__arrow" aria-hidden="true">→</span></a>
              <span class="mono muted" style="align-self:center">${esc(c.departify.powered)}</span>
            </div>
          </div>
          <div class="departify__visual reveal">
            <div class="departify__panel">
              <div class="departify__panel-bar">
                <span class="mono">departify.app</span>
                <span class="queue__live">${esc(c.departify.badge)}</span>
              </div>
              <img src="${attr(base + c.departify.image)}" alt="${attr(c.departify.imageAlt)}" width="1024" height="682" loading="lazy" decoding="async">
            </div>
          </div>
        </div>
      </section>`;

const partner = (c) => `      <section class="section" id="partner">
        <div class="wrap">
          <div class="section-head section-head--split reveal">
            <div>
              <p class="eyebrow">${esc(c.partner.eyebrow)}</p>
              <h2 class="h-lg">${esc(c.partner.title)}</h2>
            </div>
            <p class="lead">${esc(c.partner.lead)}</p>
          </div>
          <div class="partner__card reveal">
            <div class="partner__main">
              <p class="partner__name">${esc(c.partner.name)}</p>
              <p class="partner__role mono">${esc(c.partner.role)}</p>
              <p class="partner__body">${esc(c.partner.body)}</p>
              <a class="btn btn--ghost" href="https://omtg.hu" target="_blank" rel="noopener noreferrer">${esc(c.partner.cta)} <span class="btn__arrow" aria-hidden="true">→</span></a>
            </div>
            <div class="partner__side">
${c.partner.points
  .map(
    (p) => `              <div class="partner__point">
                <p class="partner__point-title">${esc(p.title)}</p>
                <p class="partner__point-body">${esc(p.body)}</p>
              </div>`
  )
  .join('\n')}
            </div>
          </div>
        </div>
      </section>`;

const contact = (c) => `      <section class="section cta" id="contact">
        <div class="wrap cta__inner">
          <div class="reveal">
            <p class="eyebrow">${esc(c.contact.eyebrow)}</p>
            <h2 class="cta__title">${esc(c.contact.title)}</h2>
            <p class="lead">${esc(c.contact.lead)}</p>
          </div>
          <div class="reveal">
            <div class="cta__actions">
              <a class="btn btn--primary" href="mailto:${attr(c.contact.email)}">${esc(c.contact.ctaPrimary)} <span class="btn__arrow" aria-hidden="true">→</span></a>
              <a class="btn btn--link" href="https://omtg.hu" target="_blank" rel="noopener noreferrer">${esc(c.contact.ctaSecondary)}</a>
            </div>
            <p class="cta__note">${esc(c.contact.note)}</p>
          </div>
        </div>
      </section>`;

export function renderPage(c, { alternates, base = '' }) {
  return `${head(c, { url: c.url, alternates, base })}
<body>
${header(c, base)}
  <main id="main">
${hero(c, base)}
${about(c)}
${services(c, base)}
${departify(c, base)}
${partner(c)}
${contact(c)}
  </main>
${footer(c, base)}
${scripts(base)}
</body>
</html>
`;
}
