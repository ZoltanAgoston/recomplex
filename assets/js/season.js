/**
 * ReComplex – szezonális és ünnepi design réteg.
 *
 * Két réteg kerül a fő design fölé:
 *  1. Évszak (tél, tavasz, nyár, ősz) – mindig aktív, a dátum alapján.
 *  2. Esemény (húsvét, karácsony, újév stb.) – csak az adott időszakban,
 *     és az évszak rétegét egészíti ki (az animációt az esemény adja).
 *
 * Az események 1 héttel az ünnep előtt indulnak (ELOFUTAS_NAP).
 * A <html> elem data-season és data-event attribútumot kap, a stílusok ezekre épülnek.
 * Teszt oldalon (window.RCX_SEASON.switcher) lebegő váltógomb is megjelenik.
 */
(function () {
  'use strict';

  var ELOFUTAS_NAP = 7;
  var TAROLO = 'rcx-season-override';

  /* ---------------------------------------------------------- dátumok -- */
  function nap(ev, ho, n) { return new Date(ev, ho - 1, n); }
  function plusz(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function csakDatum(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

  // Húsvétvasárnap (Gauss / Meeus–Jones–Butcher algoritmus, Gergely-naptár)
  function husvet(ev) {
    var a = ev % 19, b = Math.floor(ev / 100), c = ev % 100, d = Math.floor(b / 4), e = b % 4;
    var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var ho = Math.floor((h + l - 7 * m + 114) / 31), n = ((h + l - 7 * m + 114) % 31) + 1;
    return nap(ev, ho, n);
  }

  // Anyák napja Magyarországon: május első vasárnapja
  function anyakNapja(ev) {
    var d = nap(ev, 5, 1);
    while (d.getDay() !== 0) d = plusz(d, 1);
    return d;
  }

  /* ------------------------------------------------------- évszakok -- */
  var EVSZAKOK = {
    winter: { nev: 'Tél', honapok: 'december – február', anim: 'snow' },
    spring: { nev: 'Tavasz', honapok: 'március – május', anim: 'petals' },
    summer: { nev: 'Nyár', honapok: 'június – augusztus', anim: 'sun' },
    autumn: { nev: 'Ősz', honapok: 'szeptember – november', anim: 'leaves' },
  };
  function evszak(d) {
    var h = d.getMonth() + 1;
    if (h === 12 || h <= 2) return 'winter';
    if (h <= 5) return 'spring';
    if (h <= 8) return 'summer';
    return 'autumn';
  }

  /* -------------------------------------------------------- események -- */
  // Mindegyik: ünnep napja(i) + 1 hét előfutás. Ütközésnél a lista elöl álló eleme nyer.
  function esemenyek(ev) {
    var hv = husvet(ev);
    var lista = [
      { id: 'newyear', nev: 'Szilveszter és újév', tol: nap(ev - 1, 12, 27), ig: nap(ev, 1, 2), anim: 'confetti', udv: 'Boldog új évet!' },
      { id: 'valentine', nev: 'Valentin-nap', unnep: nap(ev, 2, 14), anim: 'hearts', udv: 'Boldog Valentin-napot!' },
      { id: 'march15', nev: 'Március 15. – nemzeti ünnep', unnep: nap(ev, 3, 15), anim: 'tricolor', udv: 'Március 15.' },
      { id: 'easter', nev: 'Húsvét', tol: plusz(hv, -2 - ELOFUTAS_NAP), ig: plusz(hv, 1), anim: 'eggs', udv: 'Kellemes húsvéti ünnepeket!' },
      { id: 'mothersday', nev: 'Anyák napja', unnep: anyakNapja(ev), anim: 'petals', udv: 'Boldog anyák napját!' },
      { id: 'pentecost', nev: 'Pünkösd', tol: plusz(hv, 49 - ELOFUTAS_NAP), ig: plusz(hv, 50), anim: 'petals', udv: 'Áldott pünkösdöt!' },
      { id: 'aug20', nev: 'Augusztus 20. – államalapítás ünnepe', unnep: nap(ev, 8, 20), anim: 'tricolor', udv: 'Augusztus 20.' },
      { id: 'oct23', nev: 'Október 23. – nemzeti ünnep', unnep: nap(ev, 10, 23), anim: 'tricolor', udv: 'Október 23.' },
      { id: 'halloween', nev: 'Halloween', unnep: nap(ev, 10, 31), anim: 'halloween', udv: 'Halloween' },
      { id: 'mikulas', nev: 'Mikulás', unnep: nap(ev, 12, 6), anim: 'snow', udv: 'Boldog Mikulást!' },
      { id: 'christmas', nev: 'Karácsony', tol: nap(ev, 12, 24 - ELOFUTAS_NAP), ig: nap(ev, 12, 26), anim: 'snow', udv: 'Kellemes karácsonyi ünnepeket!' },
      { id: 'newyear', nev: 'Szilveszter és újév', tol: nap(ev, 12, 27), ig: nap(ev + 1, 1, 2), anim: 'confetti', udv: 'Boldog új évet!' },
    ];
    lista.forEach(function (e) {
      if (e.unnep) { e.tol = plusz(e.unnep, -ELOFUTAS_NAP); e.ig = e.unnep; }
    });
    return lista;
  }
  function aktivEsemeny(d) {
    var ma = csakDatum(d);
    var lista = esemenyek(ma.getFullYear());
    for (var i = 0; i < lista.length; i++) {
      if (ma >= lista[i].tol && ma <= lista[i].ig) return lista[i];
    }
    return null;
  }
  function esemenyById(id, ev) {
    var lista = esemenyek(ev);
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return null;
  }

  /* ---------------------------------------------------------- stílus -- */
  var CSS = [
    'html[data-season]{--rcx-s1:#60a5fa;--rcx-s2:#a78bfa}',
    'html[data-season=winter]{--rcx-s1:#93c5fd;--rcx-s2:#c7d2fe}',
    'html[data-season=spring]{--rcx-s1:#86efac;--rcx-s2:#f9a8d4}',
    'html[data-season=summer]{--rcx-s1:#fde047;--rcx-s2:#fb923c}',
    'html[data-season=autumn]{--rcx-s1:#f59e0b;--rcx-s2:#b45309}',
    'html[data-event=christmas],html[data-event=mikulas]{--rcx-s1:#dc2626;--rcx-s2:#16a34a}',
    'html[data-event=newyear]{--rcx-s1:#facc15;--rcx-s2:#a855f7}',
    'html[data-event=easter]{--rcx-s1:#fcd34d;--rcx-s2:#a7f3d0}',
    'html[data-event=valentine],html[data-event=mothersday]{--rcx-s1:#f43f5e;--rcx-s2:#f9a8d4}',
    'html[data-event=pentecost]{--rcx-s1:#fde68a;--rcx-s2:#fca5a5}',
    'html[data-event=march15],html[data-event=aug20],html[data-event=oct23]{--rcx-s1:#ce2939;--rcx-s2:#477050}',
    'html[data-event=halloween]{--rcx-s1:#f97316;--rcx-s2:#7c3aed}',
    // vékony szezonális sáv a lap tetején
    '.rcx-sav{position:fixed;top:0;left:0;right:0;height:4px;z-index:60;pointer-events:none;background:linear-gradient(90deg,var(--rcx-s1),var(--rcx-s2),var(--rcx-s1))}',
    'html[data-event=march15] .rcx-sav,html[data-event=aug20] .rcx-sav,html[data-event=oct23] .rcx-sav{background:linear-gradient(90deg,#ce2939 0 33%,#fff 33% 66%,#477050 66%)}',
    // finom színfátyol a háttérben
    '.rcx-fatyol{position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(900px 500px at 100% 0,color-mix(in srgb,var(--rcx-s1) 14%,transparent),transparent 60%),radial-gradient(700px 420px at 0 100%,color-mix(in srgb,var(--rcx-s2) 12%,transparent),transparent 60%)}',
    '.rcx-anim{position:fixed;inset:0;z-index:55;pointer-events:none}',
    // ünnepi üdvözlő címke
    '.rcx-udv{position:fixed;left:16px;bottom:16px;z-index:999;font:700 12px/1 Inter,system-ui,sans-serif;color:#0f172a;background:rgba(255,255,255,.9);backdrop-filter:blur(10px);border:1px solid rgba(15,23,42,.08);border-radius:30px;padding:9px 14px;box-shadow:0 8px 24px -10px rgba(15,23,42,.3);display:flex;align-items:center;gap:8px}',
    '.rcx-udv i{width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,var(--rcx-s1),var(--rcx-s2))}',
    '.rcx-udv button{border:0;background:none;color:#64748b;font-size:14px;cursor:pointer;padding:0 0 0 4px}',
    // váltógomb (csak teszt)
    '.rcx-valto{position:fixed;right:16px;bottom:16px;z-index:1000;font-family:Inter,system-ui,sans-serif}',
    '.rcx-valto>button{width:52px;height:52px;border-radius:50%;border:0;cursor:pointer;color:#fff;font-size:22px;background:linear-gradient(135deg,var(--rcx-s1),var(--rcx-s2));box-shadow:0 12px 30px -10px rgba(15,23,42,.5)}',
    '.rcx-panel{position:absolute;right:0;bottom:62px;width:min(320px,calc(100vw - 32px));max-height:70vh;overflow:auto;background:#fff;border:1px solid #e2e8f0;border-radius:18px;box-shadow:0 20px 50px -15px rgba(15,23,42,.35);padding:14px;font-size:13px;color:#0f172a}',
    '.rcx-panel[hidden]{display:none}',
    '.rcx-panel h4{margin:10px 0 6px;font-size:11px;letter-spacing:1.5px;color:#64748b;text-transform:uppercase}',
    '.rcx-panel h4:first-child{margin-top:0}',
    '.rcx-gombok{display:flex;flex-wrap:wrap;gap:6px}',
    '.rcx-gombok button{border:1px solid #e2e8f0;background:#f8fafc;border-radius:20px;padding:6px 10px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;color:#334155}',
    '.rcx-gombok button[aria-pressed=true]{background:#0f172a;color:#fff;border-color:#0f172a}',
    '.rcx-info{margin-top:10px;padding-top:10px;border-top:1px solid #f1f5f9;color:#64748b;font-size:11px;line-height:1.5}',
    '.rcx-naptar{width:100%;border-collapse:collapse;font-size:11px;margin-top:4px}',
    '.rcx-naptar td{padding:3px 0;border-bottom:1px solid #f1f5f9}.rcx-naptar td:last-child{text-align:right;color:#64748b;white-space:nowrap}',
    '@media(prefers-reduced-motion:reduce){.rcx-anim{display:none}}',
  ].join('');

  /* ------------------------------------------------------- animációk -- */
  var SZIN = {
    snow: ['#bcd4f0', '#a9c6ea', '#d3e3f7'],
    petals: ['#fbcfe8', '#f9a8d4', '#fde68a', '#bbf7d0'],
    sun: ['#fde047', '#fdba74', '#fef3c7'],
    leaves: ['#f59e0b', '#ea580c', '#b45309', '#dc2626', '#ca8a04'],
    confetti: ['#facc15', '#a855f7', '#22d3ee', '#f43f5e', '#34d399'],
    hearts: ['#f43f5e', '#fb7185', '#f9a8d4'],
    tricolor: ['#ce2939', '#ffffff', '#477050'],
    eggs: ['#fcd34d', '#a7f3d0', '#c4b5fd', '#fbcfe8', '#93c5fd'],
    halloween: ['#f97316', '#7c3aed', '#1f2937'],
  };

  var vaszon, ctx, reszecskek = [], tipus = null, futo = null, W = 0, H = 0, dpr = 1;

  function veletlen(a, b) { return a + Math.random() * (b - a); }

  function ujReszecske(kezdet) {
    var szinek = SZIN[tipus] || SZIN.snow;
    var felfele = tipus === 'sun';
    return {
      x: veletlen(0, W),
      y: kezdet ? veletlen(0, H) : (felfele ? H + 20 : -20),
      r: tipus === 'snow' ? veletlen(1.5, 4) : tipus === 'sun' ? veletlen(2, 5) : veletlen(5, 10),
      vx: veletlen(-0.4, 0.4),
      vy: felfele ? -veletlen(0.2, 0.6) : (tipus === 'snow' ? veletlen(0.4, 1.2) : veletlen(0.6, 1.4)),
      szog: veletlen(0, Math.PI * 2),
      forg: veletlen(-0.03, 0.03),
      leng: veletlen(0, Math.PI * 2),
      szin: szinek[Math.floor(Math.random() * szinek.length)],
      alfa: tipus === 'sun' ? veletlen(0.25, 0.6) : veletlen(0.6, 0.95),
    };
  }

  function szivRajz(r) {
    ctx.beginPath();
    ctx.moveTo(0, r * 0.35);
    ctx.bezierCurveTo(-r, -r * 0.4, -r * 0.4, -r * 1.1, 0, -r * 0.45);
    ctx.bezierCurveTo(r * 0.4, -r * 1.1, r, -r * 0.4, 0, r * 0.35);
    ctx.fill();
  }

  function rajzol(p) {
    ctx.save();
    ctx.globalAlpha = p.alfa;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.szog);
    ctx.fillStyle = p.szin;
    switch (tipus) {
      case 'snow':
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill(); break;
      case 'sun':
        ctx.shadowColor = p.szin; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill(); break;
      case 'petals':
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill(); break;
      case 'leaves':
        ctx.beginPath(); ctx.moveTo(-p.r, 0);
        ctx.quadraticCurveTo(0, -p.r * 0.8, p.r, 0); ctx.quadraticCurveTo(0, p.r * 0.8, -p.r, 0); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-p.r, 0); ctx.lineTo(p.r, 0); ctx.stroke(); break;
      case 'hearts':
        szivRajz(p.r); break;
      case 'eggs':
        ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.7, p.r, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-p.r * 0.7, -p.r * 0.12, p.r * 1.4, p.r * 0.24); break;
      case 'halloween':
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.45, 0, 0, Math.PI * 2); ctx.fill(); break;
      default: // confetti, tricolor
        ctx.fillRect(-p.r * 0.5, -p.r * 0.25, p.r, p.r * 0.5);
        if (tipus === 'tricolor' && p.szin === '#ffffff') { ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.strokeRect(-p.r * 0.5, -p.r * 0.25, p.r, p.r * 0.5); }
    }
    ctx.restore();
  }

  function lepes() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < reszecskek.length; i++) {
      var p = reszecskek[i];
      p.leng += 0.02;
      p.x += p.vx + Math.sin(p.leng) * (tipus === 'snow' ? 0.3 : 0.8);
      p.y += p.vy;
      p.szog += p.forg;
      if (p.y > H + 30 || p.y < -40 || p.x < -40 || p.x > W + 40) reszecskek[i] = ujReszecske(false);
      rajzol(reszecskek[i]);
    }
    futo = requestAnimationFrame(lepes);
  }

  function meretez() {
    if (!vaszon) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    vaszon.width = W * dpr; vaszon.height = H * dpr;
    vaszon.style.width = W + 'px'; vaszon.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function animacio(uj) {
    if (futo) cancelAnimationFrame(futo);
    futo = null;
    tipus = uj;
    if (!uj || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (vaszon) vaszon.style.display = 'none';
      return;
    }
    if (!vaszon) {
      vaszon = document.createElement('canvas');
      vaszon.className = 'rcx-anim';
      vaszon.setAttribute('aria-hidden', 'true');
      document.body.appendChild(vaszon);
      ctx = vaszon.getContext('2d');
      window.addEventListener('resize', meretez);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden && futo) { cancelAnimationFrame(futo); futo = null; }
        else if (!document.hidden && tipus && !futo && allapot.anim) futo = requestAnimationFrame(lepes);
      });
    }
    vaszon.style.display = '';
    meretez();
    // mobilon kevesebb részecske
    var db = Math.round((W < 700 ? 28 : 55) * (uj === 'sun' ? 0.6 : 1));
    reszecskek = [];
    for (var i = 0; i < db; i++) reszecskek.push(ujReszecske(true));
    futo = requestAnimationFrame(lepes);
  }

  /* ------------------------------------------------------------ állapot -- */
  var allapot = { season: 'auto', event: 'auto', anim: true };
  try { var mentett = JSON.parse(localStorage.getItem(TAROLO) || 'null'); if (mentett) allapot = Object.assign(allapot, mentett); } catch (e) {}
  var KAPCSOLO = !!(window.RCX_SEASON && window.RCX_SEASON.switcher);
  if (!KAPCSOLO) allapot = { season: 'auto', event: 'auto', anim: true }; // élesen nincs felülírás

  function alkalmaz() {
    var most = new Date();
    var s = allapot.season === 'auto' ? evszak(most) : allapot.season;
    var e = allapot.event === 'auto' ? aktivEsemeny(most) : (allapot.event === 'none' ? null : esemenyById(allapot.event, most.getFullYear()));
    var html = document.documentElement;
    html.setAttribute('data-season', s);
    if (e) html.setAttribute('data-event', e.id); else html.removeAttribute('data-event');
    animacio(allapot.anim ? (e ? e.anim : EVSZAKOK[s].anim) : null);
    var udv = document.querySelector('.rcx-udv');
    if (e && sessionStorage.getItem('rcx-udv-zarva') !== e.id) {
      if (!udv) {
        udv = document.createElement('div'); udv.className = 'rcx-udv'; udv.setAttribute('role', 'status');
        document.body.appendChild(udv);
      }
      udv.innerHTML = '<i></i><span></span><button type="button" aria-label="Bezárás">×</button>';
      udv.querySelector('span').textContent = e.udv;
      udv.querySelector('button').onclick = function () { sessionStorage.setItem('rcx-udv-zarva', e.id); udv.remove(); };
    } else if (udv) udv.remove();
    if (KAPCSOLO) panelFrissit(s, e);
  }

  /* -------------------------------------------------- váltógomb (teszt) -- */
  var panel;
  function fmt(d) { return (d.getMonth() + 1) + '. ' + d.getDate() + '.'; }
  function gombsor(cim, kulcs, opciok) {
    return '<h4>' + cim + '</h4><div class="rcx-gombok">' + opciok.map(function (o) {
      return '<button type="button" data-k="' + kulcs + '" data-v="' + o[0] + '" aria-pressed="' + (String(allapot[kulcs]) === String(o[0])) + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }
  function panelFrissit(s, e) {
    if (!panel) return;
    var ev = new Date().getFullYear();
    // Egy sor eseményenként (az újév a lista elején és végén is szerepel – a idei decemberi marad)
    var egyedi = {}; esemenyek(ev).forEach(function (x) { if (!egyedi[x.id] || x.tol.getFullYear() === ev) egyedi[x.id] = x; });
    var esOpc = [['auto', 'Automatikus'], ['none', 'Nincs']].concat(Object.keys(egyedi).map(function (k) { return [k, egyedi[k].nev.split(' – ')[0]]; }));
    panel.innerHTML =
      gombsor('Évszak', 'season', [['auto', 'Automatikus'], ['winter', 'Tél'], ['spring', 'Tavasz'], ['summer', 'Nyár'], ['autumn', 'Ősz']]) +
      gombsor('Esemény', 'event', esOpc) +
      gombsor('Animáció', 'anim', [[true, 'Be'], [false, 'Ki']]) +
      '<div class="rcx-info">Most: <b>' + EVSZAKOK[s].nev + '</b>' + (e ? ' + <b>' + e.nev + '</b>' : '') +
      '<table class="rcx-naptar">' + Object.keys(egyedi).map(function (k) { var x = egyedi[k]; return '<tr><td>' + x.nev + '</td><td>' + fmt(x.tol) + ' – ' + fmt(x.ig) + '</td></tr>'; }).join('') +
      '</table>Az események 1 héttel az ünnep előtt indulnak. A váltó csak a teszt oldalon látszik.</div>';
    panel.querySelectorAll('button[data-k]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
        allapot[k] = k === 'anim' ? v === 'true' : v;
        try { localStorage.setItem(TAROLO, JSON.stringify(allapot)); } catch (er) {}
        sessionStorage.removeItem('rcx-udv-zarva');
        alkalmaz();
      };
    });
  }
  function valtoGomb() {
    var dob = document.createElement('div');
    dob.className = 'rcx-valto';
    dob.innerHTML = '<div class="rcx-panel" hidden></div><button type="button" aria-label="Szezonális design váltó" title="Szezonális design váltó">✦</button>';
    document.body.appendChild(dob);
    panel = dob.querySelector('.rcx-panel');
    dob.querySelector('button:last-child').onclick = function () { panel.hidden = !panel.hidden; };
  }

  /* ------------------------------------------------------------ indítás -- */
  function indit() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var fatyol = document.createElement('div'); fatyol.className = 'rcx-fatyol'; document.body.prepend(fatyol);
    var sav = document.createElement('div'); sav.className = 'rcx-sav'; document.body.appendChild(sav);
    if (KAPCSOLO) valtoGomb();
    alkalmaz();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', indit); else indit();

  // Teszteléshez: window.RCX_SEASON_CALENDAR(2027) – az adott év eseményei
  window.RCX_SEASON_CALENDAR = function (ev) { return esemenyek(ev).map(function (e) { return { id: e.id, nev: e.nev, tol: e.tol.toDateString(), ig: e.ig.toDateString() }; }); };
})();
