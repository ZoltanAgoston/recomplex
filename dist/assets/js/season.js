/**
 * ReComplex – szezonális és ünnepi design réteg.
 *
 * Két réteg kerül a fő design fölé:
 *  1. Évszak (tél, tavasz, nyár, ősz) – mindig aktív, a dátum alapján.
 *  2. Esemény (húsvét, karácsony, újév stb.) – csak az adott időszakban,
 *     és az évszak rétegét egészíti ki (az animációt az esemény adja).
 *
 * Az események 1 héttel az ünnep előtt indulnak (ELOFUTAS_NAP).
 * Minden téma: színpaletta, generált fotórealisztikus háttérkép (assets/img/season),
 * valószerű háttér- és előtér-animáció (canvas), később kivágott díszképek a dobozokon.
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

  /* ===================================================== TÉMÁK (v3) ===== */
  // v1.9: realisztikus réteg. Minden téma egy generált, fotórealisztikus háttérképet kap
  // (assets/img/season/bg-*.webp), amely a tartalom két oldalán teljes színében látszik,
  // középen pedig áttetsző fehér fátyol tartja olvashatóan a szöveget.
  // Az animáció valószerű részecskékből áll (puha hópelyhek, bokeh fények, szirmok,
  // falevelek, arany csillámpor), rajzfilmes alakzatok nélkül.

  // A kép útvonala a season.js helyéből számolva (aloldalakon is működik)
  var ALAP = (function () {
    var s = document.currentScript && document.currentScript.src;
    if (!s) { var l = document.querySelectorAll('script[src*="assets/js/season.js"]'); s = l.length ? l[l.length - 1].src : ''; }
    return s ? s.replace(/assets\/js\/season\.js.*$/, '') : '/';
  })();
  function kepUrl(nev, mobil) { return ALAP + 'assets/img/season/bg-' + nev + (mobil ? '-m' : '') + '.webp'; }

  // Részecske-definíció: f = fajta, n = darabszám, r = [min, max] méret, v = [min, max] sebesség
  // (negatív = felfelé száll), sz = színek
  var HO_HAT = { f: 'snow', n: 80, r: [1.2, 3.4], v: [0.25, 0.75] };
  var HO_ELO = { f: 'snow', n: 16, r: [4, 8], v: [0.9, 1.7] };
  var TEMA = {
    winter: { a: '#3b6fb6', b: '#8fb8ea', c: '#eef4fb', nev: 'Tél', kep: 'winter',
      bg: [HO_HAT, { f: 'bokeh', n: 8, r: [24, 60], v: [0.04, 0.12], sz: ['#ffffff', '#cfe0f7'] }], fg: [HO_ELO] },
    spring: { a: '#4f9a5b', b: '#f2a7c3', c: '#f6fbf3', nev: 'Tavasz', kep: 'spring',
      bg: [{ f: 'petal', n: 26, r: [5, 10], v: [0.35, 0.9], sz: ['#fbd3e1', '#f7b8cf', '#ffffff', '#fce4ec'] }, { f: 'bokeh', n: 10, r: [18, 46], v: [-0.05, -0.15], sz: ['#fff7d6', '#ffffff'] }],
      fg: [{ f: 'petal', n: 5, r: [10, 15], v: [0.8, 1.3], sz: ['#f7b8cf', '#fbd3e1'] }] },
    summer: { a: '#0e8fa8', b: '#f5b942', c: '#f3fbfd', nev: 'Nyár', kep: 'summer',
      bg: [{ f: 'rays', n: 1, r: [0, 0], v: [0, 0] }, { f: 'bokeh', n: 22, r: [6, 26], v: [-0.12, -0.4], sz: ['#ffe9a8', '#fff6d5', '#ffffff'] }], fg: [] },
    autumn: { a: '#c2571a', b: '#e9a23b', c: '#fdf7f0', nev: 'Ősz', kep: 'autumn',
      bg: [{ f: 'leaf', n: 18, r: [9, 17], v: [0.45, 1.1], sz: ['#c0392b', '#d35400', '#e67e22', '#b8860b', '#a0522d'] }],
      fg: [{ f: 'leaf', n: 4, r: [18, 26], v: [1, 1.6], sz: ['#c0392b', '#d35400', '#e08a1e'] }] },
    christmas: { a: '#b3202a', b: '#c9a24a', c: '#fbf8f3', nev: 'Karácsony', kep: 'christmas',
      bg: [HO_HAT, { f: 'bokeh', n: 14, r: [10, 34], v: [0.03, 0.1], sz: ['#ffd98a', '#ffe9b8', '#ffffff'] }], fg: [HO_ELO] },
    mikulas: { a: '#c62828', b: '#e2b04a', c: '#fbf8f3', nev: 'Mikulás', kep: 'christmas',
      bg: [HO_HAT, { f: 'bokeh', n: 10, r: [10, 30], v: [0.03, 0.1], sz: ['#ffd98a', '#ffffff'] }], fg: [HO_ELO] },
    newyear: { a: '#a9821f', b: '#e3c26b', c: '#fcfaf4', nev: 'Szilveszter és újév', kep: 'newyear',
      bg: [{ f: 'glitter', n: 60, r: [1.5, 3.5], v: [0.3, 0.8] }, { f: 'bokeh', n: 16, r: [10, 36], v: [-0.05, -0.15], sz: ['#ffe08a', '#fff1c4'] }], fg: [{ f: 'glitter', n: 14, r: [3, 5], v: [0.8, 1.4] }] },
    valentine: { a: '#be123c', b: '#f48fb1', c: '#fff6f8', nev: 'Valentin-nap', kep: 'valentine',
      bg: [{ f: 'petal', n: 20, r: [7, 13], v: [0.35, 0.85], sz: ['#c2185b', '#d81b60', '#e57399', '#b71c1c'] }, { f: 'bokeh', n: 8, r: [18, 40], v: [-0.05, -0.12], sz: ['#ffd1dc', '#ffffff'] }], fg: [] },
    easter: { a: '#5f9c3c', b: '#e7b93e', c: '#f8fbf2', nev: 'Húsvét', kep: 'easter',
      bg: [{ f: 'petal', n: 22, r: [5, 10], v: [0.3, 0.8], sz: ['#ffffff', '#fdf3d0', '#fbd3e1'] }, { f: 'bokeh', n: 12, r: [14, 40], v: [-0.05, -0.15], sz: ['#fff6cc', '#ffffff'] }], fg: [] },
    march15: { a: '#b22234', b: '#3f7a4b', c: '#fafbfa', nev: 'Nemzeti ünnep', kep: 'national',
      bg: [{ f: 'bokeh', n: 14, r: [14, 42], v: [-0.04, -0.12], sz: ['#ffffff', '#f5d0d4', '#d3e8d6'] }], fg: [] },
    halloween: { a: '#c2410c', b: '#7c3aed', c: '#fbf6f1', nev: 'Halloween', kep: 'halloween',
      bg: [{ f: 'leaf', n: 14, r: [9, 16], v: [0.4, 1], sz: ['#b45309', '#c2410c', '#92400e', '#78350f'] }, { f: 'bokeh', n: 10, r: [12, 34], v: [-0.04, -0.12], sz: ['#ffb067', '#ffd29a'] }], fg: [] },
  };
  TEMA.mothersday = Object.assign({}, TEMA.spring, { a: '#c2185b', b: '#f48fb1', nev: 'Anyák napja' });
  TEMA.pentecost = Object.assign({}, TEMA.spring, { a: '#c0392b', b: '#f4c542', nev: 'Pünkösd' });
  TEMA.aug20 = TEMA.march15; TEMA.oct23 = TEMA.march15;

  /* ---------------------------------------- díszek a dobozokon (képek) -- */
  // Valószerű, kivágott (átlátszó hátterű) képekkel bővíthető: { hely, kep }.
  // A rajzfilmes SVG díszek v1.9-ben megszűntek.
  var DEKO = {};
  var CEL = '.card-hover.rounded-3xl, .soft-shadow.rounded-2xl.p-6, .soft-shadow.rounded-3xl, .dep-card';
  function dekoral(kulcs) {
    document.querySelectorAll('.rcx-deko').forEach(function (d) { d.remove(); });
    document.querySelectorAll('.rcx-deko-host').forEach(function (d) { d.classList.remove('rcx-deko-host'); });
    var t = TEMA[kulcs]; if (!t || !t.deko) return;
    document.querySelectorAll(CEL).forEach(function (el, i) {
      t.deko.forEach(function (nev) {
        var d = DEKO[nev]; if (!d || (i % 2 === 1 && d.minden2)) return;
        el.classList.add('rcx-deko-host');
        var s = document.createElement('img');
        s.className = 'rcx-deko rcx-' + d.hely; s.alt = ''; s.setAttribute('aria-hidden', 'true');
        s.loading = 'lazy'; s.src = ALAP + 'assets/img/season/' + d.kep;
        el.appendChild(s);
      });
    });
  }

  /* ----------------------------------------------------------- stílus -- */
  var CSS = [
    'html[data-season]{--rcx-a:#3b6fb6;--rcx-b:#8fb8ea;--rcx-c:#f8fafc}',
    // fotó háttér: lassú „Ken Burns” közelítés
    '.rcx-kep{position:fixed;inset:0;z-index:-3;pointer-events:none;background:var(--rcx-c) center/cover no-repeat;transform-origin:50% 40%;animation:rcxKozelit 60s ease-in-out infinite alternate;transition:opacity .8s}',
    '@keyframes rcxKozelit{from{transform:scale(1)}to{transform:scale(1.08)}}',
    // olvashatóság: a két szélen látszik a kép, középen áttetsző fehér fátyol
    '.rcx-fatyol{position:fixed;inset:0;z-index:-2;pointer-events:none;background:linear-gradient(90deg,transparent 0,color-mix(in srgb,var(--rcx-c) 22%,transparent) 7%,color-mix(in srgb,var(--rcx-c) 74%,transparent) 24%,color-mix(in srgb,var(--rcx-c) 80%,transparent) 50%,color-mix(in srgb,var(--rcx-c) 74%,transparent) 76%,color-mix(in srgb,var(--rcx-c) 22%,transparent) 93%,transparent 100%)}',
    '@media(max-width:900px){.rcx-fatyol{background:linear-gradient(180deg,color-mix(in srgb,var(--rcx-c) 30%,transparent),color-mix(in srgb,var(--rcx-c) 78%,transparent) 35%,color-mix(in srgb,var(--rcx-c) 84%,transparent))}}',
    'html[data-season] body{background-color:transparent!important}',
    '.rcx-sav{position:fixed;top:0;left:0;right:0;height:3px;z-index:60;pointer-events:none;background:linear-gradient(90deg,var(--rcx-a),var(--rcx-b),var(--rcx-a))}',
    'html[data-theme=march15] .rcx-sav,html[data-theme=aug20] .rcx-sav,html[data-theme=oct23] .rcx-sav{height:5px;background:linear-gradient(#ce2939 0 33%,#fff 33% 66%,#477050 66%)}',
    'html[data-season] header.sticky{box-shadow:0 2px 0 color-mix(in srgb,var(--rcx-a) 30%,transparent)}',
    'html[data-season] .gradient-text{background:linear-gradient(120deg,var(--rcx-a),var(--rcx-b) 60%,var(--rcx-a))!important;-webkit-background-clip:text!important;background-clip:text!important}',
    'html[data-season] .hero-mesh{background:radial-gradient(900px 500px at 15% 10%,color-mix(in srgb,var(--rcx-a) 12%,transparent),transparent 55%),radial-gradient(700px 400px at 85% 20%,color-mix(in srgb,var(--rcx-b) 14%,transparent),transparent 55%)}',
    'html[data-season] .card-hover:hover{border-color:color-mix(in srgb,var(--rcx-a) 45%,transparent)!important}',
    'html[data-season] ::selection{background:color-mix(in srgb,var(--rcx-a) 30%,transparent)}',
    'html[data-season] footer{border-top:3px solid color-mix(in srgb,var(--rcx-a) 60%,transparent)}',
    // díszek (képek)
    '.rcx-deko-host{position:relative}',
    '.rcx-deko{position:absolute;pointer-events:none;z-index:3;filter:drop-shadow(0 6px 8px rgba(15,23,42,.25))}',
    '.rcx-balfent{top:-30px;left:-22px;width:92px;transform:rotate(-14deg)}',
    '.rcx-jobbfent{top:-22px;right:-14px;width:78px}',
    '.rcx-anim{position:fixed;inset:0;pointer-events:none}',
    '.rcx-anim.hat{z-index:-1}.rcx-anim.elo{z-index:55}',
    // ünnepi üdvözlő címke
    '.rcx-udv{position:fixed;left:16px;bottom:16px;z-index:999;font:700 12px/1 Inter,system-ui,sans-serif;color:#0f172a;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border:1px solid color-mix(in srgb,var(--rcx-a) 30%,transparent);border-radius:30px;padding:6px 12px 6px 6px;box-shadow:0 10px 28px -10px rgba(15,23,42,.35);display:flex;align-items:center;gap:8px}',
    '.rcx-udv .ik{width:30px;height:30px;border-radius:50%;background:center/cover no-repeat;box-shadow:inset 0 0 0 2px #fff}',
    '.rcx-udv button{border:0;background:none;color:#64748b;font-size:15px;cursor:pointer;padding:0 0 0 4px}',
    // váltógomb (csak teszt)
    '.rcx-valto{position:fixed;right:16px;bottom:16px;z-index:1000;font-family:Inter,system-ui,sans-serif}',
    '.rcx-valto>button{width:54px;height:54px;border-radius:50%;border:2px solid #fff;cursor:pointer;color:#fff;font-size:22px;background:linear-gradient(135deg,var(--rcx-a),var(--rcx-b));box-shadow:0 12px 30px -10px rgba(15,23,42,.55)}',
    '.rcx-panel{position:absolute;right:0;bottom:64px;width:min(330px,calc(100vw - 32px));max-height:72vh;overflow:auto;background:#fff;border:1px solid #e2e8f0;border-radius:18px;box-shadow:0 20px 50px -15px rgba(15,23,42,.35);padding:14px;font-size:13px;color:#0f172a}',
    '.rcx-panel[hidden]{display:none}',
    '.rcx-panel h4{margin:10px 0 6px;font-size:11px;letter-spacing:1.5px;color:#64748b;text-transform:uppercase}',
    '.rcx-panel h4:first-child{margin-top:0}',
    '.rcx-gombok{display:flex;flex-wrap:wrap;gap:6px}',
    '.rcx-gombok button{border:1px solid #e2e8f0;background:#f8fafc;border-radius:20px;padding:6px 10px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;color:#334155}',
    '.rcx-gombok button[aria-pressed=true]{background:#0f172a;color:#fff;border-color:#0f172a}',
    '.rcx-info{margin-top:10px;padding-top:10px;border-top:1px solid #f1f5f9;color:#64748b;font-size:11px;line-height:1.5}',
    '.rcx-naptar{width:100%;border-collapse:collapse;font-size:11px;margin-top:4px}',
    '.rcx-naptar td{padding:3px 0;border-bottom:1px solid #f1f5f9}.rcx-naptar td:last-child{text-align:right;color:#64748b;white-space:nowrap}',
    '@media(prefers-reduced-motion:reduce){.rcx-anim{display:none}.rcx-kep{animation:none}}',
    '@media(max-width:700px){.rcx-balfent{width:56px;top:-18px;left:-12px}.rcx-jobbfent{width:48px;top:-12px;right:-6px}}',
  ].join('');

  /* -------------------------------------------------- animációs motor -- */
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function valaszt(t) { return t[Math.floor(Math.random() * t.length)]; }
  function hexRgba(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }

  function Reteg(osztaly) {
    this.c = document.createElement('canvas');
    this.c.className = 'rcx-anim ' + osztaly;
    this.c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(this.c);
    this.x = this.c.getContext('2d');
    this.p = []; this.def = [];
  }
  Reteg.prototype.meret = function (W, H, dpr) {
    this.c.width = W * dpr; this.c.height = H * dpr;
    this.c.style.width = W + 'px'; this.c.style.height = H + 'px';
    this.x.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  Reteg.prototype.feltolt = function (def, W, H, mobil) {
    var self = this; this.def = def || []; this.p = [];
    this.def.forEach(function (d) {
      var db = Math.max(1, Math.round(d.n * (mobil ? 0.5 : 1)));
      for (var i = 0; i < db; i++) self.p.push(uj(d, W, H, true));
    });
  };
  function uj(d, W, H, kezdet) {
    var fel = d.v[0] < 0, meret = rnd(d.r[0], d.r[1]);
    var melyseg = (meret - d.r[0]) / Math.max(0.001, d.r[1] - d.r[0]); // nagyobb = közelebbi = gyorsabb
    return {
      d: d, f: d.f, r: meret, mely: melyseg, x: rnd(0, W),
      y: kezdet ? rnd(0, H) : (fel ? H + 40 : -40),
      vy: d.v[0] + (d.v[1] - d.v[0]) * melyseg,
      vx: rnd(-0.2, 0.2), fazis: rnd(0, 6.28), fs: rnd(0.006, 0.022),
      rot: rnd(0, 6.28), vr: rnd(-0.015, 0.015), flip: rnd(0, 6.28), vf: rnd(0.015, 0.05),
      szin: d.sz ? valaszt(d.sz) : null,
      alfa: d.f === 'bokeh' ? rnd(0.12, 0.32) : d.f === 'snow' ? rnd(0.55, 0.95) : rnd(0.7, 0.95),
      t: rnd(0, 6.28),
    };
  }
  // Valószerű falevél: lándzsás forma, középér és oldalerek, színátmenet
  function level(x, r, sz) {
    var g = x.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, sz); g.addColorStop(1, hexRgba(sz, 0.75));
    x.fillStyle = g; x.beginPath();
    x.moveTo(0, -r); x.bezierCurveTo(r * 0.75, -r * 0.55, r * 0.6, r * 0.45, 0, r);
    x.bezierCurveTo(-r * 0.6, r * 0.45, -r * 0.75, -r * 0.55, 0, -r); x.fill();
    x.strokeStyle = 'rgba(60,30,10,.35)'; x.lineWidth = Math.max(0.6, r / 14);
    x.beginPath(); x.moveTo(0, -r * 0.9); x.lineTo(0, r * 1.25);
    for (var i = -2; i <= 2; i++) { var yy = i * r * 0.28; x.moveTo(0, yy); x.lineTo(r * 0.38, yy - r * 0.22); x.moveTo(0, yy); x.lineTo(-r * 0.38, yy - r * 0.22); }
    x.stroke();
  }
  // Valószerű szirom: ívelt, csúcsán bemetszett, áttetsző széllel
  function szirom(x, r, sz) {
    var g = x.createRadialGradient(0, r * 0.4, 0, 0, 0, r * 1.1);
    g.addColorStop(0, sz); g.addColorStop(1, hexRgba(sz, 0.55));
    x.fillStyle = g; x.beginPath();
    x.moveTo(0, r); x.bezierCurveTo(r * 0.9, r * 0.4, r * 0.8, -r * 0.7, r * 0.18, -r * 0.9);
    x.lineTo(0, -r * 0.7); x.lineTo(-r * 0.18, -r * 0.9);
    x.bezierCurveTo(-r * 0.8, -r * 0.7, -r * 0.9, r * 0.4, 0, r); x.fill();
  }
  function rajz(x, p, W, H, ido) {
    x.save(); x.globalAlpha = p.alfa; x.translate(p.x, p.y);
    switch (p.f) {
      case 'snow': { // puha, életlen szélű hópehely; a közeliek nagyobbak és életlenebbek
        var g = x.createRadialGradient(0, 0, 0, 0, 0, p.r);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45 - p.mely * 0.2, 'rgba(255,255,255,.9)');
        g.addColorStop(1, 'rgba(225,235,248,0)');
        x.fillStyle = g; x.shadowColor = 'rgba(70,100,140,.35)'; x.shadowBlur = 2;
        x.beginPath(); x.arc(0, 0, p.r, 0, 6.28); x.fill(); break;
      }
      case 'bokeh': {
        var b = x.createRadialGradient(0, 0, p.r * 0.2, 0, 0, p.r);
        b.addColorStop(0, hexRgba(p.szin, 0.9)); b.addColorStop(0.75, hexRgba(p.szin, 0.5)); b.addColorStop(1, hexRgba(p.szin, 0));
        x.globalAlpha = p.alfa * (0.7 + 0.3 * Math.sin(ido / 1400 + p.t));
        x.fillStyle = b; x.beginPath(); x.arc(0, 0, p.r, 0, 6.28); x.fill(); break;
      }
      case 'glitter': { // arany csillámpor: forgó, fényét változtató lemezke
        x.rotate(p.rot); x.scale(Math.cos(p.flip), 1);
        var f = 0.55 + 0.45 * Math.abs(Math.cos(p.flip));
        x.fillStyle = 'rgb(' + Math.round(200 + 55 * f) + ',' + Math.round(160 + 70 * f) + ',' + Math.round(60 + 90 * f) + ')';
        x.shadowColor = 'rgba(255,215,120,.8)'; x.shadowBlur = 4 * f;
        x.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2); break;
      }
      case 'rays': {
        x.restore(); x.save();
        x.translate(W * 0.9, -H * 0.1); x.rotate(ido / 50000);
        for (var k = 0; k < 12; k++) {
          x.rotate(Math.PI * 2 / 12);
          var gr = x.createLinearGradient(0, 0, 0, Math.max(W, H));
          gr.addColorStop(0, 'rgba(255,236,170,.10)'); gr.addColorStop(1, 'rgba(255,236,170,0)');
          x.fillStyle = gr; x.beginPath(); x.moveTo(0, 0); x.lineTo(-70, Math.max(W, H)); x.lineTo(70, Math.max(W, H)); x.fill();
        }
        break;
      }
      case 'leaf':
        x.rotate(p.rot); x.scale(0.35 + 0.65 * Math.abs(Math.cos(p.flip)), 1);
        x.shadowColor = 'rgba(0,0,0,.18)'; x.shadowBlur = 3; x.shadowOffsetY = 2;
        level(x, p.r, p.szin); break;
      case 'petal':
        x.rotate(p.rot); x.scale(0.3 + 0.7 * Math.abs(Math.cos(p.flip)), 1);
        x.shadowColor = 'rgba(0,0,0,.12)'; x.shadowBlur = 2; x.shadowOffsetY = 1;
        szirom(x, p.r, p.szin); break;
    }
    x.restore();
  }
  Reteg.prototype.lepes = function (W, H, ido) {
    var x = this.x; x.clearRect(0, 0, W, H);
    for (var i = 0; i < this.p.length; i++) {
      var p = this.p[i];
      if (p.f === 'rays') { rajz(x, p, W, H, ido); continue; }
      p.fazis += p.fs; p.rot += p.vr; p.flip += p.vf;
      var leng = p.f === 'snow' || p.f === 'bokeh' ? 0.3 : p.f === 'glitter' ? 0.5 : 1.2;
      p.x += p.vx + Math.sin(p.fazis) * leng;
      p.y += p.vy;
      if (p.y > H + 50 || p.y < -60 || p.x < -70 || p.x > W + 70) this.p[i] = uj(p.d, W, H, false);
      rajz(x, this.p[i], W, H, ido);
    }
  };
  var hatter, elo, futo = null, aktivTema = null, W = 0, H = 0;
  function meretez() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    if (hatter) hatter.meret(W, H, dpr);
    if (elo) elo.meret(W, H, dpr);
  }
  function ciklus(ido) {
    hatter.lepes(W, H, ido); elo.lepes(W, H, ido);
    futo = requestAnimationFrame(ciklus);
  }
  function animacio(kulcs) {
    if (futo) cancelAnimationFrame(futo); futo = null;
    aktivTema = kulcs;
    var ki = !kulcs || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hatter) {
      hatter = new Reteg('hat'); elo = new Reteg('elo');
      window.addEventListener('resize', function () { meretez(); });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden && futo) { cancelAnimationFrame(futo); futo = null; }
        else if (!document.hidden && aktivTema && !futo && allapot.anim) futo = requestAnimationFrame(ciklus);
      });
    }
    hatter.c.style.display = elo.c.style.display = ki ? 'none' : '';
    if (ki) return;
    meretez();
    var t = TEMA[kulcs], mobil = W < 700;
    hatter.feltolt(t.bg, W, H, mobil); elo.feltolt(t.fg, W, H, mobil);
    futo = requestAnimationFrame(ciklus);
  }

  function temaAlkalmaz(kulcs) {
    var t = TEMA[kulcs], html = document.documentElement;
    html.setAttribute('data-theme', kulcs);
    html.style.setProperty('--rcx-a', t.a); html.style.setProperty('--rcx-b', t.b); html.style.setProperty('--rcx-c', t.c);
    var k = document.querySelector('.rcx-kep');
    if (k && k.getAttribute('data-kep') !== t.kep) {
      var url = kepUrl(t.kep, window.innerWidth < 700), pre = new Image();
      k.style.opacity = '0'; k.setAttribute('data-kep', t.kep);
      pre.onload = function () { k.style.backgroundImage = 'url("' + url + '")'; k.style.opacity = '1'; };
      pre.src = url;
    }
    dekoral(kulcs);
  }

  /* ------------------------------------------------------------ állapot -- */
  var allapot = { season: 'auto', event: 'auto', anim: true };
  try { var mentett = JSON.parse(localStorage.getItem(TAROLO) || 'null'); if (mentett) allapot = Object.assign(allapot, mentett); } catch (e) {}
  var KAPCSOLO = !!(window.RCX_SEASON && window.RCX_SEASON.switcher);
  if (!KAPCSOLO) allapot = { season: 'auto', event: 'auto', anim: true }; // élesen nincs felülírás
  // Teszt: ?tema=mikulas / ?tema=spring stb. – közvetlen előnézet linkből
  if (KAPCSOLO) {
    var q = (location.search.match(/[?&]tema=([a-z0-9]+)/) || [])[1];
    if (q && EVSZAKOK[q]) { allapot.season = q; allapot.event = 'none'; }
    else if (q) { allapot.event = q; }
  }

  function alkalmaz() {
    var most = new Date();
    var s = allapot.season === 'auto' ? evszak(most) : allapot.season;
    var e = allapot.event === 'auto' ? aktivEsemeny(most) : (allapot.event === 'none' ? null : esemenyById(allapot.event, most.getFullYear()));
    var html = document.documentElement;
    html.setAttribute('data-season', s);
    if (e) html.setAttribute('data-event', e.id); else html.removeAttribute('data-event');
    // Az ünnep témája felülírja az évszakét (színek, minta, dekoráció, animáció)
    var kulcs = e && TEMA[e.id] ? e.id : s;
    temaAlkalmaz(kulcs);
    animacio(allapot.anim ? kulcs : null);
    var udv = document.querySelector('.rcx-udv');
    if (e && sessionStorage.getItem('rcx-udv-zarva') !== e.id) {
      if (!udv) {
        udv = document.createElement('div'); udv.className = 'rcx-udv'; udv.setAttribute('role', 'status');
        document.body.appendChild(udv);
      }
      udv.innerHTML = '<span class="ik"></span><span class="sz"></span><button type="button" aria-label="Bezárás">×</button>';
      udv.querySelector('.ik').style.backgroundImage = 'url("' + kepUrl(TEMA[kulcs].kep, true) + '")';
      udv.querySelector('.sz').textContent = e.udv;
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
    var kep = document.createElement('div'); kep.className = 'rcx-kep'; kep.setAttribute('aria-hidden', 'true'); document.body.prepend(kep);
    var fatyol = document.createElement('div'); fatyol.className = 'rcx-fatyol'; kep.after(fatyol);
    var sav = document.createElement('div'); sav.className = 'rcx-sav'; document.body.appendChild(sav);
    if (KAPCSOLO) valtoGomb();
    alkalmaz();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', indit); else indit();

  // Teszteléshez: window.RCX_SEASON_CALENDAR(2027) – az adott év eseményei
  window.RCX_SEASON_CALENDAR = function (ev) { return esemenyek(ev).map(function (e) { return { id: e.id, nev: e.nev, tol: e.tol.toDateString(), ig: e.ig.toDateString() }; }); };
})();
