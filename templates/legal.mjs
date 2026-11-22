import { esc, attr } from '../lib/html.mjs';
import { head, header, footer, scripts } from './parts.mjs';

export function renderLegal(c, { url, alternates, base = '' }) {
  const sections = c.legal.sections
    .map(
      (s) => `      <section class="legal-section reveal">
        <h2>${esc(s.h)}</h2>
${s.p.map((p) => `        <p>${esc(p)}</p>`).join('\n')}
      </section>`
    )
    .join('\n');

  const extra = `  <meta name="robots" content="noindex, follow">\n`;

  return `${head(c, { url, alternates, extra, base })}
<body>
${header(c, base)}
  <main id="main">
    <section class="legal-page">
      <div class="wrap">
        <div class="legal-page__head reveal">
          <p class="eyebrow">ReComplex Kft</p>
          <h1 class="h-lg">${esc(c.legal.title)}</h1>
          <p class="legal-page__intro">${esc(c.legal.intro)}</p>
        </div>
        <div class="legal-sections">
${sections}
        </div>
        <p class="legal-page__updated">${esc(c.legal.updated)}</p>
      </div>
    </section>
  </main>
${footer(c, base)}
${scripts(base)}
</body>
</html>
`;
}
