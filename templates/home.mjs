import { esc, attr } from '../lib/html.mjs';
import { head, header, footer } from './parts.mjs';

export function renderHome(site, { base = '', path = '/' }) {
  const h = site.home;
  const cards = h.divisions.map(d => `
    <a href="${attr(base + d.href.replace(/^\//,''))}" class="glass-panel rounded-2xl p-6 border border-zinc-800 hover:border-orange-500/50 transition-all group flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 text-xl group-hover:scale-110 transition-transform">
            <i class="fa-solid ${iconFor(d.slug)}"></i>
          </div>
          <span class="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs font-semibold px-3 py-1 rounded-full">${esc(d.status)}</span>
        </div>
        <h4 class="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">${esc(d.name)}</h4>
        <p class="text-zinc-400 text-sm leading-relaxed mb-4">${esc(d.desc)}</p>
      </div>
      <div class="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
        <span>${esc(d.short)}</span>
        <span class="text-orange-400 font-medium flex items-center gap-1">Megnyitás <i class="fa-solid fa-arrow-right text-[10px]"></i></span>
      </div>
    </a>`).join('');

  const dep = site.pages.departify;

  return `${head(site, { title: '', description: site.seo.description, path, base })}
<body class="bg-[#0a0a0a] text-zinc-100 antialiased selection:bg-orange-500 selection:text-white">
${header(site, path, base)}

<!-- Hero -->
<section class="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
  <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-orange-600/10 rounded-full blur-[140px] pointer-events-none"></div>
  <div class="absolute top-1/3 right-0 w-[400px] h-[400px] bg-emerald-600/8 rounded-full blur-[100px] pointer-events-none"></div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
    <div class="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full text-xs font-semibold text-orange-400 mb-6 shadow-inner">
      <i class="fa-solid fa-layer-group"></i> ${esc(h.eyebrow)}
    </div>
    <h1 class="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight text-white mb-6 leading-none">
      ${esc(h.title)}
    </h1>
    <p class="max-w-3xl mx-auto text-lg sm:text-xl text-zinc-400 mb-10 leading-relaxed">
      ${esc(h.lead)}
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a href="#szolgaltatasok" class="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-3">
        <i class="fa-solid fa-grid-2"></i> ${esc(h.primaryCta.label)}
      </a>
      <a href="#kapcsolat" class="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-3">
        <i class="fa-solid fa-envelope text-orange-400"></i> ${esc(h.secondaryCta.label)}
      </a>
    </div>
    <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
      ${h.stats.map(s => `<div class="glass-panel p-4 rounded-xl border border-zinc-800/80"><span class="text-xs text-zinc-500 uppercase tracking-wider block font-medium">${esc(s.label)}</span><span class="text-2xl font-bold text-white mt-1 block">${esc(s.value)}</span></div>`).join('')}
      <div class="glass-panel p-4 rounded-xl border border-zinc-800/80"><span class="text-xs text-zinc-500 uppercase tracking-wider block font-medium">Kivitelező</span><span class="text-sm font-bold text-orange-400 mt-1 block">OMTG</span></div>
    </div>
  </div>
</section>

<!-- Services Grid -->
<section id="szolgaltatasok" class="py-24 bg-zinc-900/50 border-t border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-3xl mx-auto mb-16">
      <h2 class="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-3">ReComplex Portfólió</h2>
      <h3 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">Szolgáltatási ökoszisztémánk</h3>
      <p class="text-zinc-400 text-base">Komplex megoldások az aktív élethez és a modern üzlethez. Minden részleg külön oldalt és külön fókuszt kap.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">${cards}</div>
  </div>
</section>

<!-- ReActive Section -->
<section id="reactive" class="py-24 border-t border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <div class="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full text-xs font-bold text-orange-400 mb-6"><i class="fa-solid fa-dumbbell"></i> FITNESS & RECOVERY</div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">Aktív élet</h2>
        <p class="text-zinc-300 text-lg leading-relaxed mb-6">Edzés, mozgásfejlesztés és regeneráció egyetlen rendszerben – az egészségesebb, energikusabb mindennapokért.</p>
        <div class="grid grid-cols-2 gap-4 text-sm text-zinc-400">
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-orange-400"></i> Edzésprogramok</div>
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-orange-400"></i> Mozgásfejlesztés</div>
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-orange-400"></i> Regeneráció</div>
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-orange-400"></i> Megelőzés</div>
        </div>
        <div class="mt-8">
          <a href="${attr(base)}reactive/" class="bg-orange-600 hover:bg-orange-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-orange-600/30 transition-all inline-flex items-center gap-2">Bővebben a ReActive-ről <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
      <div class="glass-panel rounded-3xl p-3 border border-zinc-800 glow-orange">
        <img src="${attr(base + 'assets/img/upload-1.png')}" alt="ReActive Fitness" class="w-full h-[360px] object-cover rounded-2xl">
      </div>
    </div>
  </div>
</section>

<!-- ReMovePain Section -->
<section id="removepain" class="py-24 bg-zinc-900/40 border-t border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div class="glass-panel rounded-3xl p-3 border border-zinc-800 glow-blue order-2 lg:order-1">
        <img src="${attr(base + 'assets/img/upload-3.png')}" alt="ReMovePain" class="w-full h-[360px] object-cover rounded-2xl">
      </div>
      <div class="order-1 lg:order-2">
        <div class="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-xs font-bold text-blue-400 mb-6"><i class="fa-solid fa-hand-holding-medical"></i> FIZIOTERÁPIA</div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">Mozogj újra fájdalom nélkül!</h2>
        <p class="text-zinc-300 text-lg leading-relaxed mb-6">Személyre szabott fizioterápia a fájdalommentes, aktív életért. Állapotfelmérés, célzott kezelés és mozgásterápia – szakmai odafigyeléssel, modern módszerekkel.</p>
        <div class="grid grid-cols-2 gap-4 text-sm text-zinc-400">
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-blue-400"></i> Személyre szabott terápia</div>
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-blue-400"></i> Fájdalomcsökkentés</div>
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-blue-400"></i> Funkció helyreállítás</div>
          <div class="flex items-center gap-2"><i class="fa-solid fa-check text-blue-400"></i> Prevenció</div>
        </div>
        <div class="mt-8 flex flex-wrap gap-4">
          <a href="${attr(base)}removepain/" class="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all inline-flex items-center gap-2">Bővebben <i class="fa-solid fa-arrow-right"></i></a>
          <a href="https://removepain.hu" target="_blank" class="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all inline-flex items-center gap-2">removepain.hu <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i></a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ReSauna Section -->
<section id="resauna" class="py-24 border-t border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-3xl mx-auto mb-12">
      <div class="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold text-amber-400 mb-6"><i class="fa-solid fa-hot-tub-person"></i> WELLNESS</div>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">Prémium szaunaélmény modern környezetben</h2>
      <p class="text-zinc-400 text-lg">A mozgás, regeneráció és mentális feltöltődés tökéletes kiegészítője. Rooftop szauna és regeneráció.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="glass-panel rounded-2xl p-6 border border-zinc-800 text-center">
        <i class="fa-solid fa-heart-pulse text-amber-400 text-2xl mb-3"></i>
        <h4 class="font-bold text-white mb-2">Regeneráció</h4>
        <p class="text-zinc-400 text-sm">Gyorsabb izomregeneráció és jobb közérzet.</p>
      </div>
      <div class="glass-panel rounded-2xl p-6 border border-zinc-800 text-center">
        <i class="fa-solid fa-shield-virus text-amber-400 text-2xl mb-3"></i>
        <h4 class="font-bold text-white mb-2">Egészség</h4>
        <p class="text-zinc-400 text-sm">Immunrendszer erősítése és stresszcsökkentés.</p>
      </div>
      <div class="glass-panel rounded-2xl p-6 border border-zinc-800 text-center">
        <i class="fa-solid fa-brain text-amber-400 text-2xl mb-3"></i>
        <h4 class="font-bold text-white mb-2">Mentális feltöltődés</h4>
        <p class="text-zinc-400 text-sm">Pihenés, fókusz, kiegyensúlyozottság.</p>
      </div>
      <div class="glass-panel rounded-2xl p-6 border border-zinc-800 text-center">
        <i class="fa-solid fa-bolt text-amber-400 text-2xl mb-3"></i>
        <h4 class="font-bold text-white mb-2">Közérzet</h4>
        <p class="text-zinc-400 text-sm">Egy inspiráló, aktív életmód részeként.</p>
      </div>
    </div>
    <div class="text-center mt-8">
      <a href="${attr(base)}resauna/" class="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-600/30 transition-all inline-flex items-center gap-2">Bővebben a ReSauna-ról <i class="fa-solid fa-arrow-right"></i></a>
    </div>
  </div>
</section>

<!-- ReNTer Section -->
<section id="renter" class="py-24 bg-zinc-900/40 border-t border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <div class="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-4 py-1.5 rounded-full text-xs font-bold text-cyan-400 mb-6"><i class="fa-solid fa-key"></i> BÉRLÉS</div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">Bérelj teret, eszközt, szobát vagy felszerelést – rugalmasan!</h2>
        <p class="text-zinc-300 text-lg leading-relaxed mb-8">Az ReNTer a ReComplex rugalmas bérleti részlege: eszközök, terek és szolgáltatások egyszerű, átlátható bérlése – foglalás vagy hosszabb távú bérlet formájában.</p>
        <div class="flex flex-wrap gap-4">
          <a href="${attr(base)}renter/" class="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-cyan-600/30 transition-all inline-flex items-center gap-2"><i class="fa-solid fa-calendar-check"></i> Foglalás</a>
          <a href="${attr(base)}renter/" class="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all inline-flex items-center gap-2"><i class="fa-solid fa-key"></i> Bérlés</a>
        </div>
      </div>
      <div class="glass-panel rounded-3xl p-8 border border-zinc-800">
        <div class="space-y-4">
          <div class="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <div class="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl"><i class="fa-solid fa-box"></i></div>
            <div><h4 class="font-bold text-white text-sm">Eszközbérlés</h4><p class="text-zinc-400 text-xs">Szükséges eszközök rugalmas hozzáféréssel.</p></div>
          </div>
          <div class="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <div class="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl"><i class="fa-solid fa-door-open"></i></div>
            <div><h4 class="font-bold text-white text-sm">Térbérlés</h4><p class="text-zinc-400 text-xs">Helyiségek, terek igény szerinti használata.</p></div>
          </div>
          <div class="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <div class="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl"><i class="fa-solid fa-handshake"></i></div>
            <div><h4 class="font-bold text-white text-sm">Szolgáltatásbérlés</h4><p class="text-zinc-400 text-xs">Rugalmas, átlátható bérlési megoldások.</p></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Departify Section -->
<section id="departify" class="py-24 relative overflow-hidden bg-[#0c1017] border-t border-zinc-800">
  <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none"></div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div class="glass-panel rounded-3xl p-8 sm:p-12 lg:p-16 border border-emerald-500/30 glow-green">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-bold text-emerald-400 mb-6"><i class="fa-solid fa-bolt"></i> Különálló digitális ágazat</div>
          <h3 class="text-3xl sm:text-4xl font-extrabold text-white mb-6 tracking-tight">Departify<br><span class="text-emerald-400">Business Operating System</span></h3>
          <p class="text-zinc-300 text-base leading-relaxed mb-6">${esc(dep.lead)}</p>
          <div class="space-y-3 mb-8 text-sm text-zinc-300">
            ${dep.highlights.map(x => `<div class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-emerald-400"></i><span>${esc(x.title)} – ${esc(x.text)}</span></div>`).join('')}
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <a href="${attr(base + 'departify/')}" class="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2"><i class="fa-solid fa-arrow-right"></i> Departify oldal</a>
            <a href="https://departify.app" target="_blank" class="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all flex items-center gap-2"><i class="fa-solid fa-globe"></i> departify.app</a>
            <div class="text-xs text-zinc-400 font-mono bg-zinc-900/80 px-4 py-3 rounded-xl border border-zinc-800">Powered by <span class="text-orange-400 font-bold">ReComplex</span></div>
          </div>
        </div>
        <div class="bg-zinc-950 rounded-2xl p-6 border border-zinc-800 font-mono text-xs text-zinc-300 shadow-2xl relative">
          <div class="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
            <div class="flex items-center space-x-2"><div class="w-3 h-3 rounded-full bg-red-500"></div><div class="w-3 h-3 rounded-full bg-amber-500"></div><div class="w-3 h-3 rounded-full bg-emerald-500"></div></div>
            <span class="text-zinc-500 text-[11px]">departify-core.system</span>
          </div>
          <div class="space-y-2 text-zinc-400">
            <p class="text-emerald-400">// ReComplex Digital Division</p>
            <p><span class="text-purple-400">const</span> ecosystem = <span class="text-amber-300">'ReComplex Kft.'</span>;</p>
            <p><span class="text-purple-400">const</span> businessOS = <span class="text-amber-300">'departify.app'</span>;</p>
            <p class="text-zinc-500">--------------------------------------------------</p>
            <p><span class="text-blue-400">status</span>: <span class="text-emerald-400">SEPARATE_DIVISION</span></p>
            <p><span class="text-blue-400">domain</span>: <span class="text-white">departify.app</span></p>
            <p><span class="text-blue-400">engineer</span>: <span class="text-orange-500 font-bold">OMTG (omtg.hu)</span></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- OMTG Section -->
<section id="omtg" class="py-20 bg-zinc-950 border-t border-zinc-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <div class="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full text-xs font-semibold text-orange-400 mb-4"><i class="fa-solid fa-code"></i> Engineering & Infrastructure Partner</div>
    <h3 class="text-2xl sm:text-3xl font-bold text-white mb-4">Kifejlesztette és üzemelteti: OMTG</h3>
    <p class="max-w-2xl mx-auto text-zinc-400 text-sm mb-8 leading-relaxed">A ReComplex digitális ökoszisztémája, a preview/test környezetek és a webes kivitelezés az <a href="https://omtg.hu" target="_blank" class="text-orange-400 font-semibold hover:underline">omtg.hu</a> szakmai irányításával valósul meg.</p>
  </div>
</section>

<!-- Contact Section -->
<section id="kapcsolat" class="py-20 bg-zinc-900/40 border-t border-zinc-800">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="glass-panel rounded-2xl p-8 sm:p-10 border border-zinc-800 text-center">
      <h2 class="text-3xl font-extrabold text-white mb-3">${esc(h.contact.title)}</h2>
      <p class="text-zinc-400 mb-8">${esc(h.contact.lead)}</p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="mailto:${attr(h.contact.email)}" class="bg-orange-600 hover:bg-orange-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all">${esc(h.contact.email)}</a>
        <a href="${attr(h.contact.partnerHref)}" target="_blank" class="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all">${esc(h.contact.partner)}</a>
      </div>
    </div>
  </div>
</section>

${footer(site, base)}
</body>
</html>`;
}

function iconFor(slug) {
  return { reactive: 'fa-dumbbell', removepain: 'fa-hand-holding-medical', resauna: 'fa-hot-tub-person', refuel: 'fa-bowl-food', renter: 'fa-key', departify: 'fa-rocket' }[slug] || 'fa-circle';
}
