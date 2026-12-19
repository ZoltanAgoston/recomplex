import { esc, attr } from '../lib/html.mjs';
import { existsSync } from 'node:fs';
import { arany } from '../lib/kep.mjs';
import { head, header, footer, colorMap } from './parts.mjs';
import { renderDepartify } from './departify.mjs';

export function renderDivision(site, page, { base = '', path = '/' }) {
  if(page.slug==='departify') return renderDepartify(site,page,{base,path});
  const col = colorMap[page.color] || colorMap.sky;
  const isDep = !!page.separate;
  const isFitness = page.slug === "reactive";
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(page.logo + ' – ' + ({ en: 'enquiry', de: 'Anfrage', es: 'consulta', ro: 'solicitare' }[site.lang] || 'érdeklődés'))}`;

  const ctas = (page.ctas || []).map((b, i) => {
    const primary = b.primary;
    const href = primary
      ? (page.external?.href || mailto)
      : (page.specialties ? '#szakertuletek' : (page.external?.href || '#szolgaltatasok'));
    const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
    const cls = primary
      ? `bg-gradient-to-r ${col.grad} text-white shadow-lg`
      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50';
    return `<a href="${attr(href)}"${ext} class="${cls} font-semibold px-6 py-3.5 rounded-xl transition-all flex items-center gap-2"><i class="fa-solid ${b.icon}"></i> ${esc(b.label)}</a>`;
  }).join('');

  const stats = (page.stats || []).map(s => `<div class="bg-white/80 rounded-2xl border border-slate-200/70 p-4 text-center"><div class="text-lg font-black ${col.text}">${esc(s.value)}</div><div class="text-[11px] text-slate-500 font-medium">${esc(s.label)}</div></div>`).join('');

  const features = (page.features || []).map(f => `<div class="bg-white rounded-2xl border border-slate-200/80 p-6 soft-shadow card-hover"><div class="w-12 h-12 rounded-xl ${col.bg} flex items-center justify-center ${col.icon} text-xl mb-4"><i class="fa-solid ${f.icon}"></i></div><h3 class="font-extrabold text-slate-900 mb-2">${esc(f.title)}</h3><p class="text-slate-500 text-sm leading-relaxed">${esc(f.text)}</p></div>`).join('');

  const specialties = (page.specialties || []).map(s => `<div class="bg-white rounded-2xl border border-slate-200/80 p-6 soft-shadow flex gap-4 items-start"><div class="w-12 h-12 rounded-xl ${col.bg} flex items-center justify-center ${col.icon} text-xl shrink-0"><i class="fa-solid ${s.icon}"></i></div><div><h3 class="font-extrabold text-slate-900 mb-1">${esc(s.title)}</h3><p class="text-slate-500 text-sm">${esc(s.text)}</p></div></div>`).join('');

  const featureCols = (page.features || []).length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';
  const isCover = page.fit === 'cover';
  const isPhoto = page.fit === 'photo';
  const statsCols = (page.stats || []).length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4';

  // Közösségi linkek (Facebook, Instagram, WhatsApp) márkaszínes ikonokkal
  const socialColor = { facebook:'bg-[#1877f2]', instagram:'bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]', whatsapp:'bg-[#25d366]' };
  const socials = (page.socials || []).map(so => `<a href="${attr(so.href)}" target="_blank" rel="noopener" aria-label="${attr(so.label)}" title="${attr(so.label)}" class="w-11 h-11 rounded-full ${socialColor[so.type] || 'bg-slate-800'} text-white flex items-center justify-center text-lg hover:scale-105 transition-transform"><i class="fa-brands ${so.icon}"></i></a>`).join('');
  const socialRow = socials ? `<div class="flex items-center gap-3">${socials}</div>` : '';

  const doctor = page.doctor ? `
  <section id="foglalas" class="py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="bg-white rounded-3xl border border-slate-200/80 p-6 soft-shadow flex flex-col items-center text-center">
          <div class="w-24 h-24 rounded-full bg-gradient-to-br ${col.grad} flex items-center justify-center text-white text-3xl font-black mb-4">${esc(page.doctor.name.split(' ').map(w=>w[0]).join(''))}</div>
          <h3 class="font-extrabold text-slate-900 text-lg">${esc(page.doctor.name)}</h3>
          <p class="text-slate-500 text-sm mb-4">${esc(page.doctor.role)}</p>
          <div class="space-y-2 text-sm text-slate-600 w-full text-left">
            <p><i class="fa-solid fa-phone ${col.icon} mr-2"></i><a href="tel:${attr(page.doctor.phone.replace(/\s/g,''))}" class="hover:underline">${esc(page.doctor.phone)}</a></p>
            <p><i class="fa-solid fa-envelope ${col.icon} mr-2"></i><a href="mailto:${attr(page.doctor.email)}" class="hover:underline">${esc(page.doctor.email)}</a></p>
            <p><i class="fa-solid fa-location-dot ${col.icon} mr-2"></i>${esc(page.doctor.address)}</p>
          </div>
          ${socialRow ? `<div class="mt-5 pt-4 border-t border-slate-100 w-full flex justify-center">${socialRow}</div>` : ''}
        </div>
        <div class="bg-white rounded-3xl border border-slate-200/80 p-6 soft-shadow">
          <h3 class="font-extrabold text-slate-900 mb-4"><i class="fa-solid fa-clock ${col.icon} mr-2"></i>Rendelési idő</h3>
          <div class="space-y-2 text-sm">${page.doctor.hours.map(h => `<div class="flex justify-between border-b border-slate-100 pb-1.5"><span class="text-slate-600">${esc(h.d)}</span><span class="font-semibold ${h.h === 'zárva' ? 'text-slate-400' : 'text-slate-800'}">${esc(h.h)}</span></div>`).join('')}</div>
        </div>
        <div class="rounded-3xl bg-gradient-to-br ${col.grad} p-6 text-white soft-shadow flex flex-col justify-center">
          <h3 class="text-2xl font-black mb-2">Foglalj időpontot online!</h3>
          <p class="text-white/80 text-sm mb-5">Gyors, egyszerű és biztonságos.</p>
          <a href="https://removepain.hu" target="_blank" rel="noopener" class="bg-white text-slate-900 font-semibold px-5 py-3 rounded-xl inline-flex items-center gap-2 self-start"><i class="fa-solid fa-calendar-check"></i> Időpontfoglalás</a>
        </div>
      </div>
    </div>
  </section>` : '';

  const statusText = page.status || 'Bevezetés alatt';
  const statusCls = page.statusTone === 'live' ? 'text-emerald-600 bg-emerald-50 border border-emerald-200' : 'text-amber-600 bg-amber-50 border border-amber-200';
  const statusDot = page.statusTone === 'live' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse';
  const statusLabel = page.statusTone === 'live' ? statusText : `${statusText} · a megvalósítás folyamatban`;
  const status = isDep
    ? `<div class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-violet-600 bg-violet-50 border border-violet-200 px-3 py-1.5 rounded-full"><span class="w-1.5 h-1.5 rounded-full bg-violet-500"></span> Önálló digitális ágazat · Powered by ReComplex</div>`
    : `<div class="mt-5 inline-flex items-center gap-2 text-xs font-bold ${statusCls} px-3 py-1.5 rounded-full"><span class="w-1.5 h-1.5 rounded-full ${statusDot}"></span> ${esc(statusLabel)}</div>`;

  const heroMedia = isDep ? `
        <div class="relative overflow-hidden rounded-3xl soft-shadow rcx-3d border border-white/60 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 p-9 sm:p-12 text-white">
          <div class="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/10"></div>
          <div class="absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-black/10"></div>
          <div class="relative z-10">
            <div class="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-2xl mb-7"><i class="fa-solid fa-layer-group"></i></div>
            <p class="text-3xl sm:text-4xl font-black tracking-tight leading-none">DEPARTIFY</p>
            <p class="text-[10px] font-bold tracking-[0.25em] text-white/70 mt-2">BUSINESS OPERATING SYSTEM</p>
            <div class="mt-10 flex items-center gap-2 text-[10px] font-semibold text-white/75">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-300"></span> Powered by ReComplex
            </div>
          </div>
        </div>` : `
        <div class="rounded-3xl overflow-hidden soft-shadow rcx-3d border border-white/60 ${isCover ? 'bg-white/40' : isPhoto ? 'bg-white' : `bg-gradient-to-br ${col.soft} to-white`}">
          <img src="${attr(base + page.image)}" alt="${attr(page.title)}" class="block w-full ${isCover ? 'h-auto object-cover' : isPhoto ? 'h-auto object-contain' : 'h-[320px] lg:h-[400px] object-contain mix-blend-multiply'}"${(isCover || isPhoto) ? ` style="aspect-ratio:${arany(page.image)}"` : ''}>
        </div>`;

  const gallery = {reactive:[['reactive-content.jpg','Edzőtermi koncepció'],['reactive-character.jpg','ReActive arculati látványterv']],resauna:[['resauna-content.jpg','Rooftop wellness koncepció'],['resauna-character.jpg','ReSauna arculati látványterv']],refuel:[['refuel-content.jpg','Smoothie-k, shake-ek és street food'],['refuel-character.jpg','ReFuel arculati látványterv']],renter:[['renter-content.jpg','Bérleti koncepció']],removepain:[['removepain-original.jpg','A hivatalos weboldal eredeti képernyőképe']]}[page.slug]||[];
  // Témakörös tájékoztató blokk (pl. ReSauna: egészség, relax, komfort). A kép csak akkor kerül be, ha létezik.
  const info = page.info;
  const infoKepek = (info?.images || []).filter(k => existsSync('assets/img/' + k.file));
  const infoHtml = info ? `<section id="tudnivalok" class="py-14">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-2">${esc(info.eyebrow || 'TUDNIVALÓK')}</p>
      <h2 class="text-3xl font-black tracking-tight text-slate-900 mb-3">${esc(info.title)}</h2>
      <p class="text-slate-600">${esc(info.lead || '')}</p>
    </div>
    ${infoKepek.length ? `<div class="grid sm:grid-cols-${Math.min(infoKepek.length, 2)} gap-5 mb-8">${infoKepek.map(k => `<figure class="rounded-3xl overflow-hidden bg-white border border-slate-200 soft-shadow"><img class="w-full aspect-[16/9] object-cover" loading="lazy" src="${attr(base + 'assets/img/' + k.file)}" alt="${attr(k.alt)}"><figcaption class="p-4 text-sm text-slate-600">${esc(k.alt)}</figcaption></figure>`).join('')}</div>` : ''}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">${(info.groups || []).map(g => `<div class="bg-white rounded-3xl border border-slate-200/80 p-7 soft-shadow">
      <div class="w-12 h-12 rounded-xl ${col.bg} flex items-center justify-center ${col.icon} text-xl mb-4"><i class="fa-solid ${g.icon}"></i></div>
      <h3 class="text-xl font-extrabold text-slate-900 mb-3">${esc(g.title)}</h3>
      <ul class="space-y-2.5">${g.items.map(i => `<li class="flex gap-2.5 text-sm text-slate-600 leading-relaxed"><i class="fa-solid fa-check ${col.text} mt-1 text-xs"></i><span>${esc(i)}</span></li>`).join('')}</ul>
    </div>`).join('')}</div>
    ${info.note ? `<p class="mt-6 text-xs text-slate-500 text-center max-w-3xl mx-auto"><i class="fa-solid fa-circle-info mr-1"></i>${esc(info.note)}</p>` : ''}
  </div>
</section>` : '';
  // Régiós látnivalók (ReFuel, reNTer)
  const regio = page.regio;
  const regioHtml = regio ? `<section id="latnivalok" class="py-14">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-3xl mx-auto mb-10">
      <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-2">${esc(regio.eyebrow)}</p>
      <h2 class="text-3xl font-black tracking-tight text-slate-900 mb-3">${esc(regio.title)}</h2>
      <p class="text-slate-600">${esc(regio.lead)}</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">${regio.items.map(i => regioKartya(i, col, base)).join('')}</div>
    ${regio.note ? `<p class="mt-6 text-xs text-slate-500 text-center max-w-3xl mx-auto"><i class="fa-solid fa-circle-info mr-1"></i>${esc(regio.note)}</p>` : ''}
  </div>
</section>` : '';
  const extraVisuals=gallery.filter(([file])=>!page.image.endsWith(file));
  const galleryHtml=extraVisuals.length ? '<section class="py-10"><div class="max-w-7xl mx-auto px-6"><h2 class="text-3xl font-black mb-6">Vizuális koncepció</h2><div class="grid sm:grid-cols-2 gap-6">'+extraVisuals.map(([file,label])=>'<figure class="rounded-3xl overflow-hidden bg-white border border-slate-200 soft-shadow"><img class="w-full aspect-video object-contain bg-slate-50" loading="lazy" src="'+attr(base+'assets/img/'+file)+'" alt="'+attr(label)+'"><figcaption class="p-4 text-sm text-slate-600">'+esc(label)+'</figcaption></figure>').join('')+'</div></div></section>':'';
  const ecoText = isDep
    ? { title: 'A Departify önálló digitális ágazat', text: 'Teljesen külön márkaként működik, a technológiai hátteret a ReComplex biztosítja.' }
    : { title: `A ${page.logo} a ReComplex ökoszisztéma része`, text: 'Fedezd fel a többi szolgáltatásunkat is.' };

  return `${head(site, { title: page.title, description: page.lead, path, base })}
<body class="bg-slate-50 text-slate-900 antialiased">
${header(site, path, base)}

<section class="hero-mesh relative overflow-hidden">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div>
        <div class="inline-flex items-center gap-2 ${col.bg} border ${col.border} px-4 py-1.5 rounded-full text-xs font-bold ${col.text} mb-5"><i class="fa-solid fa-layer-group"></i> ${esc(page.eyebrow)}</div>
        <div class="mb-4">
          <span class="block text-2xl font-black tracking-tight ${col.text}">${esc(page.logo)}</span>
          <span class="block text-[10px] font-bold tracking-[0.2em] text-slate-400">${esc(page.logoSub)}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08] text-slate-900 mb-4">${esc(page.title)}</h1>
        <p class="text-slate-600 text-lg leading-relaxed mb-7 max-w-xl">${esc(page.lead)}</p>
        <div class="flex flex-wrap gap-3">${ctas}</div>
        ${socialRow ? `<div class="mt-5">${socialRow}</div>` : ''}
        ${status}
        ${isFitness ? `<div class="mt-6 rounded-2xl bg-orange-50 border border-orange-200 p-4 flex gap-4 items-center"><span class="text-4xl font-black text-orange-600">24/7</span><div><b class="text-slate-900">Személyzet nélküli, önkiszolgáló fitness</b><p class="text-sm text-slate-600">Tervezett nyitvatartás: hétfőtől vasárnapig, 0–24 óráig.</p></div></div>` : ""}
      </div>
      <div class="relative">
        ${heroMedia}
      </div>
    </div>
    ${stats ? `<div class="grid grid-cols-2 ${statsCols} gap-3 mt-10">${stats}</div>` : ''}
  </div>
</section>

${features ? `<section id="szolgaltatasok" class="py-14">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <p class="text-[11px] font-extrabold tracking-[0.2em] text-slate-500 mb-2">AMIT KÍNÁL</p>
      <h2 class="text-3xl font-black tracking-tight text-slate-900">Fő területek</h2>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 ${featureCols} gap-5">${features}</div>
  </div>
</section>` : ''}

${specialties ? `<section id="szakertuletek" class="py-14 bg-white border-y border-slate-200/70">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-wrap items-center justify-between gap-3 mb-8">
      <h2 class="text-3xl font-black tracking-tight text-slate-900">Fő szakterületeink</h2>
      <a href="${attr(page.external?.href || 'https://removepain.hu')}" target="_blank" rel="noopener" class="text-sm font-semibold ${col.text} flex items-center gap-2">Összes szolgáltatás <i class="fa-solid fa-arrow-right text-xs"></i></a>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">${specialties}</div>
  </div>
</section>` : ''}

${isFitness ? `<section class="py-10"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid lg:grid-cols-2 gap-6"><div class="bg-white rounded-3xl p-8 border border-slate-200 soft-shadow"><h2 class="text-2xl font-black mb-5">Hogyan működik a tervezett önkiszolgáló gym?</h2><div class="space-y-5">${[{t:"01 · Válaszd meg az edzésidődet",d:"Bármely napszakban, a saját időbeosztásod szerint."},{t:"02 · Önálló belépés",d:"A személyzet nélküli működéshez illeszkedő beléptetési megoldás kialakítás alatt."},{t:"03 · Edzés saját ritmusban",d:"A tervezett edzőtér önálló használatra készül."}].map(x=>`<div><h3 class="font-bold text-orange-700">${x.t}</h3><p class="text-slate-600 text-sm">${x.d}</p></div>`).join("")}</div></div><div class="bg-slate-900 text-white rounded-3xl p-8"><p class="text-orange-300 font-bold text-xs tracking-widest mb-3">HAMAROSAN</p><h2 class="text-3xl font-black mb-4">A szabadság az edzés része.</h2><p class="text-slate-300 mb-6">A nyitás időpontja, a tagsági feltételek, az árak és a pontos beléptetési rendszer később kerülnek közzétételre.</p><a class="inline-flex bg-orange-600 rounded-xl px-5 py-3 font-bold" href="${attr(mailto)}">Érdeklődés a nyitásról</a></div></div></div></section>` : ""}
${doctor}
${infoHtml}
${regioHtml}
${galleryHtml}

<section class="py-10">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="bg-white rounded-3xl border border-slate-200/80 p-6 soft-shadow flex flex-col sm:flex-row items-center justify-between gap-5">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl ${col.bg} flex items-center justify-center ${col.icon} text-xl"><i class="fa-solid ${isDep ? 'fa-bolt' : 'fa-link'}"></i></div>
        <div>
          <p class="font-bold text-slate-900">${esc(ecoText.title)}</p>
          <p class="text-slate-500 text-sm">${esc(ecoText.text)}</p>
        </div>
      </div>
      <a href="${attr(base)}" class="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm">Vissza a főoldalra</a>
    </div>
  </div>
</section>

${footer(site, base)}
</body>
</html>`;
}

// Régiós látnivaló kártya: valódi fotó a háttérben, alul átmenetes fehér szövegmező (éjjel is fehér marad, hogy olvasható legyen)
function regioKartya(i, col, base = "") {
  const vanKep = i.image && existsSync(i.image);
  if (!vanKep) return `<div class="bg-white rounded-2xl border border-slate-200/80 p-6 soft-shadow card-hover"><div class="w-11 h-11 rounded-xl ${col.bg} flex items-center justify-center ${col.icon} text-lg mb-3"><i class="fa-solid ${i.icon}"></i></div><h3 class="font-extrabold text-slate-900 mb-1.5">${esc(i.title)}</h3><p class="text-slate-500 text-sm leading-relaxed">${esc(i.text)}</p></div>`;
  const c = i.credit;
  const forras = c ? `<a href="${attr(c.href)}" target="_blank" rel="noopener" class="rcx-regio-forras absolute top-2 right-2 z-[2] text-[9px] leading-none px-1.5 py-1 rounded-md bg-black/45 text-white/90 backdrop-blur-sm hover:bg-black/65" title="Fotó: ${attr(c.author)}, ${attr(c.license)} · Wikimedia Commons">Fotó: ${esc(c.author)} · ${esc(c.license)}</a>` : '';
  return `<article class="rcx-regio relative overflow-hidden rounded-2xl border border-slate-200/80 soft-shadow card-hover flex flex-col">
      <div class="relative h-48 sm:h-52 overflow-hidden"><img src="${attr(base + i.image)}" alt="${attr(i.title)}" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700"></div>
      ${forras}
      <div class="rcx-regio-szoveg relative z-[1] -mt-16 flex-1 px-5 pb-5 pt-12">
        <div class="w-10 h-10 rounded-xl ${col.bg} flex items-center justify-center ${col.icon} text-base mb-2.5 shadow-sm"><i class="fa-solid ${i.icon}"></i></div>
        <h3 class="font-extrabold text-gray-900 mb-1.5">${esc(i.title)}</h3>
        <p class="text-gray-700 text-sm leading-relaxed">${esc(i.text)}</p>
      </div>
    </article>`;
}
