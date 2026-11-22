import { esc, attr, mailto } from '../lib/html.mjs';
import { head, header, footer, scripts } from './parts.mjs';

const demoHref = (c) => mailto('hello@recomplex.hu', c.ui.demoSubject, c.ui.demoBody);

const hero = (c) => `      <section class="hero" id="top">
        <div class="wrap hero__inner">
          <div class="hero__copy">
            <p class="eyebrow">${esc(c.hero.eyebrow)}</p>
            <h1 class="h-xl hero__title">
              <span class="line"><span>${esc(c.hero.titleLead)}</span></span>
              <span class="line"><span class="accent">${esc(c.hero.titleAccent)}</span></span>
            </h1>
            <p class="lead">${esc(c.hero.lead)}</p>
            <div class="hero__cta">
              <a class="btn btn--primary" href="${attr(demoHref(c))}">${esc(c.hero.ctaPrimary)} <span class="btn__arrow" aria-hidden="true">→</span></a>
              <a class="btn btn--link" href="https://departify.app">${esc(c.hero.ctaSecondary)}</a>
            </div>
            <p class="hero__note">${esc(c.hero.note)}</p>
          </div>
          <div class="queue" data-queue data-waiting-label="${attr(c.queue.waiting)}" data-approved-label="${attr(c.queue.approved)}">
            <div class="queue__bar">
              <span class="queue__path">${esc(c.queue.subtitle)}</span>
              <span class="queue__live">${esc(c.ui.live)}</span>
            </div>
            <ul class="queue__list">
${c.queue.items
  .map(
    (i) => `              <li class="queue__item">
                <span class="queue__text">
                  <span class="queue__tag">${esc(i.tag)}</span>
                  <span class="queue__label">${esc(i.text)}</span>
                </span>
                <button class="queue__ok" type="button">${esc(c.queue.approve)}</button>
              </li>`
  )
  .join('\n')}
            </ul>
            <div class="queue__foot">
              <span class="queue__count" data-queue-count>${esc(c.queue.items.length)} ${esc(c.queue.waiting)}</span>
              <span class="queue__foot-note">${esc(c.queue.footer)}</span>
            </div>
          </div>
        </div>
      </section>`;

const problem = (c) => `      <section class="section section--paper" id="problem">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.problem.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.problem.title)}</h2>
          </div>
          <div class="tiles reveal">
${c.problem.tiles
  .map(
    (t) => `            <div class="tile">
              <p class="tile__value">${esc(t.value)}</p>
              <p class="tile__label">${esc(t.label)}</p>
              <p class="tile__note">${esc(t.note)}</p>
            </div>`
  )
  .join('\n')}
          </div>
          <p class="source reveal">${esc(c.problem.source)}</p>
        </div>
      </section>`;

const whyNow = (c) => `      <section class="section section--deep" id="why-now">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.whyNow.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.whyNow.title)}</h2>
          </div>
          <div class="pillars">
${c.whyNow.pillars
  .map(
    (p) => `            <article class="pillar reveal">
              <p class="pillar__n">${esc(p.n)}</p>
              <p class="pillar__kicker">${esc(p.kicker)}</p>
              <h3 class="pillar__title">${esc(p.title)}</h3>
              <p class="pillar__body">${esc(p.body)}</p>
              <p class="pillar__proof">${esc(p.proof)}</p>
            </article>`
  )
  .join('\n')}
          </div>
          <div class="window reveal">
            <p class="window__label">${esc(c.whyNow.windowLabel)}</p>
            <p class="window__body">${esc(c.whyNow.windowBody)}</p>
          </div>
          <p class="source source--dark reveal">${esc(c.whyNow.source)}</p>
        </div>
      </section>`;

const solution = (c) => `      <section class="section" id="solution">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.solution.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.solution.title)}</h2>
          </div>
          <div class="steps">
${c.solution.steps
  .map(
    (s) => `            <article class="step reveal">
              <p class="step__n">${esc(s.n)}</p>
              <h3 class="step__title">${esc(s.title)}</h3>
              <p class="step__body">${esc(s.body)}</p>
            </article>`
  )
  .join('\n')}
          </div>
        </div>
      </section>

      <section class="section control" id="control">
        <div class="wrap">
          <div class="section-head section-head--split reveal">
            <div>
              <p class="eyebrow">${esc(c.control.eyebrow)}</p>
              <h2 class="h-lg">${esc(c.control.title)}</h2>
            </div>
            <ul class="compliance">
${c.control.compliance.map((x) => `              <li>${esc(x)}</li>`).join('\n')}
            </ul>
          </div>
          <div class="control__grid">
${c.control.columns
  .map(
    (col) => `            <article class="control__col reveal" data-tone="${attr(col.tone)}">
              <h3>${esc(col.title)}</h3>
              <ul>
${col.items.map((x) => `                <li>${esc(x)}</li>`).join('\n')}
              </ul>
            </article>`
  )
  .join('\n')}
          </div>
        </div>
      </section>`;

const product = (c) => `      <section class="section" id="product">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.product.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.product.title)}</h2>
            <p class="lead" style="margin-top:18px">${esc(c.product.sub)}</p>
          </div>
          <div class="depts reveal">
${c.product.departments
  .map(
    (d) => `            <article class="dept">
              <div class="dept__head">
                <h3 class="dept__name">${esc(d.name)}</h3>
                ${d.person ? `<span class="dept__person">${esc(d.person)}</span>` : ''}
              </div>
              <p class="dept__does">${esc(d.does)}</p>
              ${d.isNew ? `<p style="margin-top:10px"><span class="badge">${esc(c.ui.newBadge)}</span></p>` : ''}
            </article>`
  )
  .join('\n')}
          </div>

          <div class="included reveal">
            <p class="eyebrow">${esc(c.product.includedKicker)}</p>
            <h3 class="h-md">${esc(c.product.includedTitle)}</h3>
            <p class="lead" style="margin-top:12px">${esc(c.product.includedSub)}</p>
            <div class="included__grid">
${c.product.included
  .map(
    (m) => `              <div class="included__item">
                <span class="included__dot" aria-hidden="true"></span>
                <span>
                  <span class="included__name">${esc(m.name)}</span>
                  ${m.isNew ? ` <span class="badge">${esc(c.ui.newBadge)}</span>` : ''}<br>
                  <span class="included__does">${esc(m.does)}</span>
                </span>
              </div>`
  )
  .join('\n')}
            </div>
          </div>

          <div class="connections reveal">
            <p class="mono muted">21 ${esc(c.product.connectionsLine)}</p>
            <div class="connections__chips">
${c.product.connections.map((x) => `              <span class="chip">${esc(x)}</span>`).join('\n')}
              <span class="chip">${esc(c.product.connectionsNote)}</span>
            </div>
          </div>
        </div>
      </section>`;

const studio = (c) => `      <section class="section studio" id="studio">
        <div class="wrap">
          <div class="section-head section-head--split reveal">
            <div>
              <p class="eyebrow">${esc(c.studio.eyebrow)}</p>
              <h2 class="h-lg">${esc(c.studio.title)}</h2>
            </div>
            <p class="lead">${esc(c.studio.lead)}</p>
          </div>
          <div class="studio__cards">
${c.studio.cards
  .map(
    (card) => `            <article class="studio__card reveal">
              <h3>${esc(card.title)}</h3>
              <p>${esc(card.body)}</p>
            </article>`
  )
  .join('\n')}
          </div>
          <p class="studio__note reveal">${esc(c.studio.note)}</p>
        </div>
      </section>`;

const traction = (c) => `      <section class="section" id="traction">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.traction.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.traction.title)}</h2>
          </div>
          <div class="numbers reveal">
${c.traction.tiles
  .map(
    (t) => `            <div class="number">
              <p class="number__value">${esc(t.value)}</p>
              <p class="number__label">${esc(t.label)}</p>
              <p class="number__note">${esc(t.note)}</p>
            </div>`
  )
  .join('\n')}
          </div>
          <div class="timeline reveal">
${c.traction.timeline
  .map(
    (t) => `            <div class="tl">
              <p class="tl__when">${esc(t.when)}</p>
              <p class="tl__what">${esc(t.what)}</p>
            </div>`
  )
  .join('\n')}
          </div>
          <div class="prerevenue reveal">
            <p class="prerevenue__title">${esc(c.traction.prerevenueTitle)}</p>
            <p class="prerevenue__body">${esc(c.traction.prerevenueBody)}</p>
          </div>
        </div>
      </section>`;

const team = (c) => `      <section class="section team" id="team">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.team.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.team.title)}</h2>
          </div>
          <div class="people">
${c.team.people
  .map(
    (p) => `            <article class="person reveal">
              <span class="person__mono" aria-hidden="true">${esc(p.name.split(' ').map((w) => w[0]).join(''))}</span>
              <div>
                <h3 class="person__name">${esc(p.name)}</h3>
                <p class="person__role">${esc(p.role)} · ${esc(p.where)}</p>
                <p class="person__body">${esc(p.body)}</p>
              </div>
            </article>`
  )
  .join('\n')}
          </div>
        </div>
      </section>`;

const investors = (c) => `      <section class="section investors" id="investors">
        <div class="wrap">
          <div class="section-head reveal">
            <p class="eyebrow">${esc(c.investors.eyebrow)}</p>
            <h2 class="h-lg">${esc(c.investors.title)}</h2>
          </div>
          <div class="investors__cards">
${c.investors.cards
  .map(
    (card) => `            <article class="inv-card reveal">
              <p class="inv-card__label">${esc(card.label)}</p>
              <h3 class="inv-card__title">${esc(card.title)}</h3>
              <p class="inv-card__body">${esc(card.body)}</p>
              <p class="inv-card__note">${esc(card.note)}</p>
            </article>`
  )
  .join('\n')}
          </div>
          <div class="investors__cta reveal">
            <a class="btn btn--ghost" href="https://deck.departify.app/${attr(c.code === 'en' ? 'en' : c.code)}/">
              ${esc(c.investors.cta)} <span class="btn__arrow" aria-hidden="true">→</span>
            </a>
            <p class="mono muted">${esc(c.investors.honest)}</p>
          </div>
        </div>
      </section>`;

const cta = (c) => `      <section class="section cta" id="contact">
        <div class="wrap cta__inner">
          <div class="reveal">
            <p class="eyebrow">${esc(c.cta.eyebrow)}</p>
            <h2 class="cta__title">${esc(c.cta.title)}</h2>
            <p class="lead">${esc(c.cta.sub)}</p>
          </div>
          <div class="reveal">
            <div class="cta__actions">
              <a class="btn btn--primary" href="${attr(demoHref(c))}">${esc(c.cta.primary)} <span class="btn__arrow" aria-hidden="true">→</span></a>
              <a class="btn btn--link" href="mailto:hello@recomplex.hu">${esc(c.cta.secondary)}</a>
            </div>
            <p class="cta__note">${esc(c.cta.note)}</p>
          </div>
        </div>
      </section>`;

export function renderPage(c, { alternates, base = '' }) {
  return `${head(c, { url: c.url, alternates, base })}
<body>
${header(c, base)}
  <main id="main">
${hero(c)}
${problem(c)}
${whyNow(c)}
${solution(c)}
${product(c)}
${studio(c)}
${traction(c)}
${team(c)}
${investors(c)}
${cta(c)}
  </main>
${footer(c, base)}
${scripts(base)}
</body>
</html>
`;
}
