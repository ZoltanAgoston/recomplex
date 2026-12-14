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

export function renderComingSoon(site) {
  // A Departify külön üzleti irány (technológia), nem az egészség-részlegek egyike
  const egeszseg = site.serviceBar.filter((s) => s.slug !== 'departify');
  const reszlegek = egeszseg.map((s) => `
        <li style="--c:${attr(ikonSzin[s.color] || '#2563eb')}">
          <span class="pont"></span><strong>${esc(s.name)}</strong><small>${esc(s.sub)}</small>
        </li>`).join('');

  const title = 'ReComplex Kft. | Hamarosan';
  const desc = 'Új weboldalunk hamarosan elkészül. ReComplex – életminőség, egészség és technológia egy helyen.';

  return `<!DOCTYPE html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="https://recomplex.hu/">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://recomplex.hu/">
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
    <img class="logo" src="/assets/img/original-company-logo.png" alt="ReComplex Kft.">
    <span class="cimke"><i></i>HAMAROSAN</span>
    <h1>Életminőség. Egészség. Technológia.<br><em>Hamarosan egy helyen.</em></h1>
    <p class="lead">Új weboldalunkon dolgozunk. Hamarosan itt mutatjuk be a ReComplex szolgáltatási ökoszisztémáját – az egészség és életminőség részlegeitől a Departify üzleti rendszerig.</p>
    <section class="irany">
      <h2>Egészség és életminőség</h2>
      <ul>${reszlegek}
      </ul>
    </section>
    <section class="irany tech">
      <h2>Technológia · új üzleti részleg</h2>
      <div class="departify">
        <strong>Departify</strong>
        <span>Üzleti rendszer mikro- és kisvállalkozásoknak – a napi működéstől az induló vállalkozások tervezéséig.</span>
      </div>
    </section>
    <div class="kapcsolat">
      <p>Kérdésed van, vagy értesülnél elsőként?</p>
      <a class="gomb" href="mailto:${attr(site.email)}">${esc(site.email)}</a>
    </div>
  </main>
  <footer>
    <div>${esc(site.legalLine)} · webfejlesztés: Ágoston Zoltán · <a href="https://omtg.hu" target="_blank" rel="noopener">OMTG</a></div>
    <div class="build">${buildLine(site)}</div>
  </footer>
</body>
</html>`;
}
