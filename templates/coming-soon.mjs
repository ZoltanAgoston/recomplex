import { esc, attr } from '../lib/html.mjs';
import { buildLine } from './parts.mjs';

/**
 * "Hamarosan" oldal a recomplex.hu production környezethez.
 * Önálló, külső CDN nélküli oldal (gyors, mobile-first).
 * A részlegeket a content/hu.js serviceBar listájából veszi.
 */
const ikonSzin = {
  orange: '#f97316', teal: '#14b8a6', amber: '#f59e0b',
  lime: '#65a30d', sky: '#0284c7', violet: '#7c3aed', indigo: '#4f46e5',
};

/* Nyelvek: magyar a gyökérben (/), a többi saját útvonalon. */
export const CS_LANGS = ['hu', 'en', 'de', 'es', 'ro'];
export const csPath = (lang) => (lang === 'hu' ? '/' : `/${lang}/`);

// departify.app nyelvi útvonalai (német nincs, ott az angolt használjuk)
const DEP_URL = { hu: 'https://www.departify.app/hu', en: 'https://www.departify.app/en', de: 'https://www.departify.app/en', es: 'https://www.departify.app/', ro: 'https://www.departify.app/en' };

const T = {
  hu: { label: 'Magyar', badge: 'HAMAROSAN', title: 'ReComplex Kft. | Hamarosan',
    desc: 'Új weboldalunk hamarosan elkészül. ReComplex – életminőség, egészség és technológia egy helyen.',
    h1: 'Életminőség. Egészség. Technológia.', h1em: 'Hamarosan egy helyen.',
    lead: 'Új weboldalunkon dolgozunk. Hamarosan itt mutatjuk be a ReComplex szolgáltatási ökoszisztémáját – az egészség és életminőség részlegeitől a Departify üzleti rendszerig.',
    health: 'Egészség és életminőség · bevezetés alatt', launch: 'Hamarosan indul · a bevezetés várhatóan január végén kezdődik', tech: 'Technológia · új üzleti részleg',
    dep: 'Vállalatirányítási szoftver kisvállalkozásoknak: ügyfelek, számlák, közösségi média és naptár egy helyen, digitális csapattal.',
    depMore: 'departify.app ↗', ask: 'Kérdésed van, vagy értesülnél elsőként?',
    legal: 'ReComplex Kft. · Dunaszeg, Magyarország', dev: 'webfejlesztés',
    subs: { removepain: 'Fizioterápia', renter: 'Tér- és eszközbérlés' } },
  en: { label: 'English', badge: 'COMING SOON', title: 'ReComplex Kft. | Coming soon',
    desc: 'Our new website is coming soon. ReComplex – quality of life, health and technology in one place.',
    h1: 'Quality of life. Health. Technology.', h1em: 'Soon in one place.',
    lead: 'We are working on our new website. Soon we will present the ReComplex service ecosystem here – from our health and wellbeing divisions to the Departify business system.',
    health: 'Health and wellbeing · being rolled out', launch: 'Launching soon · roll-out expected to start in late January', tech: 'Technology · new business division',
    dep: 'Business management software for small businesses: clients, invoices, social media and calendar in one place, with a digital team.',
    depMore: 'departify.app ↗', ask: 'Have a question, or want to be the first to know?',
    legal: 'ReComplex Kft. · Dunaszeg, Hungary', dev: 'web development',
    subs: { removepain: 'Physiotherapy', renter: 'Space and equipment rental' } },
  de: { label: 'Deutsch', badge: 'DEMNÄCHST', title: 'ReComplex Kft. | Demnächst',
    desc: 'Unsere neue Website ist bald fertig. ReComplex – Lebensqualität, Gesundheit und Technologie an einem Ort.',
    h1: 'Lebensqualität. Gesundheit. Technologie.', h1em: 'Bald an einem Ort.',
    lead: 'Wir arbeiten an unserer neuen Website. Bald stellen wir hier das Service-Ökosystem von ReComplex vor – von unseren Bereichen für Gesundheit und Wohlbefinden bis zum Unternehmenssystem Departify.',
    health: 'Gesundheit und Wohlbefinden · in Einführung', launch: 'Startet bald · die Einführung beginnt voraussichtlich Ende Januar', tech: 'Technologie · neuer Geschäftsbereich',
    dep: 'Unternehmenssoftware für kleine Betriebe: Kunden, Rechnungen, Social Media und Kalender an einem Ort, mit einem digitalen Team.',
    depMore: 'departify.app ↗', ask: 'Haben Sie Fragen, oder möchten Sie als Erste informiert werden?',
    legal: 'ReComplex Kft. · Dunaszeg, Ungarn', dev: 'Webentwicklung',
    subs: { removepain: 'Physiotherapie', renter: 'Raum- und Gerätevermietung' } },
  es: { label: 'Español', badge: 'PRÓXIMAMENTE', title: 'ReComplex Kft. | Próximamente',
    desc: 'Nuestra nueva web estará lista muy pronto. ReComplex – calidad de vida, salud y tecnología en un solo lugar.',
    h1: 'Calidad de vida. Salud. Tecnología.', h1em: 'Pronto en un solo lugar.',
    lead: 'Estamos preparando nuestra nueva web. Muy pronto presentaremos aquí el ecosistema de servicios de ReComplex: desde nuestras divisiones de salud y bienestar hasta el sistema empresarial Departify.',
    health: 'Salud y bienestar · en fase de implantación', launch: 'Muy pronto · el lanzamiento está previsto para finales de enero', tech: 'Tecnología · nueva división de negocio',
    dep: 'Software de gestión para pequeñas empresas: clientes, facturas, redes sociales y calendario en un solo lugar, con un equipo digital.',
    depMore: 'departify.app ↗', ask: '¿Tienes alguna pregunta o quieres ser el primero en enterarte?',
    legal: 'ReComplex Kft. · Dunaszeg, Hungría', dev: 'desarrollo web',
    subs: { removepain: 'Fisioterapia', renter: 'Alquiler de espacios y equipos' } },
  ro: { label: 'Română', badge: 'ÎN CURÂND', title: 'ReComplex Kft. | În curând',
    desc: 'Noul nostru site va fi gata în curând. ReComplex – calitatea vieții, sănătate și tehnologie într-un singur loc.',
    h1: 'Calitatea vieții. Sănătate. Tehnologie.', h1em: 'În curând, într-un singur loc.',
    lead: 'Lucrăm la noul nostru site. În curând vom prezenta aici ecosistemul de servicii ReComplex – de la diviziile de sănătate și bunăstare până la sistemul de afaceri Departify.',
    health: 'Sănătate și bunăstare · în curs de lansare', launch: 'Se lansează în curând · lansarea este așteptată spre sfârșitul lunii ianuarie', tech: 'Tehnologie · nouă divizie de afaceri',
    dep: 'Software de management pentru firme mici: clienți, facturi, social media și calendar într-un singur loc, cu o echipă digitală.',
    depMore: 'departify.app ↗', ask: 'Ai o întrebare sau vrei să afli primul?',
    legal: 'ReComplex Kft. · Dunaszeg, Ungaria', dev: 'dezvoltare web',
    subs: { removepain: 'Fizioterapie', renter: 'Închiriere de spații și echipamente' } },
};

export function renderComingSoon(site, lang = 'hu') {
  const t = T[lang] || T.hu;
  const url = `https://recomplex.hu${csPath(lang)}`;
  const alternates = CS_LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="https://recomplex.hu${csPath(l)}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="https://recomplex.hu/">`;
  const nyelvek = CS_LANGS.map((l) => `<a href="${csPath(l)}" lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('');
  // A Departify külön üzleti irány (technológia), nem az egészség-részlegek egyike
  const egeszseg = site.serviceBar.filter((s) => s.slug !== 'departify');
  const reszlegek = egeszseg.map((s) => `
        <li style="--c:${attr(ikonSzin[s.color] || '#2563eb')}">
          <span class="pont"></span><strong>${esc(s.name)}</strong><small>${esc(t.subs[s.slug] || s.sub)}</small>
        </li>`).join('');

  const title = t.title;
  const desc = t.desc;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="${url}">
${alternates}
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://recomplex.hu/assets/img/upload-2.png">
<link rel="icon" href="/favicon.png" type="image/png">
<style>
  *{box-sizing:border-box}
  html,body{margin:0}
  body{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;
    font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#0f172a;line-height:1.55;
    background:radial-gradient(900px 500px at 15% 5%,rgba(59,130,246,.16),transparent 55%),
      radial-gradient(700px 420px at 90% 15%,rgba(139,92,246,.14),transparent 55%),
      radial-gradient(700px 460px at 50% 105%,rgba(20,184,166,.14),transparent 60%),#f8fafc}
  main{flex:1;width:100%;max-width:980px;margin:0 auto;padding:28px 18px 24px;display:flex;flex-direction:column;align-items:center;text-align:center}
  .logo{width:220px;max-width:70vw;height:auto;margin:8px auto 28px}
  .nyelvek{display:flex;gap:6px;justify-content:center;margin:0 0 18px}
  .nyelvek a{font-size:12px;font-weight:700;letter-spacing:1px;color:#475569;text-decoration:none;padding:7px 11px;border-radius:20px;border:1px solid #e2e8f0;background:rgba(255,255,255,.7)}
  .nyelvek a[aria-current]{color:#fff;background:#0f172a;border-color:#0f172a}
  a.departify{text-decoration:none}
  .departify .launch{display:inline-block;margin-top:8px;font-size:12px;font-weight:700;color:#fff;background:rgba(255,255,255,.16);border-radius:20px;padding:4px 10px}
  .departify em{font-style:normal;font-size:13px;font-weight:700;color:#fff;white-space:nowrap}
  .cimke{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:800;letter-spacing:2px;color:#6d28d9;
    background:rgba(255,255,255,.8);border:1px solid #e9e3ff;border-radius:30px;padding:7px 14px}
  .cimke i{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.5);animation:pulzus 2s infinite}
  @keyframes pulzus{70%{box-shadow:0 0 0 10px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
  h1{font-size:clamp(36px,9vw,76px);line-height:1.04;letter-spacing:-.05em;font-weight:850;margin:18px 0 14px}
  h1 em{font-style:normal;background:linear-gradient(110deg,#3b82f6,#8b5cf6 50%,#14b8a6);-webkit-background-clip:text;background-clip:text;color:transparent}
  .lead{font-size:clamp(16px,2.6vw,20px);color:#475569;max-width:58ch;margin:0 auto}
  .irany{width:100%;margin-top:30px}
  .irany h2{font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#64748b;margin:0 0 12px}
  .tech{margin-top:22px}
  .departify{display:flex;flex-direction:column;gap:4px;text-align:left;padding:18px;border-radius:20px;color:#fff;
    background:linear-gradient(120deg,#4c1d95,#6d28d9 45%,#2563eb);box-shadow:0 16px 40px -18px rgba(76,29,149,.6)}
  .departify strong{font-size:22px;letter-spacing:-.02em}
  .departify span{font-size:14px;color:#e0e7ff}
  ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}
  li{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:14px;border-radius:18px;
    background:rgba(255,255,255,.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid #fff;
    box-shadow:0 10px 30px -16px rgba(15,23,42,.2)}
  li strong{font-size:15px}
  li small{font-size:12px;color:#64748b}
  .pont{width:10px;height:10px;border-radius:50%;background:var(--c);margin-bottom:6px}
  .kapcsolat{margin-top:30px;display:flex;flex-direction:column;align-items:center;gap:10px}
  .kapcsolat p{margin:0;color:#475569;font-size:14px}
  .gomb{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:12px 26px;border-radius:30px;
    color:#fff;font-weight:700;text-decoration:none;background:linear-gradient(110deg,#7c3aed,#2563eb,#0d9488);
    box-shadow:0 12px 30px -12px rgba(37,99,235,.55)}
  .gomb:focus-visible{outline:3px solid #0ea5e9;outline-offset:4px}
  footer{padding:20px 18px 28px;text-align:center;font-size:12px;color:#64748b}
  footer a{color:#ea580c;text-decoration:none}
  footer .build{margin-top:4px;font:10px ui-monospace,monospace;color:#94a3b8}
  @media(min-width:720px){
    main{padding-top:56px}
    ul{grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
    .departify{flex-direction:row;align-items:center;gap:18px;padding:22px 26px}
    li{padding:18px}
  }
  @media(prefers-reduced-motion:reduce){.cimke i{animation:none}}
</style>
</head>
<body>
  <main>
    <nav class="nyelvek" aria-label="Nyelv / Language">${nyelvek}</nav>
    <img class="logo" src="/assets/img/original-company-logo.png" alt="ReComplex Kft.">
    <span class="cimke"><i></i>${esc(t.badge)}</span>
    <h1>${esc(t.h1)}<br><em>${esc(t.h1em)}</em></h1>
    <p class="lead">${esc(t.lead)}</p>
    <section class="irany">
      <h2>${esc(t.health)}</h2>
      <ul>${reszlegek}
      </ul>
    </section>
    <section class="irany tech">
      <h2>${esc(t.tech)}</h2>
      <a class="departify" href="${attr(DEP_URL[lang])}" target="_blank" rel="noopener">
        <strong>Departify</strong>
        <span>${esc(t.dep)}<br><b class="launch">${esc(t.launch)}</b></span>
        <em>${esc(t.depMore)}</em>
      </a>
    </section>
    <div class="kapcsolat">
      <p>${esc(t.ask)}</p>
      <a class="gomb" href="mailto:${attr(site.email)}">${esc(site.email)}</a>
    </div>
  </main>
  <footer>
    <div>${esc(t.legal)} · ${esc(t.dev)}: Ágoston Zoltán · <a href="https://omtg.hu" target="_blank" rel="noopener">OMTG</a></div>
    <div class="build">${buildLine(site)}</div>
  </footer>
</body>
</html>`;
}
