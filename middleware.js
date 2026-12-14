/**
 * Vercel Routing Middleware — access kódos védelem a teszt környezethez.
 *
 * - Production (recomplex.hu): nem csinál semmit, minden kérés átmegy.
 * - Preview (teszt.recomplex.hu és minden *.vercel.app preview URL):
 *   belépő oldalt mutat, amíg a látogató meg nem adja az access kódot.
 *
 * A kód nyíltan nincs a repóban (a repó publikus), csak a hash-e.
 * Ha a Vercel projektben be van állítva az ACCESS_CODE környezeti változó
 * (Preview target), az felülírja a beépített kódot.
 */

export const config = {
  // Minden útvonal, kivéve a belépő oldalhoz kellő logót és a favicont
  matcher: ['/((?!favicon\\.png$|assets/img/original-emblem\\.png$).*)'],
};

const SUTI = 'rcx_teszt';
const BELEPES = '/__belepes';
const KILEPES = '/__kilepes';
const SUTI_ELETTARTAM = 60 * 60 * 24 * 14; // 14 nap
// tokenFor(<alapértelmezett access kód>) – csak a hash, maga a kód nincs a forrásban
const ALAP_TOKEN = '6c0627154db8990cc1403821206ae55993ac2eab3500da75b0aba2ebbb3720d0';

// Ugyanaz, mint a @vercel/functions next(): a kérés megy tovább a statikus fájlhoz
const tovabb = (fejlecek = {}) =>
  new Response(null, { headers: { 'x-middleware-next': '1', ...fejlecek } });

// A sütiben nem a kód van, hanem annak hash-e
async function tokenFor(kod) {
  const adat = new TextEncoder().encode(`recomplex-teszt:${kod}`);
  const hash = await crypto.subtle.digest('SHA-256', adat);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function sutiOlvas(request, nev) {
  const sor = request.headers.get('cookie') || '';
  for (const resz of sor.split(';')) {
    const [k, ...v] = resz.trim().split('=');
    if (k === nev) return v.join('=');
  }
  return null;
}

// Csak saját útvonalra engedünk vissza (open redirect ellen)
function biztonsagosCel(cel) {
  if (!cel || !cel.startsWith('/') || cel.startsWith('//')) return '/';
  return cel;
}

function isProduction(host) {
  if (process.env.VERCEL_ENV === 'production') return true;
  return host === 'recomplex.hu' || host === 'www.recomplex.hu';
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const host = (request.headers.get('host') || url.host).toLowerCase();

  if (isProduction(host)) return tovabb();

  const kod = process.env.ACCESS_CODE || '';
  const vartToken = kod ? await tokenFor(kod) : ALAP_TOKEN;
  const noindex = { 'X-Robots-Tag': 'noindex, nofollow' };

  // Kilépés: süti törlése
  if (url.pathname === KILEPES) {
    return new Response(null, {
      status: 303,
      headers: {
        Location: '/',
        'Set-Cookie': `${SUTI}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
        ...noindex,
      },
    });
  }

  // Belépés: űrlap beküldése
  if (url.pathname === BELEPES && request.method === 'POST') {
    const form = await request.formData().catch(() => null);
    const beirt = String(form?.get('kod') || '').trim();
    const cel = biztonsagosCel(String(form?.get('cel') || '/'));
    if (vartToken && beirt && (await tokenFor(beirt)) === vartToken) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: cel,
          'Set-Cookie': `${SUTI}=${vartToken}; Path=/; Max-Age=${SUTI_ELETTARTAM}; HttpOnly; Secure; SameSite=Lax`,
          ...noindex,
        },
      });
    }
    return belepoOldal(cel, true);
  }

  // Már belépett látogató
  if (vartToken && sutiOlvas(request, SUTI) === vartToken) return tovabb(noindex);

  const cel = url.pathname === BELEPES ? '/' : url.pathname + url.search;
  return belepoOldal(cel, false);
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function belepoOldal(cel, hibas) {
  const html = `<!DOCTYPE html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Teszt környezet · ReComplex</title>
<link rel="icon" href="/favicon.png" type="image/png">
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:20px;
    font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#0f172a;
    background:radial-gradient(700px 420px at 15% 10%,rgba(59,130,246,.16),transparent 60%),
      radial-gradient(600px 380px at 90% 20%,rgba(139,92,246,.14),transparent 60%),
      radial-gradient(600px 400px at 50% 100%,rgba(20,184,166,.12),transparent 60%),#f8fafc}
  .kartya{width:100%;max-width:400px;background:rgba(255,255,255,.8);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
    border:1px solid #fff;border-radius:28px;padding:32px 24px;box-shadow:0 20px 60px -20px rgba(15,23,42,.25);text-align:center}
  img{width:64px;height:64px;object-fit:contain;margin:0 auto 14px;display:block}
  .cimke{display:inline-block;font-size:11px;font-weight:800;letter-spacing:2px;color:#7c3aed;background:#f3efff;
    border-radius:20px;padding:5px 12px;margin-bottom:12px}
  h1{font-size:24px;letter-spacing:-.03em;margin:0 0 6px}
  p{color:#475569;font-size:14px;margin:0 0 22px;line-height:1.5}
  input{width:100%;font:inherit;font-size:22px;letter-spacing:.35em;text-align:center;padding:14px;border-radius:16px;
    border:1px solid ${hibas ? '#f87171' : '#cbd5e1'};background:#fff;outline:none}
  input:focus{border-color:#7c3aed;box-shadow:0 0 0 4px rgba(124,58,237,.15)}
  button{margin-top:14px;width:100%;min-height:50px;border:0;border-radius:30px;font:inherit;font-weight:700;font-size:15px;color:#fff;
    background:linear-gradient(110deg,#7c3aed,#2563eb,#0d9488);cursor:pointer}
  .hiba{color:#dc2626;font-size:13px;margin:10px 0 0}
  small{display:block;margin-top:20px;color:#94a3b8;font-size:12px}
</style>
</head>
<body>
  <main class="kartya">
    <img src="/assets/img/original-emblem.png" alt="ReComplex">
    <span class="cimke">TESZT KÖRNYEZET</span>
    <h1>Belépés</h1>
    <p>Ez a ReComplex weboldal fejlesztői előnézete. A megtekintéshez add meg az access kódot.</p>
    <form method="post" action="${BELEPES}">
      <input type="hidden" name="cel" value="${esc(cel)}">
      <input name="kod" type="password" inputmode="numeric" autocomplete="one-time-code" placeholder="••••••" aria-label="Access kód" required autofocus>
      ${hibas ? '<p class="hiba">Hibás kód, próbáld újra.</p>' : ''}
      <button type="submit">Belépés</button>
    </form>
    <small>ReComplex Kft. · recomplex.hu</small>
  </main>
</body>
</html>`;
  return new Response(html, {
    status: 401,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
