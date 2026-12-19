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
  /* ------------------------------------------- látogatói szövegek fordítása -- */
  // A <html lang> alapján; a teszt váltópanel magyar marad
  var NYELV = (document.documentElement.lang || 'hu').slice(0, 2);
  var SZOVEG = {
    en: { 'Boldog új évet!': 'Happy New Year!', 'Boldog Valentin-napot!': "Happy Valentine's Day!", 'Március 15.': '15 March – Hungarian national holiday', 'Kellemes húsvéti ünnepeket!': 'Happy Easter!', 'Boldog anyák napját!': "Happy Mother's Day!", 'Áldott pünkösdöt!': 'Happy Pentecost!', 'Augusztus 20.': '20 August – Hungarian State Foundation Day', 'Október 23.': '23 October – Hungarian national holiday', 'Boldog Mikulást!': 'Happy St Nicholas Day!', 'Kellemes karácsonyi ünnepeket!': 'Merry Christmas!', 'Bezárás': 'Close', 'Napkelte': 'Sunrise', 'Napnyugta': 'Sunset', 'automatikus': 'automatic', 'kézi (kattints a visszaállításhoz)': 'manual (click to reset)', 'Nappali vagy éjszakai nézet': 'Day or night view', 'Animációk be- és kikapcsolása': 'Turn animations on or off' },
    de: { 'Boldog új évet!': 'Frohes neues Jahr!', 'Boldog Valentin-napot!': 'Schönen Valentinstag!', 'Március 15.': '15. März – ungarischer Nationalfeiertag', 'Kellemes húsvéti ünnepeket!': 'Frohe Ostern!', 'Boldog anyák napját!': 'Alles Gute zum Muttertag!', 'Áldott pünkösdöt!': 'Frohe Pfingsten!', 'Augusztus 20.': '20. August – ungarischer Staatsgründungstag', 'Október 23.': '23. Oktober – ungarischer Nationalfeiertag', 'Boldog Mikulást!': 'Schönen Nikolaustag!', 'Kellemes karácsonyi ünnepeket!': 'Frohe Weihnachten!', 'Bezárás': 'Schließen', 'Napkelte': 'Sonnenaufgang', 'Napnyugta': 'Sonnenuntergang', 'automatikus': 'automatisch', 'kézi (kattints a visszaállításhoz)': 'manuell (zum Zurücksetzen klicken)', 'Nappali vagy éjszakai nézet': 'Tag- oder Nachtansicht', 'Animációk be- és kikapcsolása': 'Animationen ein- oder ausschalten' },
    es: { 'Boldog új évet!': '¡Feliz Año Nuevo!', 'Boldog Valentin-napot!': '¡Feliz San Valentín!', 'Március 15.': '15 de marzo – fiesta nacional de Hungría', 'Kellemes húsvéti ünnepeket!': '¡Felices Pascuas!', 'Boldog anyák napját!': '¡Feliz Día de la Madre!', 'Áldott pünkösdöt!': '¡Feliz Pentecostés!', 'Augusztus 20.': '20 de agosto – fiesta de la fundación del Estado húngaro', 'Október 23.': '23 de octubre – fiesta nacional de Hungría', 'Boldog Mikulást!': '¡Feliz día de San Nicolás!', 'Kellemes karácsonyi ünnepeket!': '¡Feliz Navidad!', 'Bezárás': 'Cerrar', 'Napkelte': 'Amanecer', 'Napnyugta': 'Atardecer', 'automatikus': 'automático', 'kézi (kattints a visszaállításhoz)': 'manual (haz clic para restablecer)', 'Nappali vagy éjszakai nézet': 'Vista de día o de noche', 'Animációk be- és kikapcsolása': 'Activar o desactivar animaciones' },
    ro: { 'Boldog új évet!': 'La mulți ani! An Nou fericit!', 'Boldog Valentin-napot!': 'Ziua Îndrăgostiților fericită!', 'Március 15.': '15 martie – sărbătoare națională a Ungariei', 'Kellemes húsvéti ünnepeket!': 'Paște fericit!', 'Boldog anyák napját!': 'La mulți ani de Ziua Mamei!', 'Áldott pünkösdöt!': 'Rusalii binecuvântate!', 'Augusztus 20.': '20 august – Ziua întemeierii statului maghiar', 'Október 23.': '23 octombrie – sărbătoare națională a Ungariei', 'Boldog Mikulást!': 'Moș Nicolae fericit!', 'Kellemes karácsonyi ünnepeket!': 'Crăciun fericit!', 'Bezárás': 'Închide', 'Napkelte': 'Răsărit', 'Napnyugta': 'Apus', 'automatikus': 'automat', 'kézi (kattints a visszaállításhoz)': 'manual (dă clic pentru resetare)', 'Nappali vagy éjszakai nézet': 'Vizualizare de zi sau de noapte', 'Animációk be- és kikapcsolása': 'Pornește sau oprește animațiile' }
  };
  function T(s) { var d = SZOVEG[NYELV]; return (d && d[s]) || s; }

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
  // Hó: kevés finom pára-hó a mélységhez + kevesebb, nagy, egyedi (soha nem egyforma) hókristály
  var HO_HAT = { f: 'snow', n: 26, r: [1.2, 2.6], v: [0.25, 0.6] };
  var HO_KRISTALY = { f: 'flake', n: 14, r: [9, 20], v: [0.35, 0.8] };
  var HO_ELO = { f: 'flake', n: 5, r: [22, 36], v: [0.8, 1.3] };
  var TEMA = {
    winter: { a: '#3b6fb6', b: '#8fb8ea', c: '#eef4fb', lakok: { ul: ['vorosbegy', 'cinege', 'sufi'], repul: ['cinege', 'vorosbegy'] }, nev: 'Tél', kep: 'winter',
      bg: [HO_HAT, HO_KRISTALY, { f: 'bokeh', n: 8, r: [24, 60], v: [0.04, 0.12], sz: ['#ffffff', '#cfe0f7'] }], fg: [HO_ELO] },
    spring: { a: '#4f9a5b', b: '#f2a7c3', c: '#f6fbf3', lakok: { ul: ['katica', 'pillango'], repul: ['pillango', 'citromlepke', 'meh'] }, nev: 'Tavasz', kep: 'spring',
      bg: [{ f: 'petal', n: 9, r: [10, 16], v: [0.35, 0.85], sz: ['#fbd3e1', '#f7b8cf', '#ffffff', '#fce4ec'] }, { f: 'bokeh', n: 10, r: [18, 46], v: [-0.05, -0.15], sz: ['#fff7d6', '#ffffff'] }],
      fg: [{ f: 'petal', n: 3, r: [20, 28], v: [0.9, 1.3], sz: ['#f7b8cf', '#fbd3e1'] }] },
    summer: { a: '#0e8fa8', b: '#f5b942', c: '#f3fbfd', lakok: { ul: ['katica', 'szitakoto', 'pillango'], repul: ['meh', 'szitakoto', 'pillango'] }, nev: 'Nyár', kep: 'summer',
      bg: [{ f: 'rays', n: 1, r: [0, 0], v: [0, 0] }, { f: 'bokeh', n: 22, r: [6, 26], v: [-0.12, -0.4], sz: ['#ffe9a8', '#fff6d5', '#ffffff'] }], fg: [] },
    autumn: { a: '#c2571a', b: '#e9a23b', c: '#fdf7f0', lakok: { ul: ['mokus', 'mokus', 'sun', 'juharlevel', 'tolgylevel'], repul: [] }, nev: 'Ősz', kep: 'autumn',
      bg: [{ f: 'leaf', n: 7, r: [15, 26], v: [0.45, 1.0], sz: ['#c0392b', '#d35400', '#e67e22', '#b8860b', '#a0522d'] }],
      fg: [{ f: 'leaf', n: 3, r: [32, 46], v: [1, 1.5], sz: ['#c0392b', '#d35400', '#e08a1e'] }] },
    christmas: { a: '#b3202a', b: '#c9a24a', c: '#fbf8f3', lakok: { ul: ['vorosbegy', 'gomb', 'gomb'], repul: ['sufi'] }, nev: 'Karácsony', kep: 'christmas',
      bg: [HO_HAT, HO_KRISTALY, { f: 'bokeh', n: 14, r: [10, 34], v: [0.03, 0.1], sz: ['#ffd98a', '#ffe9b8', '#ffffff'] }], fg: [HO_ELO] },
    mikulas: { a: '#c62828', b: '#e2b04a', c: '#fbf8f3', lakok: { ul: ['mikulassapka', 'mikulassapka', 'gomb'], repul: [] }, nev: 'Mikulás', kep: 'mikulas',
      bg: [HO_HAT, HO_KRISTALY, { f: 'bokeh', n: 10, r: [10, 30], v: [0.03, 0.1], sz: ['#ffd98a', '#ffffff'] }], fg: [HO_ELO] },
    newyear: { a: '#a9821f', b: '#e3c26b', c: '#fcfaf4', tuzijatek: true, lakok: { ul: ['malac', 'lohere'], repul: [] }, nev: 'Szilveszter és újév', kep: 'newyear',
      bg: [{ f: 'glitter', n: 60, r: [1.5, 3.5], v: [0.3, 0.8] }, { f: 'bokeh', n: 16, r: [10, 36], v: [-0.05, -0.15], sz: ['#ffe08a', '#fff1c4'] }], fg: [{ f: 'glitter', n: 14, r: [3, 5], v: [0.8, 1.4] }] },
    valentine: { a: '#be123c', b: '#f48fb1', c: '#fff6f8', lakok: { ul: ['rozsa'], repul: ['galamb'] }, nev: 'Valentin-nap', kep: 'valentine',
      bg: [{ f: 'petal', n: 9, r: [11, 18], v: [0.35, 0.85], kepek: ['p-rozsaszirom'], sz: ['#c2185b', '#d81b60', '#e57399', '#b71c1c'] }, { f: 'bokeh', n: 8, r: [18, 40], v: [-0.05, -0.12], sz: ['#ffd1dc', '#ffffff'] }], fg: [] },
    easter: { a: '#5f9c3c', b: '#e7b93e', c: '#f8fbf2', lakok: { ul: ['nyuszi', 'tojas', 'tojas'], repul: ['pillango'] }, nev: 'Húsvét', kep: 'easter',
      bg: [{ f: 'egg', n: 4, r: [16, 24], v: [0.3, 0.6] }, { f: 'petal', n: 6, r: [9, 14], v: [0.3, 0.8], sz: ['#ffffff', '#fdf3d0', '#fbd3e1'] }, { f: 'bokeh', n: 10, r: [14, 40], v: [-0.05, -0.15], sz: ['#fff6cc', '#ffffff'] }], fg: [{ f: 'egg', n: 2, r: [30, 40], v: [0.6, 0.9] }] },
    march15: { a: '#b22234', b: '#3f7a4b', c: '#fafbfa', lakok: { ul: ['kokarda'], repul: [] }, nev: 'Nemzeti ünnep', kep: 'national',
      bg: [{ f: 'bokeh', n: 14, r: [14, 42], v: [-0.04, -0.12], sz: ['#ffffff', '#f5d0d4', '#d3e8d6'] }], fg: [] },
    halloween: { a: '#c2410c', b: '#7c3aed', c: '#fbf6f1', lakok: { ul: ['tok', 'tok', 'pok', 'gyertya', 'denever-log', 'pokhalo'], repul: ['denever', 'denever', 'denever', 'boszorkany'] }, nev: 'Halloween', kep: 'halloween',
      bg: [{ f: 'leaf', n: 6, r: [15, 24], v: [0.4, 0.95], kepek: ['p-tolgylevel', 'p-bukklevel', 'tolgylevel'], sz: ['#b45309', '#c2410c', '#92400e', '#78350f'] }, { f: 'bokeh', n: 10, r: [12, 34], v: [-0.04, -0.12], sz: ['#ffb067', '#ffd29a'] }], fg: [] },
  };
  // Minden esemény saját képet és saját lényeket kap
  TEMA.mothersday = Object.assign({}, TEMA.spring, { a: '#c2185b', b: '#f48fb1', c: '#fff7fa', nev: 'Anyák napja', kep: 'mothersday',
    lakok: { ul: ['tulipan', 'tulipan', 'gyongyvirag', 'tulipan-2', 'tulipan-3', 'nefelejcs'], repul: ['pillango', 'citromlepke'] } });
  TEMA.pentecost = Object.assign({}, TEMA.spring, { a: '#c0392b', b: '#f4c542', c: '#fffaf5', nev: 'Pünkösd', kep: 'pentecost',
    bg: [{ f: 'petal', n: 9, r: [11, 17], v: [0.35, 0.85], kepek: ['p-rozsaszirom', 'p-cseresznyeszirom'], sz: ['#e75480', '#f7a1c4', '#ffffff'] }, { f: 'bokeh', n: 10, r: [16, 40], v: [-0.05, -0.12], sz: ['#fff3c4', '#ffffff'] }],
    lakok: { ul: ['bazsarozsa', 'rozsa', 'pipacs', 'bodza', 'bazsarozsa-2', 'vadrozsa'], repul: ['galamb', 'pillango'] } });
  TEMA.aug20 = Object.assign({}, TEMA.march15, { nev: 'Augusztus 20.', kep: 'aug20', tartalek: 'summer', tuzijatek: true, tuzSzin: ['#ce2939', '#ffffff', '#4caf50', '#ffd27a'],
    lakok: { ul: ['kenyer', 'kokarda'], repul: [] } });
  TEMA.oct23 = Object.assign({}, TEMA.march15, { nev: 'Október 23.', kep: 'oct23', tartalek: 'autumn', c: '#f9f8f6',
    bg: [{ f: 'leaf', n: 6, r: [15, 24], v: [0.4, 0.9], sz: ['#b45309', '#c2410c', '#a16207'] }, { f: 'bokeh', n: 10, r: [12, 34], v: [-0.04, -0.1], sz: ['#ffd29a', '#ffffff'] }],
    lakok: { ul: ['kokarda', 'gyertya'], repul: [] } });
  TEMA.march15 = Object.assign({}, TEMA.march15, { kep: 'march15' });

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
    // ---- nappal / éjszaka ----
    // nap/hold kapcsoló – a Kell Egy Sofőr / omtg.hu „sky-switch” portja (Ágoston Zoltán)
    '.rcx-sky-hely{position:relative;display:block;width:76px;height:40px;flex-shrink:0}',
    '.rcx-sky-lebeg{position:fixed;right:16px;top:16px;z-index:1000}',
    // animáció ki-be kapcsoló a nappal/éjjel gomb mellett
    '.rcx-mozgas{position:relative;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;flex-shrink:0;margin-right:8px;padding:0;border:1px solid rgba(15,23,42,.12);border-radius:999px;background:rgba(255,255,255,.85);color:#334155;cursor:pointer;transition:background .3s,color .3s,box-shadow .3s;box-shadow:0 2px 8px rgba(15,23,42,.08)}',
    '.rcx-mozgas:hover{box-shadow:0 4px 14px rgba(15,23,42,.16)}',
    '.rcx-mozgas svg{width:20px;height:20px}',
    '.rcx-mozgas .rcx-mozgas-vonal{opacity:0;transition:opacity .25s}',
    '.rcx-mozgas[aria-pressed="false"]{color:#94a3b8}',
    '.rcx-mozgas[aria-pressed="false"] .rcx-mozgas-vonal{opacity:1}',
    '.rcx-mozgas[aria-pressed="true"] .rcx-mozgas-szikra{animation:rcxSzikra 2.4s ease-in-out infinite}',
    '@keyframes rcxSzikra{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.8);opacity:.7}}',
    'html[data-napszak="ejjel"] .rcx-mozgas{background:rgba(15,23,42,.7);border-color:rgba(255,255,255,.18);color:#fde68a}',
    'html[data-napszak="ejjel"] .rcx-mozgas[aria-pressed="false"]{color:#64748b}',
    '.rcx-mozgas-lebeg{position:fixed;left:auto;right:100px;top:16px;z-index:1000}',
    '@media(max-width:420px){.rcx-mozgas{width:32px;height:32px;margin-right:4px}.rcx-mozgas svg{width:16px;height:16px}}',
    'html.rcx-teszt .rcx-mozgas-lebeg{top:auto;bottom:22px;right:168px}',
    'html.rcx-teszt .rcx-sky-lebeg{top:auto;bottom:22px;right:84px}',
    '.rcx-sky{--pad:4px;position:relative;display:block;width:76px;height:40px;padding:0;border:0;border-radius:999px;cursor:pointer;background:transparent}',
    '.rcx-sky:focus-visible{outline:2px solid #f6b139;outline-offset:3px}',
    '.rcx-sky-eg{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;background:linear-gradient(180deg,#4aa6f0 0%,#8fd0ff 48%,#c5e8ff 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),0 8px 22px rgba(20,20,20,.12);transition:background 1.6s ease,box-shadow 1.6s ease}',
    'html[data-napszak=ejjel] .rcx-sky-eg{background:linear-gradient(180deg,#070b16 0%,#141c33 55%,#2a1d3d 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 8px 24px rgba(0,0,0,.45)}',
    '.rcx-sky-eg:before,.rcx-sky-eg:after{content:"";position:absolute;z-index:0;display:block;pointer-events:none;border-radius:999px;background:#fff;box-shadow:7px 2px 0 0 #fff,11px 1px 0 -1px #fff,3px -3px 0 -1px #fff;animation:rcxFelho 38s linear infinite;transition:opacity .5s,visibility .5s}',
    '.rcx-sky-eg:before{width:16px;height:7px;top:5px;left:0;opacity:.92}',
    '.rcx-sky-eg:after{width:13px;height:6px;top:23px;left:3px;opacity:.74;animation-duration:52s;animation-delay:-20s}',
    'html[data-napszak=ejjel] .rcx-sky-eg:before,html[data-napszak=ejjel] .rcx-sky-eg:after,html[data-napszak=ejjel] .rcx-sky-madar{opacity:0;visibility:hidden;animation:none}',
    '@keyframes rcxFelho{from{transform:translateX(-22px)}to{transform:translateX(82px)}}',
    '.rcx-sky-madar{position:absolute;z-index:1;top:7px;left:0;width:12px;height:6px;opacity:.55;animation:rcxMadar 26s linear infinite;transition:opacity .5s,visibility .5s}',
    '.rcx-sky-madar svg{display:block;width:12px;height:6px;overflow:visible}',
    '@keyframes rcxMadar{from{transform:translate(-14px,0)}50%{transform:translate(34px,-2px)}to{transform:translate(80px,1px)}}',
    '.rcx-sky-csillag{position:absolute;inset:0;z-index:1;opacity:0;transition:opacity 2s}',
    'html[data-napszak=ejjel] .rcx-sky-csillag{opacity:1}',
    '.rcx-sky-csillag i{position:absolute;inset:0;animation:rcxPislog 2.8s ease-in-out infinite both}',
    '.rcx-sky-csillag i:nth-child(1){background-image:radial-gradient(1px 1px at 18% 28%,#fff 60%,transparent 61%),radial-gradient(1.2px 1.2px at 84% 58%,#fff 60%,transparent 61%)}',
    '.rcx-sky-csillag i:nth-child(2){animation-delay:.9s;background-image:radial-gradient(1.4px 1.4px at 70% 22%,#fff 60%,transparent 61%),radial-gradient(1px 1px at 28% 78%,#fff 60%,transparent 61%)}',
    '.rcx-sky-csillag i:nth-child(3){animation-delay:1.8s;background-image:radial-gradient(1px 1px at 42% 62%,#ffe9a8 60%,transparent 61%)}',
    '@keyframes rcxPislog{0%,100%{opacity:.55}50%{opacity:1}}',
    '.rcx-sky-izzas{position:absolute;z-index:1;width:28px;height:28px;right:8px;top:6px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.55),transparent 70%);opacity:0;transition:opacity 2s}',
    'html[data-napszak=ejjel] .rcx-sky-izzas{background:radial-gradient(circle,rgba(255,210,70,.75),transparent 70%);opacity:.9}',
    '.rcx-sky-gomb{position:absolute;z-index:3;top:var(--pad);left:var(--pad);width:32px;height:32px;border-radius:50%;transform:translateX(0);transition:transform 1.25s cubic-bezier(.22,1.4,.36,1),background 2s;filter:drop-shadow(0 0 5px rgba(255,214,70,.95)) drop-shadow(0 0 12px rgba(255,180,40,.55)) drop-shadow(0 2px 3px rgba(40,20,0,.28))}',
    'html[data-napszak=ejjel] .rcx-sky-gomb{transform:translateX(36px);background:#1a2340;filter:drop-shadow(0 0 8px rgba(246,177,57,.95)) drop-shadow(0 0 16px rgba(255,200,80,.55))}',
    '.rcx-sky-nap{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fffef8 0 22%,#ffe97a 42%,#ffc107 68%,#ff9800 100%);box-shadow:0 0 0 1px rgba(255,214,90,.55),0 0 8px 2px rgba(255,200,60,.7),0 0 16px 4px rgba(255,170,30,.4);transition:opacity 1.4s,transform 1.25s cubic-bezier(.22,1.2,.36,1)}',
    '.rcx-sky-hold{position:absolute;inset:4px;width:23px;height:23px;margin:auto;opacity:0;transform:rotate(-40deg) scale(.7);transition:opacity 1.4s,transform 1.25s cubic-bezier(.22,1.2,.36,1)}',
    '.rcx-sky-hold svg{display:block;width:23px;height:23px;overflow:visible;filter:drop-shadow(0 0 2px #ffe566) drop-shadow(0 0 5px rgba(246,177,57,.95)) drop-shadow(0 0 9px rgba(255,210,80,.55))}',
    'html[data-napszak=ejjel] .rcx-sky-nap{opacity:0;transform:scale(.55) rotate(40deg)}',
    'html[data-napszak=ejjel] .rcx-sky-hold{opacity:1;transform:rotate(0) scale(1)}',
    '.rcx-sky-tipp{position:absolute;right:calc(100% + 10px);top:20px;transform:translateY(-50%);z-index:60;display:grid;gap:2px;padding:8px 10px;border-radius:10px;border:1px solid rgba(148,163,184,.3);background:rgba(255,255,255,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#0f172a;box-shadow:0 10px 30px -10px rgba(15,23,42,.35);font:500 11.5px/1.35 Inter,system-ui,sans-serif;white-space:nowrap;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .15s,visibility .15s}',
    'html[data-napszak=ejjel] .rcx-sky-tipp{background:rgba(15,23,42,.92);color:#e2e8f0}',
    '.rcx-sky-tipp b{font-weight:700;font-variant-numeric:tabular-nums;margin-left:6px}.rcx-sky-tipp small{color:#64748b;font-size:10px}',
    '.rcx-sky-hely:hover .rcx-sky-tipp,.rcx-sky-hely:focus-within .rcx-sky-tipp{opacity:1;visibility:visible}',
    '@media(prefers-reduced-motion:reduce){.rcx-sky-eg:before,.rcx-sky-eg:after,.rcx-sky-madar,.rcx-sky-csillag i{animation:none}}',
    // átmenet váltáskor
    'html.rcx-valtas .rcx-kep,html.rcx-valtas .rcx-fatyol,html.rcx-valtas body *{transition:background-color 1.6s,color 1.2s,border-color 1.6s,filter 2s,opacity 1.6s!important}',
    '.rcx-kep{transition:opacity .8s,filter 2s}',
    'html[data-napszak=ejjel] .rcx-kep:not(.rcx-sajat-ejjel){filter:brightness(.5) saturate(.75) contrast(1.1) hue-rotate(-10deg)}',
    'html[data-napszak=ejjel] .rcx-fatyol{background:linear-gradient(90deg,rgba(6,10,24,.15) 0,rgba(6,10,24,.45) 8%,rgba(8,12,28,.78) 26%,rgba(8,12,28,.82) 50%,rgba(8,12,28,.78) 74%,rgba(6,10,24,.45) 92%,rgba(6,10,24,.15) 100%)}',
    '@media(max-width:900px){html[data-napszak=ejjel] .rcx-fatyol{background:linear-gradient(180deg,rgba(6,10,24,.4),rgba(8,12,28,.8) 35%,rgba(8,12,28,.86))}}',
    // lámpák: meleg fénykúp a két felső sarokban, váltáskor pislákolva gyúlnak
    '.rcx-lampa{position:fixed;top:-18vh;width:60vw;height:90vh;z-index:-1;pointer-events:none;opacity:0;transition:opacity 1s;background:radial-gradient(closest-side,rgba(255,196,110,.42),rgba(255,170,80,.14) 45%,transparent 75%);mix-blend-mode:screen}',
    '.rcx-lampa0{left:-22vw}.rcx-lampa1{right:-22vw}',
    'html[data-napszak=ejjel] .rcx-lampa{opacity:1;animation:rcxLobog 7s ease-in-out infinite}',
    'html.rcx-valtas[data-napszak=ejjel] .rcx-lampa{animation:rcxGyul 1.8s steps(1) both}',
    'html.rcx-valtas[data-napszak=ejjel] .rcx-lampa1{animation-delay:.45s}',
    '@keyframes rcxGyul{0%{opacity:0}12%{opacity:.8}18%{opacity:.1}30%{opacity:.9}36%{opacity:.25}50%,100%{opacity:1}}',
    '@keyframes rcxLobog{0%,100%{opacity:1}45%{opacity:.88}50%{opacity:.96}}',
    // csillagok éjjel
    '.rcx-csillagok{position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:0;transition:opacity 2s;background-image:radial-gradient(1.2px 1.2px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 28% 8%,#fff,transparent),radial-gradient(1.4px 1.4px at 46% 14%,#fff,transparent),radial-gradient(1px 1px at 64% 6%,#fff,transparent),radial-gradient(1.3px 1.3px at 82% 16%,#fff,transparent),radial-gradient(1px 1px at 92% 30%,#fff,transparent),radial-gradient(1px 1px at 6% 36%,#fff,transparent),radial-gradient(1.2px 1.2px at 38% 28%,#fff,transparent),radial-gradient(1px 1px at 74% 26%,#fff,transparent);animation:rcxCsillag 5s ease-in-out infinite alternate}',
    'html[data-napszak=ejjel] .rcx-csillagok{opacity:.8}',
    '@keyframes rcxCsillag{to{filter:brightness(.55)}}',
    // sötét üveg dobozok, háttérvilágítással (shine-glow)
    'html[data-napszak=ejjel] body{color:#e2e8f0}',
    'html[data-napszak=ejjel] .bg-white.rounded-xl,html[data-napszak=ejjel] .bg-white.rounded-2xl,html[data-napszak=ejjel] .bg-white.rounded-3xl,html[data-napszak=ejjel] .rounded-3xl.bg-white\\/40{background:rgba(15,23,42,.58)!important;border-color:rgba(255,255,255,.12)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 0 1px rgba(255,255,255,.04),0 0 38px -8px color-mix(in srgb,var(--rcx-a) 55%,transparent),0 24px 48px -18px rgba(0,0,0,.6)!important}',
    'html[data-napszak=ejjel] .bg-white\\/80,html[data-napszak=ejjel] .bg-white\\/90,html[data-napszak=ejjel] .bg-white\\/95,html[data-napszak=ejjel] .bg-white{background-color:rgba(15,23,42,.62)!important}',
    'html[data-napszak=ejjel] .bg-slate-50,html[data-napszak=ejjel] .bg-slate-100{background-color:rgba(30,41,59,.55)!important}',
    'html[data-napszak=ejjel] .text-slate-900,html[data-napszak=ejjel] .text-slate-800{color:#f1f5f9!important}',
    'html[data-napszak=ejjel] .text-slate-700,html[data-napszak=ejjel] .text-slate-600{color:#cbd5e1!important}',
    'html[data-napszak=ejjel] .text-slate-500,html[data-napszak=ejjel] .text-slate-400{color:#94a3b8!important}',
    'html[data-napszak=ejjel] [class*=border-slate-1],html[data-napszak=ejjel] [class*=border-slate-2]{border-color:rgba(255,255,255,.12)!important}',
    // mobil menü: éjjel is tömör, jól elváló panel
    'html[data-napszak=ejjel] .rcx-mmenu{background:#0f172a;border-color:rgba(255,255,255,.16);box-shadow:0 24px 60px -12px rgba(0,0,0,.8)}',
    'html[data-napszak=ejjel] .rcx-mmenu-pont{color:#f1f5f9;border-color:rgba(255,255,255,.08)}',
    'html[data-napszak=ejjel] .rcx-mmenu-pont:active,html[data-napszak=ejjel] .rcx-mmenu-pont:hover{background:#1e293b}',
    'html[data-napszak=ejjel] .rcx-mmenu-also{background:#111c33;border-color:rgba(255,255,255,.1)}',
    'html[data-napszak=ejjel] .rcx-mmenu-csempe{background:#1e293b;border-color:rgba(255,255,255,.14)}',
    'html[data-napszak=ejjel] .rcx-mmenu-csempe span{color:#e2e8f0}',
    'html[data-napszak=ejjel] #menu-gomb{background:#1e293b!important;border-color:rgba(255,255,255,.22)!important;color:#f1f5f9!important}',
    'html.rcx-menu-nyitva .rcx-anim,html.rcx-menu-nyitva .rcx-lako,html.rcx-menu-nyitva .rcx-repulo,html.rcx-menu-nyitva .rcx-lakoreteg{visibility:hidden!important}',
    'html[data-napszak=ejjel] header.sticky{background:rgba(8,12,28,.7)!important;border-color:rgba(255,255,255,.08)!important}',
    // a sötét logó éjjel világos üveglapot kap, hogy olvasható maradjon
    'html[data-napszak=ejjel] header img[src*="original-company-logo"]{background:rgba(255,255,255,.88);border-radius:14px;padding:4px 10px;box-shadow:0 0 22px -6px rgba(255,255,255,.5)}',
    'html[data-napszak=ejjel] .rcx-udv{background:rgba(15,23,42,.85);color:#f1f5f9}',
    // fénycsík végigsöpör a dobozokon éjjel (a .rcx-feny réteget a ui.js adja)
    'html[data-napszak=ejjel] .rcx-feny{opacity:1;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.10) 48%,rgba(255,255,255,.02) 56%,transparent 65%) no-repeat;background-size:250% 100%;animation:rcxSopor 7s ease-in-out infinite;mix-blend-mode:screen}',
    'html[data-napszak=ejjel] .rcx-3d.rcx-3d-aktiv .rcx-feny{animation:none;background:radial-gradient(500px circle at var(--fx,50%) var(--fy,0%),color-mix(in srgb,var(--rcx-a) 35%,transparent),transparent 45%)}',
    '@keyframes rcxSopor{0%{background-position:160% 0}55%,100%{background-position:-60% 0}}',
    // díszek (képek)
    '.rcx-deko-host{position:relative}',
    '.rcx-deko{position:absolute;pointer-events:none;z-index:3;filter:drop-shadow(0 6px 8px rgba(15,23,42,.25))}',
    '.rcx-balfent{top:-30px;left:-22px;width:92px;transform:rotate(-14deg)}',
    '.rcx-jobbfent{top:-22px;right:-14px;width:78px}',
    '.rcx-anim{position:fixed;inset:0;pointer-events:none}',
    // élő réteg: telepedő és átrepülő lények
    '.rcx-lakoreteg{position:absolute;left:0;top:0;width:100%;height:0;overflow:visible;pointer-events:none}',
    '.rcx-lako{position:absolute;z-index:7;pointer-events:none;transform-origin:50% 100%;will-change:transform;filter:drop-shadow(0 4px 5px rgba(15,23,42,.25))}',
    '.rcx-utazo{left:0;top:0}',
    '.rcx-lako img{display:block;width:100%;height:100%;transform-origin:50% 100%;user-select:none}',
    '.rcx-inga{transform-origin:50% 0;display:flex;flex-direction:column;align-items:center}',
    '.rcx-inga img{transform-origin:50% 0;height:auto}',
    '.rcx-szal{display:block;width:1.5px;background:linear-gradient(#8a6d3b,#c9a24a);border-radius:1px}',
    '.rcx-selyem{width:1px;background:rgba(255,255,255,.75);box-shadow:0 0 1px rgba(0,0,0,.35)}',
    '.rcx-ablak{overflow:hidden;filter:none;transform:none}',
    '.rcx-futotest{position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 4px 5px rgba(15,23,42,.25))}',
    '.rcx-futotest img{display:block;width:100%;height:100%}',
    '.rcx-repulo{position:fixed;left:0;top:0;pointer-events:none;will-change:transform;transform-origin:50% 50%}',
    '.rcx-repulo img{display:block;width:100%;height:100%;transform-origin:50% 50%}',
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
    '@media(prefers-reduced-motion:reduce){.rcx-anim,.rcx-lako,.rcx-repulo{display:none}.rcx-kep{animation:none}}',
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
  // Valódi fotós részecskék (kivágott sprite-ok): levél, szirom, tojás. Ha a kép még nem töltött be,
  // a levél és a szirom vektoros tartalékrajzzal jelenik meg, a tojás kimarad.
  var FOTO = {
    leaf: ['p-nyirlevel', 'p-juharlevel', 'p-tolgylevel', 'p-bukklevel'],
    petal: ['p-cseresznyeszirom'],
    egg: ['p-tojas-kek', 'p-tojas-sarga', 'tojas'],
  };
  var FOTO_KEP = {};
  function fotoKep(nev) {
    if (!FOTO_KEP[nev]) { var i = new Image(); i.decoding = 'async'; i.src = ALAP + 'assets/img/season/lako-' + nev + '.webp'; FOTO_KEP[nev] = i; }
    return FOTO_KEP[nev];
  }
  function fotoRajz(x, p, szel) {
    var k = p.foto && fotoKep(p.foto);
    if (!k || !k.complete || !k.naturalWidth) return false;
    var w = szel, h = w * k.naturalHeight / k.naturalWidth;
    x.drawImage(k, -w / 2, -h / 2, w, h); return true;
  }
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
      kep: d.f === 'flake' ? kristalyRajz(meret) : null,
      foto: FOTO[d.f] ? valaszt(d.kepek || FOTO[d.f]) : null,
    };
  }
  // Egyedi hókristály: hatszoros szimmetria, véletlen dendrit-ágakkal és lemezzel,
  // jégkék peremmel és fehér maggal, előre megrajzolva egy saját vászonra (nincs két egyforma)
  function kristalyRajz(r) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), m = Math.ceil(r * 2 + 8);
    var c = document.createElement('canvas'); c.width = c.height = m * dpr;
    var x = c.getContext('2d'); x.scale(dpr, dpr); x.translate(m / 2, m / 2);
    var agak = [], db = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < db; i++) agak.push({ t: 0.25 + Math.random() * 0.6, h: (0.18 + Math.random() * 0.32), al: Math.random() < 0.45 });
    var lemez = Math.random() < 0.55 ? r * (0.12 + Math.random() * 0.2) : 0;
    var vas = Math.max(0.8, r / 11), szog = Math.PI / 3 * (0.85 + Math.random() * 0.3) / 1;
    function kar() {
      x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r);
      agak.forEach(function (a) {
        var y = -r * a.t, h = r * a.h * (1.15 - a.t * 0.6);
        [-1, 1].forEach(function (o) {
          var ex = Math.sin(szog) * h * o, ey = y - Math.cos(szog) * h;
          x.moveTo(0, y); x.lineTo(ex, ey);
          if (a.al) { var mx = ex * 0.55, my = y + (ey - y) * 0.55; x.moveTo(mx, my); x.lineTo(mx + Math.sin(szog) * h * 0.3 * o * 0.2, my - h * 0.3); }
        });
      });
    }
    function rajzol(szin, w, arnyek) {
      x.save(); x.strokeStyle = szin; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round';
      if (arnyek) { x.shadowColor = arnyek; x.shadowBlur = r / 5; }
      for (var k = 0; k < 6; k++) { x.save(); x.rotate(k * Math.PI / 3); kar(); x.stroke(); x.restore(); }
      if (lemez) { x.beginPath(); for (var j = 0; j < 6; j++) { var sz = j * Math.PI / 3; x[j ? 'lineTo' : 'moveTo'](Math.sin(sz) * lemez, -Math.cos(sz) * lemez); } x.closePath(); x.stroke(); }
      x.restore();
    }
    rajzol('rgba(120,160,210,.55)', vas * 2.4, 'rgba(70,110,170,.45)'); // jégkék perem, látszik világos háttéren is
    rajzol('rgba(255,255,255,.95)', vas, 'rgba(255,255,255,.9)');        // fehér, csillogó mag
    if (lemez) { x.fillStyle = 'rgba(230,242,255,.35)'; x.beginPath(); for (var j2 = 0; j2 < 6; j2++) { var s2 = j2 * Math.PI / 3; x[j2 ? 'lineTo' : 'moveTo'](Math.sin(s2) * lemez, -Math.cos(s2) * lemez); } x.fill(); }
    return { c: c, m: m };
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
      case 'flake': // lassan forgó, billegő egyedi kristály
        x.rotate(p.rot); x.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(p.flip)));
        x.globalAlpha = Math.min(1, p.alfa + 0.15);
        x.drawImage(p.kep.c, -p.kep.m / 2, -p.kep.m / 2, p.kep.m, p.kep.m); break;
      case 'leaf':
        x.rotate(p.rot); x.scale(0.35 + 0.65 * Math.abs(Math.cos(p.flip)), 1);
        x.shadowColor = 'rgba(0,0,0,.22)'; x.shadowBlur = 6; x.shadowOffsetY = 4;
        if (!fotoRajz(x, p, p.r * 2.6)) level(x, p.r, p.szin); break;
      case 'petal':
        x.rotate(p.rot); x.scale(0.3 + 0.7 * Math.abs(Math.cos(p.flip)), 1);
        x.shadowColor = 'rgba(0,0,0,.14)'; x.shadowBlur = 4; x.shadowOffsetY = 2;
        if (!fotoRajz(x, p, p.r * 2.2)) szirom(x, p.r, p.szin); break;
      case 'egg': // húsvéti tojás: lassan imbolyogva hull
        x.rotate(Math.sin(p.rot) * 0.5);
        x.shadowColor = 'rgba(0,0,0,.2)'; x.shadowBlur = 6; x.shadowOffsetY = 4;
        fotoRajz(x, p, p.r * 1.7); break;
    }
    x.restore();
  }
  Reteg.prototype.lepes = function (W, H, ido) {
    var x = this.x; x.clearRect(0, 0, W, H);
    for (var i = 0; i < this.p.length; i++) {
      var p = this.p[i];
      if (p.f === 'rays') { rajz(x, p, W, H, ido); continue; }
      p.fazis += p.fs; p.rot += p.vr; p.flip += p.vf;
      var leng = p.f === 'snow' || p.f === 'bokeh' ? 0.3 : p.f === 'flake' ? 0.6 : p.f === 'glitter' ? 0.5 : p.f === 'egg' ? 0.5 : 1.2;
      p.x += p.vx + Math.sin(p.fazis) * leng;
      p.y += p.vy;
      if (p.y > H + 50 || p.y < -60 || p.x < -70 || p.x > W + 70) this.p[i] = uj(p.d, W, H, false);
      rajz(x, this.p[i], W, H, ido);
    }
  };
  /* ------------------------------------------------------ tűzijáték -- */
  // Valószerű tűzijáték a háttérben: felszálló rakéta, majd gravitációval hulló, halványuló szikrák
  var TUZ_SZINEK = ['#ffd27a', '#ff6b6b', '#ffffff', '#7ad0ff', '#b98bff', '#ffe4a0', '#7dffb0'];
  function Tuzijatek() { this.raketak = []; this.szikrak = []; this.kov = 0; }
  Tuzijatek.prototype.lepes = function (x, W, H, ido, szinek) {
    if (ido > this.kov) {
      this.kov = ido + rnd(700, 1900);
      this.raketak.push({ x: rnd(W * 0.12, W * 0.88), y: H + 10, vy: -rnd(7.5, 10.5), vx: rnd(-0.6, 0.6), cel: rnd(H * 0.12, H * 0.42), szin: valaszt(szinek || TUZ_SZINEK) });
    }
    x.save(); x.shadowBlur = 6;
    for (var i = this.raketak.length - 1; i >= 0; i--) {
      var r = this.raketak[i];
      r.x += r.vx; r.y += r.vy; r.vy += 0.08;
      x.strokeStyle = 'rgba(255,220,160,.7)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(r.x, r.y); x.lineTo(r.x - r.vx * 4, r.y - r.vy * 4); x.stroke();
      if (r.y <= r.cel || r.vy >= -1) {
        var db = Math.round(rnd(70, 120)), ero = rnd(2.6, 4.2), ketszin = Math.random() < 0.4 ? valaszt(TUZ_SZINEK) : r.szin;
        for (var k = 0; k < db; k++) {
          var sz = rnd(0, 6.283), v = ero * Math.sqrt(Math.random());
          this.szikrak.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: Math.cos(sz) * v, vy: Math.sin(sz) * v, elet: 1, fogy: rnd(0.009, 0.016), szin: k % 3 ? r.szin : ketszin, csill: Math.random() < 0.3 });
        }
        this.raketak.splice(i, 1);
      }
    }
    for (var j = this.szikrak.length - 1; j >= 0; j--) {
      var s = this.szikrak[j];
      s.px = s.x; s.py = s.y; s.vx *= 0.985; s.vy = s.vy * 0.985 + 0.035; s.x += s.vx; s.y += s.vy; s.elet -= s.fogy;
      if (s.elet <= 0) { this.szikrak.splice(j, 1); continue; }
      var a = s.elet * (s.csill ? (0.5 + 0.5 * Math.sin(ido / 40 + j)) : 1);
      x.strokeStyle = hexRgba(s.szin, a); x.shadowColor = hexRgba(s.szin, a); x.lineWidth = 2;
      x.beginPath(); x.moveTo(s.px - s.vx * 2, s.py - s.vy * 2); x.lineTo(s.x, s.y); x.stroke();
    }
    x.restore();
  };

  /* --------------------------------------- élő réteg: lények, tárgyak -- */
  // Kivágott, átlátszó hátterű valószerű képek (assets/img/season/lako-*.webp).
  // ul: kártya tetejére, sarkára vagy gombra telepszik, majd továbbáll;
  // repul: az egész oldalon átrepül, közeledve (a kártyák előtt) és távolodva (mögöttük).
  // mozg: 'szarny' = szárnycsapás (vízszintes összenyomás), 'bolint' = billegés, 'lebeg' = lassú himbálózás
  /* ------------------------------------------- élő réteg: valószerű lények -- */
  // Minden lény egy dokumentum-koordinátás rétegen él (nem a dobozok belsejében), így soha nem vágja le
  // a doboz kerete, és mindig a doboz PEREMÉN kívül ül / lóg / szalad.
  // tip: ul = madár, rovar, állat ül a doboz tetején | targy = tárgy, virág a tetején | sarok = sapka a doboz sarkán
  //      log = a doboz alján madzagon lóg és leng | futo = a doboz mögül előbukkan, végigszalad a tetején, visszabújik
  // repul: lepke = felülnézeti szárnycsukás | madar = oldalnézeti szárnycsapás | rovar = zümmögő, cikázó
  // irany: a fotó merre néz (1 = jobbra, -1 = balra)
  var LAKO = {
    vorosbegy: { w: 60, tip: 'ul', madar: 1, repul: 'madar', csapas: 4.6, kell: ['-r1', '-r2'] }, sufi: { w: 58, tip: 'ul', madar: 1, repul: 'madar', csapas: 4.2, kell: ['-r1', '-r2'] }, cinege: { w: 52, tip: 'ul', madar: 1, repul: 'madar', csapas: 5, kell: ['-r1', '-r2'] },
    katica: { w: 38, tip: 'ul', maszik: 1, kell: ['-r1', '-r2'] }, pillango: { w: 58, tip: 'ul', repul: 'lepke' }, citromlepke: { w: 52, tip: 'ul', repul: 'lepke' },
    meh: { w: 36, tip: 'ul', repul: 'rovar', kell: ['-r1', '-r2'] }, szitakoto: { w: 76, tip: 'ul', repul: 'rovar', kell: ['-r1', '-r2'] },
    mokus: { w: 92, tip: 'futo', seb: 300, ugras: 12, kocka: 1, kell: ['-f1', '-f2'] }, sun: { w: 66, tip: 'futo', seb: 48, ugras: 1.2, kocka: 1 },
    nyuszi: { w: 104, tip: 'futo', seb: 220, ugras: 16, kocka: 1 }, malac: { w: 58, tip: 'targy' }, lohere: { w: 38, tip: 'targy', ring: 1 },
    tojas: { w: 34, tip: 'targy' }, mikulassapka: { w: 78, tip: 'sarok', par: 'csizma' }, csizma: { w: 40, tip: 'log' },
    gomb: { w: 34, tip: 'log' }, rozsa: { w: 54, tip: 'virag', szinek: [0, -18, 300] }, tulipan: { w: 40, tip: 'virag', szinek: [0, 35, 55, 300, 320, 270, 200] },
    gyongyvirag: { w: 50, tip: 'virag' }, bazsarozsa: { w: 60, tip: 'virag', szinek: [0, -20, 20, 330] }, kokarda: { w: 44, tip: 'log' },
    kenyer: { w: 66, tip: 'targy' }, gyertya: { w: 30, tip: 'targy' }, tok: { w: 62, tip: 'targy' }, pok: { w: 30, tip: 'log', fonal: 1 },
    juharlevel: { w: 44, tip: 'targy', level: 1 }, tolgylevel: { w: 40, tip: 'targy', level: 1 },
    galamb: { w: 84, repul: 'madar', csapas: 3.2, kell: ['-r1', '-r2'] }, denever: { w: 66, repul: 'madar', csapas: 5.5, kell: ['-r1', '-r2'] },
    // fejjel lefelé lógó denevér a kártya alján, sűrű pókháló két doboz között (képek a következő generálásból)
    'denever-log': { w: 46, tip: 'fejjel' }, pokhalo: { w: 150, tip: 'halo' },
    'tulipan-2': { w: 42, tip: 'virag', szinek: [0, 40, 300] }, 'tulipan-3': { w: 44, tip: 'virag', szinek: [0, 330, 30] }, nefelejcs: { w: 46, tip: 'virag' },
    pipacs: { w: 46, tip: 'virag' }, bodza: { w: 56, tip: 'virag' }, 'bazsarozsa-2': { w: 58, tip: 'virag', szinek: [0, 20] }, vadrozsa: { w: 48, tip: 'virag', szinek: [0, -15] },
    boszorkany: { w: 120, repul: 'sepru' },
  };
  function lakoUrl(nev) { return ALAP + 'assets/img/season/lako-' + nev + '.webp'; }
  var LAKO_OK = {}, LAKO_KEP = {}; // betöltött képek – a hiányzókat kihagyjuk
  function lakoBetolt(nevek) {
    nevek.forEach(function (n) {
      if (LAKO_OK[n] !== undefined || !LAKO[n]) return;
      LAKO_OK[n] = false;
      var i = new Image(); i.onload = function () { LAKO_OK[n] = true; }; i.src = lakoUrl(n); LAKO_KEP[n] = i;
      if (LAKO[n].par) lakoBetolt([LAKO[n].par]);
      var extra = (LAKO[n].madar || LAKO[n].kell ? ['-r1', '-r2'] : []).concat(LAKO[n].kocka ? ['-f1', '-f2'] : []);
      extra.forEach(function (x) { var j = new Image(); j.onload = function () { LAKO_OK[n + x] = true; }; j.src = lakoUrl(n + x); });
    });
  }
  // a „kell” képkockák (pl. szárnycsapás, oldalnézet) nélkül a lény inkább nem jelenik meg, mint hogy élettelen legyen
  function elerheto(lista) { return (lista || []).filter(function (n) { return LAKO_OK[n] && LAKO[n] && (LAKO[n].kell || []).every(function (k) { return LAKO_OK[n + k]; }); }); }
  function arany(nev) { var k = LAKO_KEP[nev]; return k && k.naturalWidth ? k.naturalHeight / k.naturalWidth : 1; }

  // segédek: simítás, véletlen, animáció
  function konnyit(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } // ease-in-out
  function kiFut(t) { return 1 - Math.pow(1 - t, 3); }                                      // ease-out
  function rugo(t) { var c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); } // enyhe túllendülés
  function lejatsz(ms, lep, kesz) {
    var t0 = performance.now();
    (function k(most) { var p = Math.min(1, (most - t0) / ms); lep(p); if (p < 1) requestAnimationFrame(k); else if (kesz) kesz(); })(t0);
  }
  // sima „zaj”: három, nem összemérhető frekvenciájú szinusz összege
  function zaj(t, f) { return Math.sin(t * f[0] + f[3]) * 0.55 + Math.sin(t * f[1] + f[4]) * 0.3 + Math.sin(t * f[2] + f[5]) * 0.15; }
  function zajMag() { return [rnd(0.2, 0.45), rnd(0.6, 1.1), rnd(1.4, 2.3), rnd(0, 6.28), rnd(0, 6.28), rnd(0, 6.28)]; }

  var reteg = null;
  function lakoReteg() {
    if (!reteg || !reteg.isConnected) { reteg = document.createElement('div'); reteg.className = 'rcx-lakoreteg'; reteg.setAttribute('aria-hidden', 'true'); document.body.appendChild(reteg); }
    return reteg;
  }
  function dokRect(el) { var r = el.getBoundingClientRect(); return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height, vt: r.top, vb: r.bottom }; }
  function kepElem(nev, w) {
    var img = document.createElement('img'); img.src = lakoUrl(nev); img.alt = ''; img.draggable = false;
    img.style.width = w + 'px'; img.style.height = Math.round(w * arany(nev)) + 'px'; return img;
  }

  var lakoIdo = null, repuloIdo = null, aktivLakok = null, foglalt = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  var CEL_UL = CEL + ', a.rounded-full, button.rounded-full, a.rounded-xl, a.rounded-2xl';
  function lathatoCelok(min) {
    var vh = window.innerHeight, vw = window.innerWidth;
    return Array.prototype.filter.call(document.querySelectorAll(CEL_UL), function (el) {
      if (el.closest('.rcx-valto,.rcx-udv,header,.rcx-3d') || (foglalt && foglalt.has(el))) return false;
      var r = el.getBoundingClientRect();
      return r.width > (min || 60) && r.top > 110 && r.top < vh - 80 && r.left >= 4 && r.right <= vw - 4;
    });
  }
  function lefoglal(el, ms) { if (foglalt) { foglalt.add(el); setTimeout(function () { foglalt.delete(el); }, ms); } }

  // Ülő lény útja: a képernyő széléről érkezik, előbb a HÁTTÉRKÉPEN pihen meg (a kép szélén, ahol ágak,
  // növények látszanak: kisebb, távolabbi, a dobozok mögött), onnan átrepül egy dobozra, a felső peremén ül
  // (biccent, fordul, ugrik), végül visszarepül a háttérbe – ugyanarra vagy a másik oldalra –, és onnan el.
  // A repülő képkockák (lako-<név>-r1/-r2.webp) ha vannak, szárnycsapáshoz cserélődnek; ha nincsenek, nyújtással csapkod.
  function hatterPont(oldal) {
    var W = window.innerWidth, H = window.innerHeight;
    if (W < 1100) return null; // keskeny képernyőn nincs szabad háttérsáv
    return { x: window.scrollX + (oldal < 0 ? rnd(0.025, 0.075) * W : W - rnd(0.025, 0.075) * W), y: window.scrollY + rnd(0.32, 0.78) * H };
  }
  function ul(el, nev) {
    var d = LAKO[nev], W = window.innerWidth, H = window.innerHeight, mobil = W < 700;
    var w = Math.round(d.w * (mobil ? 0.8 : 1) * rnd(0.92, 1.08)), h = Math.round(w * arany(nev));
    var r = dokRect(el), cel = { x: r.x + rnd(0.15, 0.85) * r.w, y: r.y + 2 };
    var doboz = document.createElement('div'); doboz.className = 'rcx-lako rcx-utazo';
    doboz.style.width = w + 'px'; doboz.style.height = h + 'px';
    var img = kepElem(nev, w); doboz.appendChild(img); lakoReteg().appendChild(doboz);
    var kepek = [lakoUrl(nev)], r1 = LAKO_OK[nev + '-r1'], r2 = LAKO_OK[nev + '-r2'];
    var szarnyas = d.madar || d.repul || d.maszik, lepke = d.repul === 'lepke';
    var S = { x: 0, y: 0, sk: 1, rot: 0, sx: 1, sy: 1, irany: 1, alfa: 0, tav: 0 };
    function rajzol() {
      doboz.style.transform = 'translate(' + (S.x - w / 2).toFixed(1) + 'px,' + (S.y - h).toFixed(1) + 'px) scale(' + S.sk.toFixed(3) + ') rotate(' + S.rot.toFixed(2) + 'deg)';
      img.style.transform = 'scale(' + (S.irany * (d.irany || 1) * S.sx).toFixed(3) + ',' + S.sy.toFixed(3) + ')';
      doboz.style.opacity = S.alfa.toFixed(2);
      doboz.style.zIndex = S.tav > 0.5 ? -1 : 7;                       // távol: a dobozok mögött
      doboz.style.filter = 'blur(' + (S.tav * 0.7).toFixed(2) + 'px) drop-shadow(0 4px 5px rgba(15,23,42,' + (0.25 - S.tav * 0.12).toFixed(2) + '))';
    }
    function repulKep(van) { // repülő képkockák váltása, ha elérhetők
      if (!(r1 && r2)) return;
      img.src = van ? lakoUrl(nev + '-r1') : kepek[0];
    }
    // egy repülési szakasz: ívelt pálya (felfelé domborodó), szárnycsapás, a menetirányba néz
    function repul(hova, ms, sk1, tav1, kesz) {
      var x0 = S.x, y0 = S.y, sk0 = S.sk, tav0 = S.tav, ivm = Math.min(160, Math.hypot(hova.x - x0, hova.y - y0) * 0.35);
      S.irany = hova.x >= x0 ? 1 : -1; repulKep(true);
      var csapF = lepke ? 6 : d.maszik ? 7 : (d.csapas || 5);
      lejatsz(ms, function (p) {
        var e = konnyit(p);
        S.x = x0 + (hova.x - x0) * e; S.y = y0 + (hova.y - y0) * e - Math.sin(e * Math.PI) * ivm;
        S.sk = sk0 + (sk1 - sk0) * e; S.tav = tav0 + (tav1 - tav0) * e;
        var fz = p * ms / 1000 * csapF * 6.28, erosseg = Math.min(1, Math.sin(p * Math.PI) * 3);
        if (r1 && r2) img.src = lakoUrl(nev + (Math.sin(fz) > 0 ? '-r1' : '-r2'));
        else if (lepke) S.sx = 1 - Math.abs(Math.sin(fz)) * 0.62 * erosseg;
        else if (szarnyas) { S.sy = 1 - Math.abs(Math.sin(fz)) * 0.15 * erosseg; S.sx = 1 + Math.abs(Math.sin(fz)) * 0.04 * erosseg; }
        S.rot = -S.irany * (hova.y < y0 ? 10 : 4) * Math.sin(p * Math.PI);
        rajzol();
      }, function () {
        S.sx = S.sy = 1; S.rot = 0; repulKep(false); rajzol();
        lejatsz(240, function (p) { S.sy = 1 - Math.sin(p * Math.PI) * 0.06; rajzol(); }, kesz); // leszállás: kis rugózás
      });
    }
    var el2 = false;
    function teendo() { // nyugalmi viselkedés a doboz peremén
      if (!el2 || !doboz.isConnected) return;
      var v = Math.random();
      if (d.maszik) {
        var c = Math.max(r.x + w * 0.4, Math.min(r.x + r.w - w * 0.4, S.x + rnd(-60, 60))), a0 = S.x; S.irany = c > a0 ? 1 : -1;
        lejatsz(Math.abs(c - a0) * 45 + 300, function (p) { S.x = a0 + (c - a0) * konnyit(p); S.rot = Math.sin(p * 40) * 2; rajzol(); }, function () { setTimeout(teendo, rnd(800, 2200)); });
      } else if (v < 0.35) {
        lejatsz(520, function (p) { S.rot = S.irany * Math.sin(p * Math.PI) * (d.madar ? 14 : 5); rajzol(); }, function () { setTimeout(teendo, rnd(1200, 3200)); });
      } else if (v < 0.55) {
        var k0 = S.irany; lejatsz(240, function (p) { S.sx = Math.max(0.02, Math.abs(Math.cos(p * Math.PI))); if (p > 0.5) S.irany = -k0; rajzol(); }, function () { S.sx = 1; rajzol(); setTimeout(teendo, rnd(1000, 2600)); });
      } else if (v < 0.8 && d.madar) {
        var a1 = S.x, c2 = Math.max(r.x + w * 0.4, Math.min(r.x + r.w - w * 0.4, a1 + S.irany * rnd(14, 34)));
        lejatsz(380, function (p) { S.x = a1 + (c2 - a1) * p; S.y = cel.y - Math.sin(p * Math.PI) * 12; rajzol(); }, function () { S.y = cel.y; rajzol(); setTimeout(teendo, rnd(900, 2400)); });
      } else setTimeout(teendo, rnd(900, 2200));
    }
    // az út: képernyő széle → háttér (ág, növény) → doboz → háttér → el
    var oldal = Math.random() < 0.5 ? -1 : 1, hp = hatterPont(oldal);
    S.x = window.scrollX + (oldal < 0 ? -w : W + w); S.y = window.scrollY + rnd(0.15, 0.5) * H; S.sk = 0.55; S.tav = 1; S.alfa = 1; rajzol();
    lefoglal(el, 26000);
    function dobozra() {
      repul(cel, rnd(1500, 2100), 1, 0, function () {
        el2 = true; setTimeout(teendo, rnd(700, 1500));
        setTimeout(function () {
          el2 = false;
          var vissza = Math.random() < 0.5 ? oldal : -oldal, hp2 = hatterPont(vissza);
          var kifele = function () { repul({ x: window.scrollX + (vissza < 0 ? -w * 2 : W + w * 2), y: S.y - rnd(80, 200) }, rnd(1400, 2000), 0.5, 1, function () { doboz.remove(); }); };
          if (hp2) repul(hp2, rnd(1500, 2100), 0.6, 1, function () { setTimeout(kifele, rnd(1200, 2600)); });
          else kifele();
        }, rnd(6000, 10000));
      });
    }
    if (hp) repul(hp, rnd(1400, 2000), 0.6, 1, function () { setTimeout(dobozra, rnd(1400, 3000)); });
    else dobozra();
  }

  // Tárgy a doboz tetején: fentről leereszkedik, enyhén lerugózik; virág lassan ring a szélben,
  // falevél imbolyogva hull le és megpihen.
  function targy(el, nev) {
    var d = LAKO[nev], mobil = window.innerWidth < 700, w = Math.round(d.w * (mobil ? 0.8 : 1) * rnd(0.92, 1.08)), h = Math.round(w * arany(nev));
    var r = dokRect(el), x = r.x + rnd(0.1, 0.9) * r.w, y = r.y + 3;
    var doboz = document.createElement('div'); doboz.className = 'rcx-lako';
    doboz.style.cssText += 'left:' + (x - w / 2) + 'px;top:' + (y - h) + 'px;width:' + w + 'px;height:' + h + 'px';
    var img = kepElem(nev, w); doboz.appendChild(img); lakoReteg().appendChild(doboz);
    var tk = Math.random() < 0.5 ? -1 : 1; img.style.transform = 'scaleX(' + tk + ')';
    var vege = d.level ? rnd(-70, 70) : rnd(-4, 4), mag = mag = rnd(140, 220), fazis = rnd(0, 6.28), elet = true;
    lejatsz(d.level ? 2600 : 900, function (p) {
      var dy = d.level ? -mag * (1 - p) : -mag * (1 - rugo(p));
      var dx = d.level ? Math.sin(p * 9 + fazis) * 26 * (1 - p) : 0;
      var rot = d.level ? vege * p + Math.sin(p * 9 + fazis) * 30 * (1 - p) : vege;
      doboz.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg)';
      doboz.style.opacity = Math.min(1, p * 3).toFixed(2);
    }, function () {
      if (!d.ring) return;
      var t0 = performance.now(), mag2 = zajMag();
      (function ring(most) { // szélben ringás a tő körül
        if (!elet || !doboz.isConnected) return;
        doboz.style.transform = 'rotate(' + (vege + zaj((most - t0) / 1000, mag2) * 4).toFixed(2) + 'deg)';
        requestAnimationFrame(ring);
      })(t0);
    });
    lefoglal(el, 16000);
    setTimeout(function () { elet = false; lejatsz(900, function (p) { doboz.style.opacity = (1 - p).toFixed(2); }, function () { doboz.remove(); }); }, rnd(9000, 15000));
  }

  // Lógó tárgy: a doboz alsó peremére kötött madzagon lóg, és ingaként leng (széllökésekkel).
  // A pók selyemszálon leereszkedik, majd visszamászik.
  function log(el, nev, oldal) {
    var d = LAKO[nev], mobil = window.innerWidth < 700, w = Math.round(d.w * (mobil ? 0.8 : 1) * rnd(0.92, 1.08)), h = Math.round(w * arany(nev));
    var r = dokRect(el), x = oldal != null ? r.x + (oldal < 0 ? 0.14 : 0.86) * r.w : r.x + rnd(0.15, 0.85) * r.w, y = r.y + r.h - 2;
    var L = d.fonal ? rnd(50, 90) : rnd(10, 22);
    var inga = document.createElement('div'); inga.className = 'rcx-lako rcx-inga';
    inga.style.cssText += 'left:' + (x - w / 2) + 'px;top:' + y + 'px;width:' + w + 'px';
    var szal = document.createElement('span'); szal.className = 'rcx-szal' + (d.fonal ? ' rcx-selyem' : ''); szal.style.height = L + 'px';
    var img = kepElem(nev, w); inga.appendChild(szal); inga.appendChild(img); lakoReteg().appendChild(inga);
    var t0 = performance.now(), A = rnd(10, 16), elet = true, k = rnd(2.2, 3), fazis = 0, kov = t0 + rnd(3000, 6000);
    (function leng(most) {
      if (!elet || !inga.isConnected) return;
      var t = (most - t0) / 1000;
      if (most > kov) { A = Math.min(16, A + rnd(4, 9)); kov = most + rnd(3000, 7000); } // széllökés
      A *= 0.996; fazis += k / 60;
      var szog = A * Math.sin(fazis);
      var ls = d.fonal ? L * (0.15 + 0.85 * (0.5 - 0.5 * Math.cos(Math.min(1, t / 3) * Math.PI))) : L;
      szal.style.height = ls.toFixed(1) + 'px';
      inga.style.transform = 'rotate(' + szog.toFixed(2) + 'deg)';
      inga.style.opacity = Math.min(1, t * 2).toFixed(2);
      requestAnimationFrame(leng);
    })(t0);
    lefoglal(el, 16000);
    setTimeout(function () { elet = false; lejatsz(800, function (p) { inga.style.opacity = (1 - p).toFixed(2); }, function () { inga.remove(); }); }, rnd(10000, 16000));
    return inga;
  }

  // Virág: nem pottyan, hanem a doboz pereméből halványan kinő (alulról felfelé nyúlik), ring a szélben,
  // majd elhalványodva eltűnik. Fajta- és formabeli változatosság: színárnyalat, méret, karcsúság, tükrözés.
  function virag(el, nev) {
    var d = LAKO[nev], mobil = window.innerWidth < 700, w = Math.round(d.w * (mobil ? 0.8 : 1) * rnd(0.8, 1.25)), h = Math.round(w * arany(nev) * rnd(0.85, 1.2));
    var r = dokRect(el), x = r.x + rnd(0.1, 0.9) * r.w, y = r.y + 4;
    var doboz = document.createElement('div'); doboz.className = 'rcx-lako';
    doboz.style.cssText += 'left:' + (x - w / 2) + 'px;top:' + (y - h) + 'px;width:' + w + 'px;height:' + h + 'px;transform-origin:50% 100%';
    var img = kepElem(nev, w); doboz.appendChild(img); lakoReteg().appendChild(doboz);
    var szin = d.szinek ? valaszt(d.szinek) : 0, tk = Math.random() < 0.5 ? -1 : 1;
    img.style.transform = 'scaleX(' + tk + ')';
    img.style.filter = 'hue-rotate(' + szin + 'deg) saturate(' + rnd(0.9, 1.15).toFixed(2) + ') brightness(' + rnd(0.95, 1.06).toFixed(2) + ')';
    var dol = rnd(-6, 6), elet = true, t0 = performance.now(), mag = zajMag();
    lefoglal(el, 18000);
    lejatsz(rnd(1800, 2600), function (p) {
      var e = kiFut(p);
      doboz.style.transform = 'rotate(' + (dol * e).toFixed(2) + 'deg) scale(' + (0.55 + 0.45 * e).toFixed(3) + ',' + e.toFixed(3) + ')';
      doboz.style.opacity = Math.min(1, p * 1.6).toFixed(2);
    }, function () {
      (function ring(most) {
        if (!elet || !doboz.isConnected) return;
        doboz.style.transform = 'rotate(' + (dol + zaj((most - t0) / 1000, mag) * 3.5).toFixed(2) + 'deg)';
        requestAnimationFrame(ring);
      })(t0);
      setTimeout(function () { elet = false; lejatsz(1800, function (p) { doboz.style.opacity = (1 - p).toFixed(2); }, function () { doboz.remove(); }); }, rnd(8000, 13000));
    });
  }

  // Fejjel lefelé lógó denevér a kártya alján: felhalványul, alig leng, néha kicsit kinyújtja a szárnyát, majd eltűnik.
  function fejjel(el, nev) {
    var d = LAKO[nev], w = Math.round(d.w * (window.innerWidth < 700 ? 0.8 : 1) * rnd(0.9, 1.1)), h = Math.round(w * arany(nev));
    var r = dokRect(el), x = r.x + rnd(0.15, 0.85) * r.w, y = r.y + r.h - 3;
    var doboz = document.createElement('div'); doboz.className = 'rcx-lako';
    doboz.style.cssText += 'left:' + (x - w / 2) + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;transform-origin:50% 0';
    var img = kepElem(nev, w); doboz.appendChild(img); lakoReteg().appendChild(doboz);
    var elet = true, t0 = performance.now(), mag = zajMag();
    lefoglal(el, 18000);
    (function leng(most) {
      if (!elet || !doboz.isConnected) return;
      var t = (most - t0) / 1000;
      doboz.style.transform = 'rotate(' + (zaj(t * 0.5, mag) * 3).toFixed(2) + 'deg)';
      doboz.style.opacity = Math.min(1, t / 1.8).toFixed(2);
      requestAnimationFrame(leng);
    })(t0);
    setTimeout(function () { elet = false; lejatsz(1800, function (p) { doboz.style.opacity = (1 - p).toFixed(2); }, function () { doboz.remove(); }); }, rnd(9000, 14000));
  }

  // Sűrű pókháló két egymás melletti doboz közötti résben (vagy a doboz sarkán): felhalványul, majd eltűnik.
  function halo(el, nev) {
    var d = LAKO[nev], r = dokRect(el), w = Math.round(d.w * (window.innerWidth < 700 ? 0.7 : 1) * rnd(0.85, 1.2)), h = Math.round(w * arany(nev));
    var jobb = Math.random() < 0.5, x = jobb ? r.x + r.w - w * 0.35 : r.x - w * 0.65, y = r.y + rnd(0.05, 0.5) * r.h;
    var doboz = document.createElement('div'); doboz.className = 'rcx-lako';
    doboz.style.cssText += 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;z-index:-1';
    var img = kepElem(nev, w); img.style.transform = 'scaleX(' + (jobb ? 1 : -1) + ') rotate(' + rnd(-10, 10).toFixed(1) + 'deg)';
    doboz.appendChild(img); lakoReteg().appendChild(doboz);
    lefoglal(el, 16000);
    lejatsz(2500, function (p) { doboz.style.opacity = (p * 0.85).toFixed(2); }, function () {
      setTimeout(function () { lejatsz(2500, function (p) { doboz.style.opacity = (0.85 * (1 - p)).toFixed(2); }, function () { doboz.remove(); }); }, rnd(7000, 11000));
    });
  }

  // Sarokra landoló sapka (Mikulás): fentről hull, a doboz/gomb sarkán megpihen, kifelé billenve;
  // alatta, a doboz alján egy kis csizma lóg és lengedezik.
  function sarok(el, nev) {
    var d = LAKO[nev], mobil = window.innerWidth < 700, w = Math.round(d.w * (mobil ? 0.75 : 1) * rnd(0.9, 1.05)), h = Math.round(w * arany(nev));
    var r = dokRect(el), bal = Math.random() < 0.5, cx = bal ? r.x + w * 0.12 : r.x + r.w - w * 0.12, cy = r.y + h * 0.2;
    var doboz = document.createElement('div'); doboz.className = 'rcx-lako';
    doboz.style.cssText += 'left:' + (cx - w / 2) + 'px;top:' + (cy - h) + 'px;width:' + w + 'px;height:' + h + 'px';
    var img = kepElem(nev, w); img.style.transform = 'scaleX(' + (bal ? 1 : -1) + ')'; // a bojt kifelé lógjon
    doboz.appendChild(img); lakoReteg().appendChild(doboz);
    var dolés = bal ? -18 : 18, eses = rnd(180, 260), eltolX = (bal ? -1 : 1) * rnd(30, 70);
    lejatsz(1300, function (p) {
      var e = rugo(Math.min(1, p * 1.05));
      var dx = eltolX * (1 - kiFut(p)), dy = -eses * (1 - e), rot = dolés * e + Math.sin(p * 10) * 12 * (1 - p);
      doboz.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg)';
      doboz.style.opacity = Math.min(1, p * 4).toFixed(2);
    });
    var csizma = null;
    if (d.par && LAKO_OK[d.par]) setTimeout(function () { csizma = log(el, d.par, bal ? -1 : 1); }, 900);
    lefoglal(el, 17000);
    setTimeout(function () {
      lejatsz(900, function (p) { doboz.style.opacity = (1 - p).toFixed(2); }, function () { doboz.remove(); });
    }, rnd(11000, 15000));
  }

  // Futó állat (mókus, sün): a doboz MÖGÜL bukkan elő, végigszalad a tetején, és visszabújik mögé.
  // Egy, a doboz felső pereme fölé tett, alul vágott „ablak” adja a mögötte-hatást.
  function futoLeny(el, nev) {
    var d = LAKO[nev], mobil = window.innerWidth < 700, w = Math.round(d.w * (mobil ? 0.8 : 1)), h = Math.round(w * arany(nev));
    var r = dokRect(el), ugro = d.seb > 100, magas = h + (ugro ? 34 : 10);
    var abl = document.createElement('div'); abl.className = 'rcx-lako rcx-ablak';
    abl.style.cssText += 'left:' + r.x + 'px;top:' + (r.y - magas + 2) + 'px;width:' + r.w + 'px;height:' + (magas + 2) + 'px';
    var test = document.createElement('div'); test.className = 'rcx-futotest'; test.style.width = w + 'px'; test.style.height = h + 'px';
    var img = kepElem(nev, w); img.style.transformOrigin = '50% 96%'; test.appendChild(img); abl.appendChild(test); lakoReteg().appendChild(abl);
    // futó képkockák (lako-<név>-f1/-f2), ha már elkészültek: f1 = elrugaszkodás/lépés, f2 = repülő fázis/másik lépés
    var kocka = { alap: img.src, f1: LAKO_OK[nev + '-f1'] && lakoUrl(nev + '-f1'), f2: LAKO_OK[nev + '-f2'] && lakoUrl(nev + '-f2') };
    function fazis(k) { var u = kocka[k] || kocka.alap; if (img.src !== u) img.src = u; }
    var balrol = Math.random() < 0.5, x0 = balrol ? r.w * 0.06 : r.w * 0.94 - w, x1 = balrol ? r.w * 0.94 - w : r.w * 0.06;
    var irany = balrol ? 1 : -1, x = x0, y = magas, emel = 0, sx = 1, sy = 1, dol = 0;
    function rajzol() {
      test.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (y - h - emel).toFixed(1) + 'px)';
      img.style.transform = 'scaleX(' + (irany * (d.irany || 1)) + ') rotate(' + (dol * (d.irany || 1)).toFixed(2) + 'deg) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
    }
    rajzol(); lefoglal(el, 30000);
    function vege() { lejatsz(ugro ? 380 : 900, function (p) { y = magas + (h + 4) * p * p; dol = 0; rajzol(); }, function () { abl.remove(); }); }
    // körülnéz / szimatol / rágcsál: apró, gyors, szabálytalan fejmozgás, közben néha megfordul
    function pihen(kesz) {
      var ms = rnd(500, 1400), mod = Math.random(), f = zajMag();
      lejatsz(ms, function (p) {
        var t = p * ms / 1000;
        if (mod < 0.4) { dol = zaj(t * 3, f) * 7; sy = 1 + zaj(t * 2, f) * 0.02; }            // körülnéz
        else if (mod < 0.75) { dol = -4 + Math.sin(t * 38) * 1.4; sy = 1 + Math.sin(t * 38) * 0.012; } // szimatol / rágcsál
        else { dol = 0; sy = 1 + Math.sin(t * 6) * 0.025; sx = 1 - Math.sin(t * 6) * 0.015; }   // lélegzik, figyel
        rajzol();
      }, function () { dol = 0; sx = sy = 1; rajzol(); if (Math.random() < 0.18) { irany *= -1; rajzol(); setTimeout(function () { irany *= -1; rajzol(); kesz(); }, rnd(350, 700)); } else kesz(); });
    }
    // mókus/nyuszi: valódi szökkenések – guggol, elrugaszkodik ívben (előre dől, megnyúlik), puhán érkezik
    function szokken() {
      var hatra = (x1 - x) * irany; if (hatra < 8) return pihen(vege);
      var tav = Math.min(hatra, rnd(55, 115)), xa = x, mag = d.ugras * rnd(1.4, 2.2), lmS = tav / d.seb * 1000 + 160;
      fazis('f1');
      lejatsz(110, function (p) { sy = 1 - 0.12 * p; sx = 1 + 0.06 * p; dol = 4 * p; rajzol(); }, function () {
        fazis('f2');
        lejatsz(lmS, function (p) {
          x = xa + irany * tav * p; emel = Math.sin(p * Math.PI) * mag;
          sy = 1 + 0.08 * Math.sin(p * Math.PI); sx = 1 - 0.04 * Math.sin(p * Math.PI); dol = -14 + 26 * p; rajzol();
        }, function () {
          emel = 0; fazis('f1');
          lejatsz(130, function (p) { var q = Math.sin(p * Math.PI); sy = 1 - 0.1 * q; sx = 1 + 0.05 * q; dol = 10 * (1 - p); rajzol(); }, function () {
            fazis('alap'); sx = sy = 1; dol = 0; rajzol();
            if (Math.random() < 0.35) pihen(szokken); else setTimeout(szokken, rnd(60, 220));
          });
        });
      });
    }
    // sün: totyogó, apró léptek – ringó test, változó tempó, meg-megáll szimatolni
    function totyog() {
      var hatra = (x1 - x) * irany; if (hatra < 6) return pihen(vege);
      var tav = Math.min(hatra, rnd(40, 110)), xa = x, ms = tav / (d.seb * rnd(0.8, 1.2)) * 1000, f = zajMag();
      lejatsz(ms, function (p) {
        var t = p * ms / 1000, lep = t * 7.5;
        x = xa + irany * tav * p;
        emel = Math.abs(Math.sin(lep * Math.PI)) * d.ugras;
        dol = Math.sin(lep * Math.PI) * 2.2 + zaj(t, f) * 1.2;
        sx = 1 + Math.sin(lep * Math.PI * 2) * 0.018; sy = 1 - Math.sin(lep * Math.PI * 2) * 0.018;
        fazis(Math.sin(lep * Math.PI) > 0 ? 'f1' : 'f2'); rajzol();
      }, function () { emel = 0; fazis('alap'); rajzol(); if (Math.random() < 0.5) pihen(totyog); else totyog(); });
    }
    // 1) előbukkan a doboz mögül (előbb a fül/orr, aztán az egész), megtorpan, körülnéz
    y = magas + h + 4; rajzol();
    lejatsz(ugro ? 520 : 1300, function (p) { var q = p < 0.55 ? kiFut(p / 0.55) * 0.45 : 0.45 + kiFut((p - 0.55) / 0.45) * 0.55; y = magas + (h + 4) * (1 - q); rajzol(); }, function () {
      y = magas; rajzol(); pihen(ugro ? szokken : totyog);
    });
  }

  // bogarak (katica, méh, szitakötő, lepke): egy fajtából egyszerre egy, összesen legfeljebb kettő az oldalon
  var BOGAR = ['katica', 'meh', 'szitakoto', 'pillango', 'citromlepke'];
  function bogarHely(nev) {
    if (BOGAR.indexOf(nev) < 0) return true;
    var van = Array.prototype.map.call(document.querySelectorAll('.rcx-lako img, .rcx-repulo img'), function (i) { var m = (i.getAttribute('src') || '').match(/lako-([a-z]+)/); return m && m[1]; })
      .filter(function (n) { return BOGAR.indexOf(n) >= 0; });
    return van.indexOf(nev) < 0 && van.length < 2;
  }
  function ulLetrehoz() {
    var t = aktivLakok; if (!t) return;
    var nevek = elerheto(t.ul); if (!nevek.length) return;
    if (document.querySelectorAll('.rcx-lako').length >= (window.innerWidth < 700 ? 1 : 2)) return;
    var nev = valaszt(nevek), d = LAKO[nev];
    if (document.querySelectorAll('.rcx-lako img[src*="lako-' + nev + '"]').length >= 2) return; // egyfajtából legfeljebb kettő
    if (!bogarHely(nev)) return;
    var celok = lathatoCelok(d.tip === 'futo' ? Math.max(200, d.w * 3) : d.tip === 'sarok' ? 90 : 60); if (!celok.length) return;
    var el = valaszt(celok);
    ({ ul: ul, targy: targy, log: log, sarok: sarok, futo: futoLeny, virag: virag, fejjel: fejjel, halo: halo }[d.tip] || ul)(el, nev);
  }

  // Átrepülő lény: sima, véletlenszerű pályán (zajból számolt ív), a menetirányba néz;
  // a lepke szárnyát csukja-nyitja és néha vitorlázik, a madár csapkod és siklik, a rovar cikázik.
  // Mélység: kicsi = távol, a dobozok mögött; nagy = közel, előttük.
  function repuloLetrehoz() {
    var t = aktivLakok; if (!t) return;
    var nevek = elerheto(t.repul); if (!nevek.length) return;
    if (document.querySelectorAll('.rcx-repulo').length >= 2) return;
    var nev = valaszt(nevek), d = LAKO[nev], W = window.innerWidth, H = window.innerHeight, fajta = d.repul;
    if (nev === 'boszorkany' && document.querySelector('.rcx-repulo img[src*="boszorkany"]')) return; // egyszerre egy boszorkány
    if (!bogarHely(nev)) return;
    var w = d.w * (W < 700 ? 0.75 : 1), doboz = document.createElement('div'); doboz.className = 'rcx-repulo';
    doboz.style.width = w + 'px'; doboz.style.height = Math.round(w * arany(nev)) + 'px';
    var img = kepElem(nev, w); doboz.appendChild(img); document.body.appendChild(doboz);
    var kockak = LAKO_OK[nev + '-r1'] && LAKO_OK[nev + '-r2'] ? [lakoUrl(nev + '-r1'), lakoUrl(nev + '-r2')] : null;
    if (kockak) img.src = kockak[0];
    var balrol = Math.random() < 0.5, irany0 = balrol ? 1 : -1;
    var seb = fajta === 'madar' ? rnd(130, 190) : fajta === 'sepru' ? rnd(150, 210) : fajta === 'lepke' ? rnd(45, 75) : rnd(60, 110); // px/s
    var zx = zajMag(), zy = zajMag(), zm = zajMag(), y0 = rnd(H * 0.2, H * 0.7);
    var ax = fajta === 'lepke' ? 90 : fajta === 'rovar' ? 70 : 40, ay = fajta === 'lepke' ? 110 : fajta === 'rovar' ? 60 : 70;
    var t0 = performance.now(), elozo = t0, fazis = 0, nez = irany0, csapSeb = 1, kovValt = t0 + rnd(1500, 3500), sikl = false, regiX = null;
    (function lep(most) {
      if (!doboz.isConnected) return;
      var t = (most - t0) / 1000, dt = Math.min(0.05, (most - elozo) / 1000); elozo = most;
      var x = (balrol ? -w : W + w) + irany0 * seb * t + zaj(t, zx) * ax;
      var y = y0 + zaj(t, zy) * ay;
      
      // menetirány: a vízszintes elmozdulás előjele, simított fordulással
      if (regiX !== null && Math.abs(x - regiX) > 0.4) nez += ((x > regiX ? 1 : -1) - nez) * Math.min(1, dt * 7);
      regiX = x;
      // szárnymozgás: csapkodás és siklás/vitorlázás váltakozva
      if (most > kovValt) { sikl = fajta !== 'rovar' && Math.random() < (fajta === 'madar' ? 0.4 : 0.3); kovValt = most + (sikl ? rnd(500, 1300) : rnd(1400, 3200)); }
      var frek = fajta === 'lepke' ? 7 : fajta === 'madar' ? (d.csapas || 6) : fajta === 'sepru' ? 0 : 0;
      csapSeb += ((sikl ? 0 : 1) - csapSeb) * Math.min(1, dt * 8);
      fazis += dt * frek * 6.28 * Math.max(0.15, csapSeb);
      var sx = 1, sy = 1, bob = 0, dol = 0;
      if (fajta === 'lepke') { sx = sikl ? 0.95 : 0.22 + 0.78 * Math.abs(Math.cos(fazis)); bob = Math.sin(fazis) * 4 * csapSeb; }
      else if (fajta === 'madar') {
        // valódi szárnycsapás képkockákkal (fent / lent); siklásnál kitárt, nyugodt szárny, se rezgés, se billegés
        var c = Math.cos(fazis), csapol = csapSeb > 0.35;
        bob = csapol ? Math.sin(fazis) * 3 * csapSeb : 0; dol = -Math.cos(t * 0.9) * 4;
        if (kockak) { var u = !csapol ? kockak[0] : (c > 0 ? kockak[0] : kockak[1]); if (img.src !== u) img.src = u; }
      }
      else if (fajta === 'rovar' && kockak) { var u2 = Math.sin(t * 2 * Math.PI * 9) > 0 ? kockak[0] : kockak[1]; if (img.src !== u2) img.src = u2; }
      else if (fajta === 'sepru') { bob = Math.sin(t * 2.4) * 6; dol = Math.sin(t * 1.1) * 7; }
      // mélység: lassan változik; közel előre, távol a dobozok mögé
      var m = 0.5 + 0.5 * zaj(t * 0.6, zm), sk = 0.45 + m * 1.05;
      var lat = Math.min(1, t * 2, (balrol ? (W + w - x) : (x + w)) / 160);
      doboz.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (y + bob).toFixed(1) + 'px) scale(' + sk.toFixed(3) + ') rotate(' + (dol * nez).toFixed(1) + 'deg)';
      img.style.transform = 'scale(' + (nez * (d.irany || 1) * sx).toFixed(3) + ',' + sy.toFixed(3) + ')';
      doboz.style.zIndex = sk > 1 ? 56 : -1;
      doboz.style.filter = 'blur(' + (sk < 0.6 ? (0.6 - sk) * 3 : 0).toFixed(2) + 'px) drop-shadow(0 ' + (8 * sk).toFixed(1) + 'px ' + (10 * sk).toFixed(1) + 'px rgba(15,23,42,.22))';
      doboz.style.opacity = Math.max(0, lat).toFixed(2);
      if ((balrol && x > W + w * 2) || (!balrol && x < -w * 2) || t > 40) { doboz.remove(); return; }
      requestAnimationFrame(lep);
    })(t0);
  }
  function lakokIndit(kulcs) {
    clearInterval(lakoIdo); clearInterval(repuloIdo); lakoIdo = repuloIdo = null;
    document.querySelectorAll('.rcx-lako,.rcx-repulo').forEach(function (e) { e.remove(); });
    var t = kulcs && TEMA[kulcs] && TEMA[kulcs].lakok;
    aktivLakok = t || null;
    if (!t || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lakoBetolt((t.ul || []).concat(t.repul || []));
    setTimeout(ulLetrehoz, 3500); setTimeout(repuloLetrehoz, 9000);
    lakoIdo = setInterval(function () { if (!document.hidden && Math.random() < 0.6) ulLetrehoz(); }, 9000);
    repuloIdo = setInterval(function () { if (!document.hidden && Math.random() < 0.45) repuloLetrehoz(); }, 15000);
  }
  // átméretezéskor a dobozokhoz kötött lények eltűnnek (újak a megfelelő helyre érkeznek)
  window.addEventListener('resize', function () { document.querySelectorAll('.rcx-lakoreteg .rcx-lako').forEach(function (e) { e.remove(); }); });

  var hatter, elo, tuz = null, futo = null, aktivTema = null, W = 0, H = 0;
  function meretez() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    if (hatter) hatter.meret(W, H, dpr);
    if (elo) elo.meret(W, H, dpr);
  }
  function ciklus(ido) {
    hatter.lepes(W, H, ido); elo.lepes(W, H, ido);
    if (tuz) tuz.lepes(hatter.x, W, H, ido, TEMA[aktivTema].tuzSzin);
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
        else if (!document.hidden && aktivTema && !futo && allapot.anim && animBe) futo = requestAnimationFrame(ciklus);
      });
    }
    hatter.c.style.display = elo.c.style.display = ki ? 'none' : '';
    if (ki) return;
    meretez();
    var t = TEMA[kulcs], mobil = W < 700;
    hatter.feltolt(t.bg, W, H, mobil); elo.feltolt(t.fg, W, H, mobil);
    tuz = t.tuzijatek ? new Tuzijatek() : null;
    futo = requestAnimationFrame(ciklus);
  }

  function temaAlkalmaz(kulcs) {
    var t = TEMA[kulcs], html = document.documentElement;
    html.setAttribute('data-theme', kulcs);
    html.style.setProperty('--rcx-a', t.a); html.style.setProperty('--rcx-b', t.b); html.style.setProperty('--rcx-c', t.c);
    ejjeliKep();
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

  var ANIM_KULCS = 'rcx-anim', animBe = true;
  try { animBe = localStorage.getItem(ANIM_KULCS) !== 'ki'; } catch (e) {}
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
    var mozog = allapot.anim && animBe; // a háttérkép marad, csak a mozgás áll le
    animacio(mozog ? kulcs : null);
    lakokIndit(mozog ? kulcs : null);
    var udv = document.querySelector('.rcx-udv');
    if (e && sessionStorage.getItem('rcx-udv-zarva') !== e.id) {
      if (!udv) {
        udv = document.createElement('div'); udv.className = 'rcx-udv'; udv.setAttribute('role', 'status');
        document.body.appendChild(udv);
      }
      udv.innerHTML = '<span class="ik"></span><span class="sz"></span><button type="button" aria-label="' + T('Bezárás') + '">×</button>';
      udv.querySelector('.ik').style.backgroundImage = 'url("' + kepUrl(TEMA[kulcs].kep, true) + '")';
      udv.querySelector('.sz').textContent = T(e.udv);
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
  /* --------------------------------------------- nappal / éjszaka -- */
  // Automatikus: a helyi napkelte és napnyugta szerint (Dunaszeg, é. sz. 47,77°, k. h. 17,54°).
  // Kézi váltás: a lebegő nap/hold gombbal (élesen is), a választás megmarad.
  var NAPSZAK_KULCS = 'rcx-napszak';
  function napIdok(d) { // egyszerűsített NOAA-számítás, ± néhány perc pontosság
    var lat = 47.77 * Math.PI / 180, lon = 17.54;
    var n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
    var g = 2 * Math.PI / 365 * (n - 1);
    var dekl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g);
    var ido = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    var ha = Math.acos(Math.cos(90.833 * Math.PI / 180) / (Math.cos(lat) * Math.cos(dekl)) - Math.tan(lat) * Math.tan(dekl)) * 180 / Math.PI;
    var del = 720 - 4 * lon - ido; // UTC perc
    var utc0 = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return { kel: new Date(utc0 + (del - 4 * ha) * 6e4), nyug: new Date(utc0 + (del + 4 * ha) * 6e4) };
  }
  function autoNapszak() { var m = new Date(), n = napIdok(m); return (m < n.kel || m > n.nyug) ? 'ejjel' : 'nappal'; }
  var napszakValasztas = 'auto';
  try { napszakValasztas = localStorage.getItem(NAPSZAK_KULCS) || 'auto'; } catch (e) {}
  function napszakAlkalmaz(animal) {
    var html = document.documentElement;
    var cel = napszakValasztas === 'auto' ? autoNapszak() : napszakValasztas;
    if (html.getAttribute('data-napszak') === cel) return;
    if (animal) { html.classList.add('rcx-valtas'); setTimeout(function () { html.classList.remove('rcx-valtas'); }, 2600); }
    html.setAttribute('data-napszak', cel);
    var g = document.querySelector('.rcx-sky');
    if (g) g.setAttribute('aria-checked', cel === 'ejjel' ? 'true' : 'false');
    var md = document.querySelector('.rcx-sky-mod');
    if (md) md.textContent = 'Dunaszeg · ' + (napszakValasztas === 'auto' ? T('automatikus') : T('kézi (kattints a visszaállításhoz)'));
    ejjeliKep();
  }
  // Éjszakai háttérkép, ha van (bg-<téma>-ejjel.webp); ha nincs, a nappali kép sötétített változata látszik
  function ejjeliKep() {
    var k = document.querySelector('.rcx-kep'); if (!k) return;
    var t = TEMA[document.documentElement.getAttribute('data-theme')]; if (!t) return;
    var ejjel = document.documentElement.getAttribute('data-napszak') === 'ejjel';
    var mobil = window.innerWidth < 700 ? '-m' : '';
    var nappali = ALAP + 'assets/img/season/bg-' + t.kep + mobil + '.webp';
    var url = ejjel ? ALAP + 'assets/img/season/bg-' + t.kep + '-ejjel' + mobil + '.webp' : nappali;
    if (k.getAttribute('data-url') === url) return;
    var betolt = function (u, sajat) {
      var pre = new Image();
      pre.onload = function () { k.style.backgroundImage = 'url("' + u + '")'; k.setAttribute('data-url', url); k.classList.toggle('rcx-sajat-ejjel', sajat); k.style.opacity = '1'; };
      // nincs saját éjszakai kép: a nappali kép sötétítve
      // nincs saját éjszakai kép: a nappali sötétítve; nincs saját nappali kép: a téma tartalék képe
      pre.onerror = function () {
        if (sajat) betolt(nappali, false);
        else if (t.tartalek && u.indexOf('bg-' + t.tartalek) < 0) betolt(ALAP + 'assets/img/season/bg-' + t.tartalek + mobil + '.webp', false);
      };
      pre.src = u;
    };
    betolt(url, ejjel);
  }
  function hhmm(d) { return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function napGomb() {
    var hely = document.querySelector('[data-rcx-sky]');
    var doboz = document.createElement('span');
    doboz.className = 'rcx-sky-hely' + (hely ? '' : ' rcx-sky-lebeg');
    var n = napIdok(new Date());
    doboz.innerHTML = '<button type="button" class="rcx-sky" role="switch" aria-checked="false" aria-label="' + T('Nappali vagy éjszakai nézet') + '">' +
      '<span class="rcx-sky-eg" aria-hidden="true"><span class="rcx-sky-csillag"><i></i><i></i><i></i></span><span class="rcx-sky-izzas"></span>' +
      '<span class="rcx-sky-madar"><svg viewBox="0 0 12 6" fill="none"><path d="M1 4.5 L6 1.2 L11 4.5" stroke="#2c3d4f" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>' +
      '<span class="rcx-sky-gomb" aria-hidden="true"><span class="rcx-sky-nap"></span><span class="rcx-sky-hold"><svg viewBox="0 0 20 20" fill="none"><path fill="#F6B139" d="M9.12 3.19A6.9 6.9 0 1 0 12.55 15.19A6.4 6.4 0 0 1 9.12 3.19Z"/></svg></span></span>' +
      '</button><span class="rcx-sky-tipp" role="tooltip"><span>' + T('Napkelte') + ' <b>' + hhmm(n.kel) + '</b></span><span>' + T('Napnyugta') + ' <b>' + hhmm(n.nyug) + '</b></span><small class="rcx-sky-mod"></small></span>';
    (hely || document.body).appendChild(doboz);
    doboz.querySelector('button').onclick = function () {
      var most = document.documentElement.getAttribute('data-napszak');
      napszakValasztas = most === 'ejjel' ? 'nappal' : 'ejjel';
      // ha a kézi választás egyezik az automatikussal, visszaállunk automatikusra
      if (napszakValasztas === autoNapszak()) napszakValasztas = 'auto';
      try { localStorage.setItem(NAPSZAK_KULCS, napszakValasztas); } catch (e) {}
      napszakAlkalmaz(true);
    };
    setInterval(function () { if (napszakValasztas === 'auto') napszakAlkalmaz(true); }, 60000);
  }

  // Animáció kapcsoló: a nappal/éjjel gomb mellett; a választást a böngésző megjegyzi
  function animGomb() {
    var sky = document.querySelector('.rcx-sky-hely');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rcx-mozgas' + (sky && sky.classList.contains('rcx-sky-lebeg') ? ' rcx-mozgas-lebeg' : '');
    b.setAttribute('aria-label', T('Animációk be- és kikapcsolása')); b.title = T('Animációk be- és kikapcsolása');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<g class="rcx-mozgas-szikra" style="transform-origin:12px 12px"><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></g>' +
      '<path class="rcx-mozgas-vonal" d="M4 4l16 16"/></svg>';
    function frissit() { b.setAttribute('aria-pressed', animBe ? 'true' : 'false'); }
    frissit();
    b.onclick = function () {
      animBe = !animBe; frissit();
      try { localStorage.setItem(ANIM_KULCS, animBe ? 'be' : 'ki'); } catch (e) {}
      alkalmaz();
    };
    if (sky && !sky.classList.contains('rcx-sky-lebeg')) {
      var tarto = sky.parentNode; // a fejlécben: a gomb a kapcsoló elé kerül, egy sorban
      if (tarto && tarto.hasAttribute('data-rcx-sky')) { tarto.style.display = 'inline-flex'; tarto.style.alignItems = 'center'; tarto.insertBefore(b, sky); return; }
      sky.parentNode.insertBefore(b, sky); return;
    }
    document.body.appendChild(b);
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
    for (var li = 0; li < 2; li++) { var l = document.createElement('div'); l.className = 'rcx-lampa rcx-lampa' + li; l.setAttribute('aria-hidden', 'true'); fatyol.after(l); }
    var csillag = document.createElement('div'); csillag.className = 'rcx-csillagok'; csillag.setAttribute('aria-hidden', 'true'); fatyol.after(csillag);
    napGomb();
    animGomb();
    if (KAPCSOLO) { document.documentElement.classList.add('rcx-teszt'); valtoGomb(); }
    napszakAlkalmaz(false);
    alkalmaz();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', indit); else indit();

  // Teszteléshez: window.RCX_SEASON_CALENDAR(2027) – az adott év eseményei
  window.RCX_SEASON_CALENDAR = function (ev) { return esemenyek(ev).map(function (e) { return { id: e.id, nev: e.nev, tol: e.tol.toDateString(), ig: e.ig.toDateString() }; }); };
})();
