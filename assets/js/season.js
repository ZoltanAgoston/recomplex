/**
 * ReComplex – szezonális és ünnepi design réteg.
 *
 * Két réteg kerül a fő design fölé:
 *  1. Évszak (tél, tavasz, nyár, ősz) – mindig aktív, a dátum alapján.
 *  2. Esemény (húsvét, karácsony, újév stb.) – csak az adott időszakban,
 *     és az évszak rétegét egészíti ki (az animációt az esemény adja).
 *
 * Az események 1 héttel az ünnep előtt indulnak (ELOFUTAS_NAP).
 * Minden téma: színpaletta, halvány háttérminta, kis grafikák a dobozokon (pl. mikulássapka),
 * háttér- és előtér-animáció (canvas).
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

  /* ===================================================== TÉMÁK (v2) ===== */
  // Minden téma: színpaletta, halvány háttérminta (SVG csempe), dekoráció a dobozokon,
  // háttér- és előtér-animáció. Kulcs: esemény id vagy évszak.

  // --- SVG alakzatok (24×24-es koordinátarendszer) ---
  var P = {
    heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z',
    star: 'M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.5l7.1-.6z',
    maple: 'M12 1l1.8 4.6 3-1.6-.6 4.8 4.4-1.4-1.8 3.8 3.2 1.6-4.2 2.6 1 2.6-4.6-.8.4 4.8L12 19.4l-2.6 2.6.4-4.8-4.6.8 1-2.6L2 12.8l3.2-1.6-1.8-3.8 4.4 1.4-.6-4.8 3 1.6z',
    petal: 'M12 2C16 6 17 11 12 22 7 11 8 6 12 2z',
    sakura: 'M12 22C6 18 4 12 7 6c1.5-3 3.5-3.5 5-1.5 1.5-2 3.5-1.5 5 1.5 3 6 1 12-5 16z',
    bat: 'M12 9c-.8-1.6-2.4-2.4-4-1.6.8.8.8 1.6 0 2.4-1.6-.8-4-.8-6.4.8 2.4.8 4 2.4 4.8 4.8.8-.8 2.4-.8 3.2.8L12 14l2.4 2.4c.8-1.6 2.4-1.6 3.2-.8.8-2.4 2.4-4 4.8-4.8-2.4-1.6-4.8-1.6-6.4-.8-.8-.8-.8-1.6 0-2.4-1.6-.8-3.2 0-4 1.6z',
  };
  function svg(w, h, belso, nyujt) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '"' + (nyujt ? ' preserveAspectRatio="none"' : '') + '>' + belso + '</svg>'; }
  function at(x, y, s, r, belso) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ') translate(-12 -12)">' + belso + '</g>'; }
  function pelyhe(x, y, r, c, w) { // hópehely kristály
    var o = '';
    for (var i = 0; i < 6; i++) {
      var a = i * 60;
      o += '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')"><path d="M' + x + ' ' + y + 'v-' + r + 'M' + x + ' ' + (y - r * 0.55) + 'l-' + r * 0.28 + ' -' + r * 0.25 + 'M' + x + ' ' + (y - r * 0.55) + 'l' + r * 0.28 + ' -' + r * 0.25 + 'M' + x + ' ' + (y - r * 0.85) + 'l-' + r * 0.15 + ' -' + r * 0.13 + 'M' + x + ' ' + (y - r * 0.85) + 'l' + r * 0.15 + ' -' + r * 0.13 + '"/></g>';
    }
    return '<g stroke="' + c + '" stroke-width="' + (w || 1.4) + '" stroke-linecap="round" fill="none">' + o + '</g>';
  }
  function virag(x, y, r, c, k) {
    var o = '';
    for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180; o += '<circle cx="' + (x + Math.cos(a) * r) + '" cy="' + (y + Math.sin(a) * r) + '" r="' + r * 0.8 + '" fill="' + c + '"/>'; }
    return o + '<circle cx="' + x + '" cy="' + y + '" r="' + r * 0.6 + '" fill="' + (k || '#fbbf24') + '"/>';
  }
  function tojas(x, y, s, c, d) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="7" ry="9.5" fill="' + c + '"/><path d="M-6.6 -1l2.2 2 2.2-2 2.2 2 2.2-2 2.2 2 2.2-2" stroke="' + d + '" stroke-width="1.4" fill="none"/><path d="M-6.8 4h13.6" stroke="' + d + '" stroke-width="1.2" stroke-dasharray="1.5 1.8"/></g>';
  }
  function tok(x, y, s) { // tök
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="-4" cy="2" rx="6" ry="7" fill="#ea7317"/><ellipse cx="4" cy="2" rx="6" ry="7" fill="#ea7317"/><ellipse cx="0" cy="2" rx="5.5" ry="7.5" fill="#f58a2b"/><path d="M0-5c0-3 1-4 3-5" stroke="#3f6212" stroke-width="2" fill="none" stroke-linecap="round"/></g>';
  }
  function kokarda(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-4 6l-4 12 4-2 2 4 2-12zM4 6l4 12-4-2-2 4-2-12z" fill="#477050"/><circle r="10" fill="#477050"/><circle r="7" fill="#fff"/><circle r="4" fill="#ce2939"/></g>';
  }
  function minta(belso, m) { m = m || 120; return 'url("data:image/svg+xml,' + encodeURIComponent(svg(m, m, belso)) + '")'; }

  var TEMA = {
    winter: { a: '#5b8def', b: '#9cc3f5', c: '#e8f1fd', nev: 'Tél',
      minta: minta(pelyhe(28, 30, 12, '#5b8def') + pelyhe(88, 86, 8, '#7aa7ee') + '<circle cx="90" cy="24" r="2" fill="#9cc3f5"/><circle cx="24" cy="94" r="1.6" fill="#9cc3f5"/>'),
      deko: ['hosapka', 'pehely'], bg: [['crystal', 26, 6, 20, 0.3, 0.9], ['bokeh', 10, 20, 60, 0.1, 0.3]], fg: [['crystal', 10, 4, 9, 0.6, 1.4]] },
    spring: { a: '#ec7fb0', b: '#7cc98a', c: '#fdf2f8', nev: 'Tavasz',
      minta: minta(virag(26, 28, 5, '#f4a9c8') + virag(90, 84, 4, '#c4b5fd', '#fde68a') + at(84, 30, 0.7, 30, '<path d="' + P.petal + '" fill="#86c995"/>') + at(30, 92, 0.6, -40, '<path d="' + P.petal + '" fill="#86c995"/>')),
      deko: ['viragag'], bg: [['sakura', 30, 9, 18, 0.4, 1.0]], fg: [['sakura', 6, 8, 12, 0.7, 1.3]] },
    summer: { a: '#f59e0b', b: '#06b6d4', c: '#fffbeb', nev: 'Nyár',
      minta: minta('<g stroke="#f5b942" stroke-width="2" stroke-linecap="round"><circle cx="30" cy="30" r="7" fill="#fcd34d" stroke="none"/><path d="M30 16v-4M30 48v-4M16 30h-4M48 30h-4M20 20l-3-3M40 40l3 3M40 20l3-3M20 40l-3 3"/></g><path d="M64 92q8-8 16 0t16 0t16 0" stroke="#5ccbe0" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M8 104q8-8 16 0t16 0" stroke="#5ccbe0" stroke-width="2.2" fill="none" stroke-linecap="round"/>'),
      deko: ['nap'], bg: [['rays', 1, 0, 0, 0, 0], ['bokeh', 22, 6, 26, -0.15, -0.45]], fg: [] },
    autumn: { a: '#d97706', b: '#b91c1c', c: '#fff7ed', nev: 'Ősz',
      minta: minta(at(30, 32, 1.1, -20, '<path d="' + P.maple + '" fill="#f0a24a"/>') + at(90, 88, 0.9, 25, '<path d="' + P.maple + '" fill="#d9774a"/>') + '<g transform="translate(88 28)"><ellipse rx="5" ry="6" cy="3" fill="#b7793a"/><path d="M-6-1h12a6 4 0 0 0-12 0z" fill="#7c4a1e"/></g>'),
      deko: ['levelek'], bg: [['maple', 22, 12, 26, 0.5, 1.2]], fg: [['maple', 6, 14, 22, 0.9, 1.6]] },
    christmas: { a: '#c62828', b: '#1b7f4b', c: '#fdf4f2', nev: 'Karácsony',
      minta: minta(at(28, 28, 0.9, 0, '<path d="' + P.star + '" fill="#e6b450"/>') + '<g transform="translate(90 84)"><circle r="8" fill="#c62828"/><rect x="-2.5" y="-11" width="5" height="4" rx="1" fill="#c9a24a"/><path d="M-6-2q6 4 12 0" stroke="#fff" stroke-opacity=".7" fill="none"/></g>' + pelyhe(88, 26, 7, '#9cc3f5', 1.2) + '<path d="M18 92l8-14 8 14z M20 100l6-12 6 12z" fill="#2f8f5b"/>'),
      deko: ['hosapka', 'magyal'], bg: [['crystal', 24, 6, 18, 0.3, 0.8], ['twinkle', 16, 3, 7, 0, 0]], fg: [['crystal', 8, 4, 9, 0.6, 1.3]] },
    mikulas: { a: '#d62828', b: '#f2f2f2', c: '#fdf2f2', nev: 'Mikulás',
      minta: minta(at(30, 30, 0.9, -15, '<path d="M4 20C7 11 12 5 19 6c2 .5 3 3 2.6 6H18c-.6-2.4-2.6-3-4.4-1.6C10.8 12.6 9 16 8.4 19z" fill="#d62828"/><rect x="2" y="18" width="12" height="4" rx="2" fill="#fff"/><circle cx="21" cy="13" r="2" fill="#fff"/>') + '<g transform="translate(90 86) rotate(20)" stroke-linecap="round"><path d="M0 12V-4a5 5 0 0 1 10 0" stroke="#d62828" stroke-width="4" fill="none"/><path d="M0 12V-4a5 5 0 0 1 10 0" stroke="#fff" stroke-width="4" stroke-dasharray="2 3" fill="none"/></g>' + pelyhe(90, 26, 7, '#9cc3f5', 1.2)),
      deko: ['hosapka', 'mikulassapka'], bg: [['crystal', 24, 6, 18, 0.3, 0.8]], fg: [['crystal', 8, 4, 9, 0.6, 1.3]] },
    newyear: { a: '#d4a017', b: '#7c3aed', c: '#fefce8', nev: 'Újév',
      minta: minta(at(28, 30, 0.8, 10, '<path d="' + P.star + '" fill="#e9c46a"/>') + at(92, 86, 0.6, -10, '<path d="' + P.star + '" fill="#b69cf5"/>') + '<g stroke="#e9c46a" stroke-width="2" stroke-linecap="round"><path d="M90 20v10M85 25h10M24 88v8M20 92h8"/></g>'),
      deko: ['csillag'], bg: [['confetti', 40, 6, 11, 0.6, 1.4], ['twinkle', 20, 3, 8, 0, 0]], fg: [['confetti', 10, 6, 10, 1, 1.8]] },
    valentine: { a: '#e11d48', b: '#f472b6', c: '#fff1f2', nev: 'Valentin-nap',
      minta: minta(at(30, 30, 0.9, -12, '<path d="' + P.heart + '" fill="#f7a1b5"/>') + at(90, 88, 0.7, 14, '<path d="' + P.heart + '" fill="#fbc4d2"/>')),
      deko: ['sziv'], bg: [['heart', 22, 10, 22, -0.25, -0.6]], fg: [] },
    easter: { a: '#e8a317', b: '#4aa37a', c: '#fefce8', nev: 'Húsvét',
      minta: minta(tojas(30, 32, 1, '#fde68a', '#e8a317') + tojas(90, 88, 0.9, '#c4b5fd', '#7c5cd6') + virag(88, 30, 3.5, '#fbcfe8') + '<path d="M18 100q4-8 8 0q4-8 8 0" stroke="#7cc98a" stroke-width="2" fill="none"/>'),
      deko: ['tojasok'], bg: [['egg', 14, 12, 20, 0.25, 0.6], ['sakura', 12, 8, 13, 0.4, 0.9]], fg: [] },
    mothersday: null, pentecost: null, // a tavaszi témát használják, saját színnel
    march15: { a: '#ce2939', b: '#477050', c: '#fbfbf8', nev: 'Nemzeti ünnep',
      minta: minta(kokarda(30, 30, 0.9) + '<path d="M70 80h40v5H70z" fill="#ce2939"/><path d="M70 85h40v5H70z" fill="#fff"/><path d="M70 90h40v5H70z" fill="#477050"/>'),
      deko: ['kokarda'], bg: [['ribbon', 22, 10, 18, 0.4, 0.9]], fg: [] },
    aug20: null, oct23: null,
    halloween: { a: '#ea580c', b: '#6d28d9', c: '#fff7ed', nev: 'Halloween',
      minta: minta(tok(30, 32, 1) + at(90, 84, 1, 0, '<path d="' + P.bat + '" fill="#5b4b8a"/>') + at(88, 28, 0.9, 30, '<path d="' + P.maple + '" fill="#f0a24a"/>')),
      deko: ['tok'], bg: [['maple', 16, 12, 22, 0.5, 1.1], ['bat', 6, 18, 30, 0, 0]], fg: [] },
  };
  TEMA.mothersday = Object.assign({}, TEMA.spring, { a: '#db2777', b: '#f9a8d4', nev: 'Anyák napja', deko: ['viragag', 'sziv'] });
  TEMA.pentecost = Object.assign({}, TEMA.spring, { a: '#e11d48', b: '#fbbf24', nev: 'Pünkösd' });
  TEMA.aug20 = TEMA.march15; TEMA.oct23 = TEMA.march15;

  /* -------------------------------------------- dekorációk (dobozokon) -- */
  var DEKO = {
    hosapka: { hely: 'teteje', svg: svg(100, 16, '<path d="M0 0H100V7Q95 13 90 8Q85 14 79 8Q73 12 67 7Q61 15 55 8Q49 12 43 7Q36 14 30 8Q24 12 18 7Q12 14 6 8Q3 11 0 7Z" fill="#fff"/>', true) },
    mikulassapka: { hely: 'balfent', svg: svg(70, 60, '<path d="M6 46C6 24 22 6 42 6c14 0 22 10 20 24l-6 6c-2-10-8-14-14-12-10 4-14 14-12 22z" fill="#d62828"/><path d="M42 6c14 0 22 10 20 24l-6 6c-1-8-5-12-10-12 4-6 2-14-4-18z" fill="#a61c1c" opacity=".5"/><path d="M14 30c4-12 12-18 22-20" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="2" y="40" width="46" height="15" rx="7.5" fill="#fff" stroke="#e2e8f0"/><circle cx="58" cy="38" r="8" fill="#fff" stroke="#e2e8f0"/>') },
    pehely: { hely: 'jobbfent', svg: svg(40, 40, pelyhe(20, 20, 15, '#7aa7ee', 2)) },
    magyal: { hely: 'jobbfent', svg: svg(56, 44, '<path d="M28 22C20 10 8 10 2 16c6 0 8 4 6 8 6-2 10 0 10 6 4-6 8-8 10-8z" fill="#1b7f4b"/><path d="M28 22c8-12 20-12 26-6-6 0-8 4-6 8-6-2-10 0-10 6-4-6-8-8-10-8z" fill="#22985a"/><circle cx="24" cy="24" r="4" fill="#c62828"/><circle cx="31" cy="25" r="4" fill="#d83a3a"/><circle cx="27.5" cy="30" r="4" fill="#b71c1c"/>') },
    viragag: { hely: 'jobbfent', svg: svg(56, 48, '<path d="M6 44C18 34 30 22 50 6" stroke="#6b8f4e" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + at(22, 34, 0.5, -60, '<path d="' + P.petal + '" fill="#86c995"/>') + virag(38, 16, 4.5, '#f4a9c8') + virag(20, 26, 3.6, '#fbcfe8') + virag(48, 8, 3, '#f9a8d4')) },
    nap: { hely: 'jobbfent', svg: svg(48, 48, '<g stroke="#f59e0b" stroke-width="3" stroke-linecap="round"><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4"/></g><circle cx="24" cy="24" r="10" fill="#fcd34d"/>') },
    levelek: { hely: 'jobbfent', svg: svg(56, 48, at(20, 22, 1.3, -25, '<path d="' + P.maple + '" fill="#e07a2e"/>') + at(38, 28, 1.05, 20, '<path d="' + P.maple + '" fill="#c0392b"/>') + at(30, 12, 0.7, 60, '<path d="' + P.maple + '" fill="#f2b33d"/>')) },
    csillag: { hely: 'jobbfent', svg: svg(48, 48, at(24, 24, 1.5, 8, '<path d="' + P.star + '" fill="#e9c46a"/>') + '<g stroke="#b69cf5" stroke-width="2" stroke-linecap="round"><path d="M40 6v6M37 9h6M6 38v5M3.5 40.5h5"/></g>') },
    sziv: { hely: 'jobbfent', svg: svg(44, 40, at(18, 20, 1.3, -12, '<path d="' + P.heart + '" fill="#e11d48"/>') + at(34, 14, 0.7, 14, '<path d="' + P.heart + '" fill="#f472b6"/>')) },
    tojasok: { hely: 'jobbfent', svg: svg(60, 44, '<path d="M2 42q6-10 10 0q5-12 10 0q5-10 10 0q5-12 10 0q5-10 10 0q4-8 6 0z" fill="#86c995"/>' + tojas(22, 24, 1.3, '#fde68a', '#e8a317') + tojas(40, 26, 1.15, '#c4b5fd', '#7c5cd6')) },
    kokarda: { hely: 'jobbfent', svg: svg(44, 50, kokarda(22, 20, 1.5)) },
    tok: { hely: 'jobbfent', svg: svg(56, 48, tok(26, 28, 1.6) + at(46, 10, 0.8, 0, '<path d="' + P.bat + '" fill="#4c1d95"/>')) },
  };
  var CEL = '.card-hover.rounded-3xl, .soft-shadow.rounded-2xl.p-6, .soft-shadow.rounded-3xl, .dep-card';

  function dekoral(kulcs) {
    document.querySelectorAll('.rcx-deko').forEach(function (d) { d.remove(); });
    document.querySelectorAll('.rcx-deko-host').forEach(function (d) { d.classList.remove('rcx-deko-host'); });
    var t = TEMA[kulcs]; if (!t || !t.deko) return;
    document.querySelectorAll(CEL).forEach(function (el, i) {
      el.classList.add('rcx-deko-host');
      t.deko.forEach(function (nev) {
        var d = DEKO[nev]; if (!d) return;
        if (d.hely !== 'teteje' && i % 2 === 1 && t.deko.length === 1) return; // ne legyen túlzsúfolt: minden második doboz
        var s = document.createElement('span');
        s.className = 'rcx-deko rcx-' + d.hely + ' rcx-d-' + nev;
        s.setAttribute('aria-hidden', 'true');
        s.innerHTML = d.svg;
        el.appendChild(s);
      });
    });
  }

  /* ----------------------------------------------------------- stílus -- */
  var CSS = [
    'html[data-season]{--rcx-a:#5b8def;--rcx-b:#9cc3f5;--rcx-c:#f8fafc}',
    '.rcx-minta{position:fixed;inset:-260px;z-index:-1;pointer-events:none;opacity:.26;background-size:260px 260px;animation:rcxSodor 160s linear infinite}',
    '@keyframes rcxSodor{to{transform:translate(260px,260px)}}',
    '.rcx-fatyol{position:fixed;inset:0;z-index:-2;pointer-events:none;background:radial-gradient(1000px 600px at 100% 0,color-mix(in srgb,var(--rcx-a) 16%,transparent),transparent 60%),radial-gradient(800px 500px at 0 100%,color-mix(in srgb,var(--rcx-b) 16%,transparent),transparent 60%),var(--rcx-c)}',
    'html[data-season] body{background-color:transparent!important}',
    '.rcx-sav{position:fixed;top:0;left:0;right:0;height:5px;z-index:60;pointer-events:none;background:linear-gradient(90deg,var(--rcx-a),var(--rcx-b),var(--rcx-a))}',
    'html[data-theme=christmas] .rcx-sav,html[data-theme=mikulas] .rcx-sav{background:repeating-linear-gradient(-45deg,#c62828 0 10px,#fff 10px 20px)}',
    'html[data-theme=march15] .rcx-sav,html[data-theme=aug20] .rcx-sav,html[data-theme=oct23] .rcx-sav{background:linear-gradient(#ce2939 0 33%,#fff 33% 66%,#477050 66%)}',
    'html[data-season] header.sticky{box-shadow:0 2px 0 color-mix(in srgb,var(--rcx-a) 35%,transparent)}',
    'html[data-season] .gradient-text{background:linear-gradient(120deg,var(--rcx-a),var(--rcx-b) 60%,var(--rcx-a))!important;-webkit-background-clip:text!important;background-clip:text!important}',
    'html[data-season] .hero-mesh{background:radial-gradient(900px 500px at 15% 10%,color-mix(in srgb,var(--rcx-a) 18%,transparent),transparent 55%),radial-gradient(700px 400px at 85% 20%,color-mix(in srgb,var(--rcx-b) 18%,transparent),transparent 55%)}',
    'html[data-season] .card-hover:hover{border-color:color-mix(in srgb,var(--rcx-a) 45%,transparent)!important}',
    'html[data-season] ::selection{background:color-mix(in srgb,var(--rcx-a) 30%,transparent)}',
    'html[data-season] footer{border-top:3px solid color-mix(in srgb,var(--rcx-a) 60%,transparent)}',
    // dekorációk
    '.rcx-deko-host{position:relative}',
    '.rcx-deko-host.overflow-hidden{overflow:visible!important}',
    '.rcx-deko-host.overflow-hidden>:first-child{border-radius:1.5rem 1.5rem 0 0;overflow:hidden}',
    '.rcx-deko{position:absolute;pointer-events:none;z-index:3;filter:drop-shadow(0 3px 4px rgba(15,23,42,.18))}',
    '.rcx-deko svg{display:block;width:100%;height:100%}',
    '.rcx-teteje{top:-9px;left:-2px;right:-2px;height:24px;border-radius:inherit;overflow:hidden;filter:drop-shadow(0 2px 2px rgba(100,130,170,.25))}',
    '.rcx-teteje svg{height:24px}',
    '.rcx-balfent{top:-34px;left:-20px;width:80px;height:68px;transform:rotate(-16deg);transform-origin:center}',
    '.rcx-jobbfent{top:-22px;right:-12px;width:66px;height:58px;animation:rcxBillen 4s ease-in-out infinite}',
    '@keyframes rcxBillen{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}',
    '.rcx-anim{position:fixed;inset:0;pointer-events:none}',
    '.rcx-anim.hat{z-index:-1}.rcx-anim.elo{z-index:55}',
    // ünnepi üdvözlő címke
    '.rcx-udv{position:fixed;left:16px;bottom:16px;z-index:999;font:700 12px/1 Inter,system-ui,sans-serif;color:#0f172a;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border:1px solid color-mix(in srgb,var(--rcx-a) 30%,transparent);border-radius:30px;padding:8px 12px 8px 8px;box-shadow:0 10px 28px -10px rgba(15,23,42,.35);display:flex;align-items:center;gap:8px}',
    '.rcx-udv .ik{width:26px;height:26px}.rcx-udv .ik svg{width:100%;height:100%}',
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
    '@media(prefers-reduced-motion:reduce){.rcx-anim{display:none}.rcx-minta,.rcx-jobbfent{animation:none}}',
    '@media(max-width:700px){.rcx-balfent{width:48px;height:42px;top:-20px;left:-12px}.rcx-jobbfent{width:40px;height:36px;top:-12px;right:-6px}}',
  ].join('');

  /* -------------------------------------------------- animációs motor -- */
  var PATH = {};
  function path(nev) { if (!PATH[nev] && window.Path2D) PATH[nev] = new Path2D(P[nev]); return PATH[nev]; }
  var SZINEK = {
    crystal: ['#7aa7ee', '#9cc3f5', '#5b8def', '#b9d3f6'],
    bokeh: null, sakura: ['#f7b6cf', '#f4a9c8', '#fbcfe8', '#f9a8d4', '#ffffff'],
    maple: ['#e07a2e', '#c0392b', '#f2b33d', '#d35400', '#a84a1c'],
    confetti: ['#e9c46a', '#b69cf5', '#5ccbe0', '#f472b6', '#7cc98a'],
    heart: ['#e11d48', '#f472b6', '#fb7185'], egg: ['#fde68a', '#c4b5fd', '#a7f3d0', '#fbcfe8', '#bfdbfe'],
    ribbon: ['#ce2939', '#ffffff', '#477050'], twinkle: ['#e9c46a', '#fff4c2', '#ffffff'], bat: ['#4c1d95', '#312e81'],
  };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function valaszt(t) { return t[Math.floor(Math.random() * t.length)]; }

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
      var db = Math.max(1, Math.round(d[1] * (mobil ? 0.5 : 1)));
      for (var i = 0; i < db; i++) self.p.push(uj(d, W, H, true));
    });
  };
  function uj(d, W, H, kezdet) {
    var fajta = d[0], fel = d[4] < 0;
    var meret = rnd(d[2], d[3]);
    var melyseg = (meret - d[2]) / Math.max(1, d[3] - d[2]); // nagyobb = közelebbi = gyorsabb
    return {
      d: d, f: fajta, r: meret, x: rnd(0, W),
      y: kezdet ? rnd(0, H) : (fel ? H + 30 : -30),
      vy: (d[4] + (d[5] - d[4]) * melyseg) * (fajta === 'crystal' ? 0.8 : 1),
      vx: rnd(-0.25, 0.25), fazis: rnd(0, 6.28), fs: rnd(0.008, 0.03),
      rot: rnd(0, 6.28), vr: rnd(-0.012, 0.012), flip: rnd(0, 6.28), vf: rnd(0.02, 0.06),
      szin: SZINEK[fajta] ? valaszt(SZINEK[fajta]) : null,
      alfa: fajta === 'bokeh' ? rnd(0.08, 0.22) : rnd(0.45, 0.9) * (0.6 + 0.4 * melyseg),
      t: rnd(0, 6.28), cel: rnd(0.4, 1),
    };
  }
  function kristaly(x, r, sz) {
    x.strokeStyle = sz; x.lineWidth = Math.max(1, r / 9); x.lineCap = 'round';
    for (var i = 0; i < 6; i++) {
      x.save(); x.rotate(i * Math.PI / 3);
      x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r);
      x.moveTo(0, -r * 0.5); x.lineTo(-r * 0.28, -r * 0.74); x.moveTo(0, -r * 0.5); x.lineTo(r * 0.28, -r * 0.74);
      x.moveTo(0, -r * 0.78); x.lineTo(-r * 0.16, -r * 0.92); x.moveTo(0, -r * 0.78); x.lineTo(r * 0.16, -r * 0.92);
      x.stroke(); x.restore();
    }
    x.beginPath(); x.arc(0, 0, r * 0.12, 0, 6.28); x.fillStyle = sz; x.fill();
  }
  function rajz(x, p, W, H, ido) {
    x.save(); x.globalAlpha = p.alfa; x.translate(p.x, p.y);
    var s;
    switch (p.f) {
      case 'crystal': x.rotate(p.rot); kristaly(x, p.r, p.szin); break;
      case 'bokeh': {
        var g = x.createRadialGradient(0, 0, 0, 0, 0, p.r);
        var a = getComputedStyle(document.documentElement).getPropertyValue('--rcx-a').trim() || '#ffffff';
        g.addColorStop(0, a); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.beginPath(); x.arc(0, 0, p.r, 0, 6.28); x.fill(); break;
      }
      case 'twinkle': {
        var f = 0.5 + 0.5 * Math.sin(ido / 600 + p.t);
        x.globalAlpha = p.alfa * f; x.fillStyle = p.szin; x.rotate(p.rot);
        x.beginPath(); for (var i = 0; i < 4; i++) { x.rotate(Math.PI / 2); x.lineTo(0, -p.r * 2); x.lineTo(p.r * 0.35, -p.r * 0.35); } x.fill(); break;
      }
      case 'rays': {
        x.restore(); x.save();
        x.translate(W * 0.92, -H * 0.08); x.rotate(ido / 40000);
        for (var k = 0; k < 14; k++) {
          x.rotate(Math.PI * 2 / 14);
          var gr = x.createLinearGradient(0, 0, 0, Math.max(W, H));
          gr.addColorStop(0, 'rgba(253,224,71,.22)'); gr.addColorStop(1, 'rgba(253,224,71,0)');
          x.fillStyle = gr; x.beginPath(); x.moveTo(0, 0); x.lineTo(-60, Math.max(W, H)); x.lineTo(60, Math.max(W, H)); x.fill();
        }
        break;
      }
      case 'bat':
        s = p.r / 24; x.scale(s, s * (0.6 + 0.4 * Math.abs(Math.sin(ido / 120 + p.t)))); x.translate(-12, -12);
        x.fillStyle = p.szin; if (path('bat')) x.fill(path('bat')); break;
      default: { // sakura, maple, heart, egg, confetti, ribbon – 3D billegő forgás
        x.rotate(p.rot);
        x.scale(Math.cos(p.flip) * 0.9 + (p.f === 'heart' || p.f === 'egg' ? 0.1 : 0), 1);
        if (p.f === 'confetti' || p.f === 'ribbon') {
          x.fillStyle = p.szin; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
          if (p.szin === '#ffffff') { x.strokeStyle = 'rgba(0,0,0,.12)'; x.strokeRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); }
        } else if (p.f === 'egg') {
          x.fillStyle = p.szin; x.beginPath(); x.ellipse(0, 0, p.r * 0.7, p.r, 0, 0, 6.28); x.fill();
          x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = p.r / 7; x.beginPath();
          for (var e = -3; e <= 3; e++) x.lineTo(e * p.r * 0.22, (e % 2 ? -1 : 1) * p.r * 0.14); x.stroke();
        } else {
          var nev = p.f === 'heart' ? 'heart' : p.f === 'maple' ? 'maple' : 'sakura';
          s = p.r / 12; x.scale(s, s); x.translate(-12, -12);
          var gg = x.createLinearGradient(0, 0, 24, 24); gg.addColorStop(0, p.szin); gg.addColorStop(1, '#ffffff');
          x.fillStyle = p.f === 'maple' ? p.szin : gg;
          if (path(nev)) x.fill(path(nev));
          if (p.f === 'maple') { x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(12, 22); x.lineTo(12, 5); x.stroke(); }
        }
      }
    }
    x.restore();
  }
  Reteg.prototype.lepes = function (W, H, ido) {
    var x = this.x; x.clearRect(0, 0, W, H);
    for (var i = 0; i < this.p.length; i++) {
      var p = this.p[i];
      if (p.f === 'rays') { rajz(x, p, W, H, ido); continue; }
      if (p.f === 'twinkle') { if (p.y > H) { p.y = rnd(0, H); } rajz(x, p, W, H, ido); continue; }
      if (p.f === 'bat') {
        p.x += 1.2 + p.r / 30; p.y += Math.sin(ido / 500 + p.t) * 0.6;
        if (p.x > W + 60) { p.x = -60; p.y = rnd(H * 0.05, H * 0.5); }
        rajz(x, p, W, H, ido); continue;
      }
      p.fazis += p.fs; p.rot += p.vr; p.flip += p.vf;
      p.x += p.vx + Math.sin(p.fazis) * (p.f === 'crystal' || p.f === 'bokeh' ? 0.35 : 1.1);
      p.y += p.vy;
      if (p.y > H + 40 || p.y < -50 || p.x < -60 || p.x > W + 60) this.p[i] = uj(p.d, W, H, false);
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
    var m = document.querySelector('.rcx-minta'); if (m) m.style.backgroundImage = t.minta;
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
      var dk = TEMA[kulcs].deko, ik = DEKO[dk[dk.length - 1]];
      udv.innerHTML = '<span class="ik">' + (ik ? ik.svg : '') + '</span><span class="sz"></span><button type="button" aria-label="Bezárás">×</button>';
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
    var fatyol = document.createElement('div'); fatyol.className = 'rcx-fatyol'; document.body.prepend(fatyol);
    var mintaR = document.createElement('div'); mintaR.className = 'rcx-minta'; fatyol.after(mintaR);
    var sav = document.createElement('div'); sav.className = 'rcx-sav'; document.body.appendChild(sav);
    if (KAPCSOLO) valtoGomb();
    alkalmaz();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', indit); else indit();

  // Teszteléshez: window.RCX_SEASON_CALENDAR(2027) – az adott év eseményei
  window.RCX_SEASON_CALENDAR = function (ev) { return esemenyek(ev).map(function (e) { return { id: e.id, nev: e.nev, tol: e.tol.toDateString(), ig: e.ig.toDateString() }; }); };
})();
