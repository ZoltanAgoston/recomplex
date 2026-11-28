import { esc, attr, mailto } from '../lib/html.mjs';

const SITE = 'https://recomplex.hu';

export function head(c, { url, alternates, extra = '', base = '' }) {
  const fonts = [
    'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap',
  ];

  const hreflang = alternates
    .map((a) => `  <link rel="alternate" hreflang="${attr(a.code)}" href="${attr(SITE + a.href)}">`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="${attr(c.htmlLang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(c.seo.title)}</title>
  <meta name="description" content="${attr(c.seo.description)}">
  <link rel="canonical" href="${attr(SITE + url)}">
${hreflang}
  <link rel="alternate" hreflang="x-default" href="${attr(SITE + '/')}">
  <link rel="icon" href="${attr(base)}assets/img/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="${attr(base)}assets/img/rcx-r.png">
  <meta name="theme-color" content="#04101c">
  <meta name="color-scheme" content="dark">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ReComplex Kft">
  <meta property="og:title" content="${attr(c.seo.title)}">
  <meta property="og:description" content="${attr(c.seo.description)}">
  <meta property="og:url" content="${attr(SITE + url)}">
  <meta property="og:locale" content="${attr(c.locale)}">
  <meta property="og:image" content="${attr(SITE + '/assets/img/og-' + c.code + '.png')}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${fonts[0]}">
  <link rel="stylesheet" href="${attr(base)}assets/css/site.css">
  <script>document.documentElement.classList.add('js');</script>
${extra}</head>`;
}

export function header(c, base = '') {
  const ctaHref = c.ui.headerCtaHref || mailto('hello@recomplex.hu', c.ui.demoSubject || '', c.ui.demoBody || '');
  const ctaLabel = c.ui.headerCta || c.ui.demo || 'Contact';
  const langLinks = c.languages
    .map(
      (l) =>
        `      <a href="${attr(base + l.href.replace(/^\//, ''))}"${l.code === c.code ? ' aria-current="true"' : ''} hreflang="${attr(l.code)}">${esc(l.code.toUpperCase())}</a>`
    )
    .join('\n');

  const navLinks = c.nav
    .map((n) => `        <a href="${attr(n.href)}">${esc(n.label)}</a>`)
    .join('\n');

  return `  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${attr(base)}" aria-label="ReComplex Kft">
        <img class="brand__mark" src="${attr(base)}assets/img/rcx-mark-color.png" alt="" width="44" height="44">
        <span class="brand__name"><em>Re</em>Complex<span> Kft</span></span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-label="${attr(c.ui.menu)}"><span></span></button>
      <div class="header__panel">
        <nav class="nav" aria-label="Main">
${navLinks}
        </nav>
        <div class="lang" role="group" aria-label="${attr(c.ui.language)}">
${langLinks}
        </div>
        <div class="header__cta"><a class="btn btn--primary" href="${attr(ctaHref)}">${esc(ctaLabel)}</a></div>
      </div>
    </div>
  </header>`;
}

export function footer(c, base = '') {
  const legalRows = c.footer.legalRows
    .map(
      (r) => `        <div class="legal-row">
          <dt>${esc(r.label)}</dt>
          <dd>${r.href ? `<a href="${attr(r.href)}">${esc(r.value)}</a>` : esc(r.value)}</dd>
        </div>`
    )
    .join('\n');

  const langLinks = c.languages
    .map(
      (l) =>
        `      <a href="${attr(base + l.href.replace(/^\//, ''))}" hreflang="${attr(l.code)}"${l.code === c.code ? ' aria-current="true"' : ''}>${esc(l.label)}</a>`
    )
    .join('\n');

  const productHref = c.footer.productHref || 'https://departify.app';
  const productNote = c.footer.productNote ? `<br><span class="mono">${esc(c.footer.productNote)}</span>` : '';

  return `  <footer class="site-footer">
    <div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <img class="footer__logo" src="${attr(base)}assets/img/rcx-mark-color.png" alt="ReComplex Kft" width="56" height="56">
          <p class="footer__blurb">${esc(c.footer.blurb)}</p>
          <p class="footer__product"><strong>${esc(c.footer.product)}</strong> · <a href="${attr(productHref)}">${esc(c.footer.productHrefLabel || productHref.replace(/^https?:\/\//, ''))}</a>${productNote}</p>
        </div>
        <dl class="footer__legal">
${legalRows}
        </dl>
      </div>
      <div class="footer__bottom">
        <span>© <span data-year>2026</span> ReComplex Kft. ${esc(c.footer.rights)}</span>
        <div class="footer__links">
          <a href="${attr(base + c.legalUrl.replace(/^\//, ''))}">${esc(c.footer.legalTitle)}</a>
          <a href="https://omtg.hu" target="_blank" rel="noopener noreferrer">omtg.hu</a>
          <a href="#top">${esc(c.footer.backToTop)}</a>
        </div>
        <div class="lang" role="group" aria-label="${attr(c.ui.language)}">
${langLinks}
        </div>
      </div>
    </div>
  </footer>`;
}

export function scripts(base = '') {
  return `  <script type="module" src="${attr(base)}assets/js/site.js"></script>`;
}
