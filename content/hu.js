const shared = {
  brand: 'ReComplex',
  legalLine: 'ReComplex Kft · Dunaszeg, Magyarország',
  email: 'hello@recomplex.hu',
  domain: 'recomplex.hu',
  footerNote: 'A szolgáltatási ágak jelenleg kialakítás / fejlesztés alatt állnak.',
  nav: [
    { label: 'Főoldal', href: '/' },
    { label: 'Szolgáltatások', href: '/#szolgaltatasok' },
    { label: 'ReActive', href: '/reactive/' },
    { label: 'ReMovePain', href: '/removepain/' },
    { label: 'ReSauna', href: '/resauna/' },
    { label: 'ReFuel', href: '/refuel/' },
    { label: 'ReNTer', href: '/renter/' },
    { label: 'Departify', href: '/departify/' },
  ],
};

const legal = {
  title: 'Jogi tájékoztató',
  intro: 'A weboldal üzemeltetőjének és az adatkezelés alapvető információinak összefoglalója.',
  updated: 'Utolsó frissítés: 2026. november 28.',
  sections: [
    { h:'Üzemeltető', p:['ReComplex Kft (Trading and Services Limited Liability)','Székhely: Deák Ferenc utca 13, 9174 Dunaszeg, Magyarország','Cégjegyzékszám: 0809012945 · Adószám: 10702545-2-08 · EU VAT: HU10702545','Tulajdonos: Ágoston Zoltán · E-mail: hello@recomplex.hu'] },
    { h:'Tartalom és felelősség', p:['A weboldalon szereplő információk tájékoztató jellegűek. A „Kialakítás alatt” jelölésű szolgáltatások még nem elérhetők.'] },
    { h:'Adatvédelem és sütik', p:['Személyes adatot csak a szükséges mértékben kezelünk a GDPR szerint. A weboldal nem használ hirdetési/profilozó sütiket. Kapcsolat: hello@recomplex.hu'] },
  ],
};

const site = {
  ...shared,
  legal,
  seo: {
    title: 'ReComplex Kft. | Életminőség. Egészség. Technológia.',
    description: 'A ReComplex egy komplex szolgáltatási ökoszisztéma, amely az egészségtől a regeneráción át a vállalati hatékonyságig nyújt modern megoldásokat.',
  },
  home: {
    eyebrow: 'ReComplex Kft. · Ecosystem & Ventures',
    title: 'Életminőség. Egészség. Technológia.',
    lead: 'A ReComplex egy komplex szolgáltatási ökoszisztéma, amely az egészségtől a regeneráción át a vállalati hatékonyságig nyújt modern megoldásokat.',
    primaryCta: { label: 'Szolgáltatások megtekintése', href: '#szolgaltatasok' },
    secondaryCta: { label: 'Kapcsolat', href: '#kapcsolat' },
    heroImage: 'assets/img/upload-2.png',
    stats: [
      { value: '6', label: 'részleg' },
      { value: '1', label: 'ökoszisztéma' },
      { value: 'HU', label: 'magyar fókusz' },
    ],
    divisions: [
      { slug:'reactive', name:'ReActive Fitness GYM', short:'Fitness', desc:'Modern edzőtér-koncepció, funkcionális edzés, erő és teljesítmény.', href:'/reactive/', image:'assets/img/upload-1.png', status:'Kialakítás alatt' },
      { slug:'removepain', name:'ReMovePain', short:'Gyógytorna', desc:'Mozogj újra fájdalom nélkül! Személyre szabott gyógytorna és fizioterápia.', href:'/removepain/', image:'assets/img/upload-3.png', status:'Kialakítás alatt' },
      { slug:'resauna', name:'ReSauna', short:'Wellness', desc:'Rooftop szauna és regeneráció. Prémium wellness élmény.', href:'/resauna/', image:'assets/img/upload-4.png', status:'Kialakítás alatt' },
      { slug:'refuel', name:'ReFuel', short:'Healthy Food', desc:'Egészséges ételek, italok és street food – tudatosan, gyorsan.', href:'/refuel/', image:'assets/img/upload-5.png', status:'Kialakítás alatt' },
      { slug:'renter', name:'ReNTer', short:'Bérlés', desc:'Eszköz-, tér- és szolgáltatásbérlés egyszerűen.', href:'/renter/', image:'assets/img/upload-1.png', status:'Kialakítás alatt' },
      { slug:'departify', name:'Departify', short:'Business OS', desc:'AI-alapú Business Operating System vállalkozásoknak. Powered by ReComplex.', href:'/departify/', image:'assets/img/upload-2.png', status:'Külön ágazat', accent:true },
    ],
    about: {
      title: 'Szolgáltatási ökoszisztémánk',
      lead: 'Komplex megoldások az aktív élethez és a modern üzlethez. Minden részleg külön oldalt és külön fókuszt kap, közös ReComplex minőséggel.',
      points: [
        { title:'Egészség és életminőség', text:'Mozgás, regeneráció, fájdalommentesség és tudatos táplálkozás egy rendszerben.' },
        { title:'Technológia és hatékonyság', text:'A Departify külön digitális ágazatként ad modern vállalati operációs megoldást.' },
        { title:'Közösség és partnerség', text:'Fenntartható, prémium szolgáltatások, OMTG technológiai kivitelezéssel.' },
      ],
    },
    contact: { title:'Kapcsolat', lead:'Érdekel a ReComplex vagy valamelyik részleg? Írj nekünk.', email:'hello@recomplex.hu', partner:'Digitális kivitelező partner: OMTG', partnerHref:'https://omtg.hu' },
  },
  pages: {
    reactive: {
      slug:'reactive', href:'/reactive/', menu:'ReActive', eyebrow:'ReComplex részleg', title:'ReActive Fitness GYM', subtitle:'Edzés. Erő. Teljesítmény.', lead:'Modern edzőtér-koncepció, ahol a funkcionális edzés, az erőfejlesztés és a tudatos mozgás találkozik.', image:'assets/img/upload-1.png', status:'Kialakítás alatt',
      highlights:[{title:'Funkcionális edzés',text:'Mindennapi mozgásminőség és teljesítmény fejlesztése.'},{title:'Erő & kondíció',text:'Progresszív, tudatos erőfejlesztés és edzésprogramok.'},{title:'Közösség',text:'Motiváló tér a következetes fejlődéshez.'}],
      details:['Modern edzőtér és szabad súlyos zóna','Funkcionális és erőalapú edzéskoncepció','Kapcsolódás a ReComplex regenerációs és táplálkozási ágaihoz'],
      cta:{label:'Vissza a főoldalra', href:'/'},
    },
    removepain: {
      slug:'removepain', href:'/removepain/', menu:'ReMovePain', eyebrow:'ReComplex részleg', title:'ReMovePain', subtitle:'Mozogj újra fájdalom nélkül!', lead:'Személyre szabott gyógytorna és fizioterápia a fájdalommentes mozgásért.', image:'assets/img/upload-3.png', status:'Kialakítás alatt',
      external:{label:'removepain.hu', href:'https://removepain.hu'},
      highlights:[{title:'Személyre szabott terápia',text:'Egyéni állapotfelmérésre épülő kezelési terv.'},{title:'Gyógytorna fókusz',text:'A fájdalom okának kezelése, nem csak a tüneteké.'},{title:'Szakmai támogatás',text:'Emberközpontú, szakszerű kísérés.'}],
      details:['Gyógytorna és fizioterápiás állapotfelmérés','Személyre szabott mozgásprogram','Önálló jelenlét: removepain.hu'],
      cta:{label:'Megnyitom a removepain.hu-t', href:'https://removepain.hu', external:true},
    },
    resauna: {
      slug:'resauna', href:'/resauna/', menu:'ReSauna', eyebrow:'ReComplex részleg', title:'ReSauna', subtitle:'Rooftop szauna és regeneráció.', lead:'Prémium szauna- és wellness élmény a regeneráció, feltöltődés és tudatos pihenés támogatására.', image:'assets/img/upload-4.png', status:'Kialakítás alatt',
      highlights:[{title:'Prémium wellness',text:'Igényes környezet a testi-lelki feltöltődéshez.'},{title:'Regeneráció',text:'Az aktív életmód természetes kiegészítője.'},{title:'Rooftop élmény',text:'Különleges atmoszféra, tudatos pihenés.'}],
      details:['Szauna és regenerációs koncepció','Kapcsolódás a ReActive edzésekhez','Prémium, modern wellness környezet'],
      cta:{label:'Vissza a főoldalra', href:'/'},
    },
    refuel: {
      slug:'refuel', href:'/refuel/', menu:'ReFuel', eyebrow:'ReComplex részleg', title:'ReFuel', subtitle:'Egészséges energia. Street food formában.', lead:'Egészséges ételek, italok és street food – gyorsan, tudatosan, az aktív életmódhoz illeszkedve.', image:'assets/img/upload-5.png', status:'Kialakítás alatt',
      highlights:[{title:'Egészséges street food',text:'Gyors, finom, tudatos fogások.'},{title:'Funkcionális italok',text:'Shake-ek, frissítők, energiadús opciók.'},{title:'Aktív életmód',text:'Táplálás, ami támogatja a teljesítményt.'}],
      details:['Egészséges étel- és italkoncepció','Street food formátum','Összhang a ReComplex ökoszisztémával'],
      cta:{label:'Vissza a főoldalra', href:'/'},
    },
    renter: {
      slug:'renter', href:'/renter/', menu:'ReNTer', eyebrow:'ReComplex részleg', title:'ReNTer', subtitle:'Eszköz-, tér- és szolgáltatásbérlés egyszerűen.', lead:'A ReNTer a ReComplex bérleti részlege: eszközök, terek és szolgáltatások rugalmas, átlátható bérlése.', image:'assets/img/upload-1.png', status:'Kialakítás alatt',
      highlights:[{title:'Eszközbérlés',text:'Szükséges eszközök rugalmas hozzáféréssel.'},{title:'Térbérlés',text:'Helyiségek, terek igény szerinti használata.'},{title:'Egyszerű folyamat',text:'Átlátható, gyors bérlési megoldások.'}],
      details:['Eszköz-, tér- és szolgáltatásbérlés','B2B és B2C irányok','Kialakítás alatt lévő új ReComplex ág'],
      cta:{label:'Vissza a főoldalra', href:'/'},
    },
    departify: {
      slug:'departify', href:'/departify/', menu:'Departify', eyebrow:'Külön digitális ágazat', title:'Departify', subtitle:'Business Operating System vállalkozásoknak.', lead:'A Departify a ReComplex teljesen elkülönülő digitális ágazata: AI-alapú üzleti operációs rendszer, ahol a digitális csapat dolgozik, a tulajdonos pedig jóváhagy.', image:'assets/img/upload-2.png', status:'Powered by ReComplex',
      external:{label:'departify.app', href:'https://departify.app'},
      highlights:[{title:'Digitális osztályok',text:'Marketing, értékesítés, admin és operatív feladatok.'},{title:'Jóváhagyás-alapú kontroll',text:'A fontos döntések az embernél maradnak.'},{title:'Teljesen külön ágazat',text:'Önálló termék és márka, ReComplex alapokon.'}],
      details:['AI-alapú Business Operating System','Önálló termék: departify.app','A ReComplex digitális/technológiai ágazata'],
      cta:{label:'Megnyitom a departify.app-ot', href:'https://departify.app', external:true},
      separate:true,
    },
  },
};
const visuals = {
 reactive: ['upload-1.png','reactive-content.jpg','#e85d04','Edzés, erő és tudatos mozgás.'],
 removepain: ['upload-5.png','removepain-original.jpg','#087f80','Mozogj újra fájdalom nélkül!'],
 resauna: ['upload-4.png','resauna-content.jpg','#b76a20','Regeneráció új szinten.'],
 refuel: [null,'refuel-content.jpg','#548200','Egészség, energia, élmény.'],
 renter: ['upload-3.png','renter-content.jpg','#0865b8','Te hozod az ügyfelet, mi adjuk a teret.'],
 departify: [null,null,'#087f80','Intelligens vállalati működés.']
};
for (const d of site.home.divisions) {
 const [logo,image,accent,headline] = visuals[d.slug];
 Object.assign(d,{logo,image,accent,headline});
 Object.assign(site.pages[d.slug],{logo,image,accent,headline});
}
site.home.title='Életminőség. Egészség. Technológia.';
site.home.divisions.find(d=>d.slug==='removepain').status='Elérhető · új weboldal készül';
Object.assign(site.pages.removepain,{
 status:'Időpontfoglalás elérhető', lead:'Személyre szabott fizioterápiás állapotfelmérés és kezelés Győrben, Csatári-Székely Ágota okleveles fizioterapeuta (MSc) közreműködésével.',
 highlights:[{title:'Állkapocs',text:'Fizioterápiás állapotfelmérés és kezelés.'},{title:'Gerinc',text:'Személyre szabott mozgásterápia.'},{title:'Láb',text:'A láb mozgásfunkcióinak támogatása.'}],
 details:['9022 Győr, Rákóczi Ferenc u. 44/1','Hétfő, kedd és csütörtök: 9:00–16:00','Telefon: +36 30 753 6557 · agotorna@gmail.com'],
 cta:{label:'Időpontfoglalás a hivatalos oldalon',href:'https://removepain.hu/',external:true}
});
Object.assign(site.pages.refuel,{lead:'Friss smoothie-k, tápláló shake-ek és egészségtudatos street food falatok az aktív mindennapokhoz. A dunaszegi koncepció kialakítás alatt áll.',highlights:[{title:'Smoothie-k',text:'Gyümölcsös és zöldséges frissítők.'},{title:'Shake-ek',text:'Tápláló italok az aktív életmódhoz.'},{title:'Bites & street food',text:'Wrapek, saláták és könnyű falatok – tervezett kínálat.'}]});
Object.assign(site.pages.departify,{lead:'A Departify először megismeri a vállalkozásod működését, majd az elemzés alapján javasol intelligens üzleti részlegeket. A döntés és a jóváhagyás nálad marad.',highlights:[{title:'Üzleti diagnosztika',text:'A napi feladatok, folyamatok és eszközök feltérképezése.'},{title:'Intelligens részlegek',text:'Marketing, értékesítés, tartalom, operáció, ügyfélszolgálat és adminisztráció.'},{title:'Te döntesz',text:'Az elemzés után csak a szükséges részlegeket aktiválod.'}],details:['Ötperces, ingyenes diagnosztika a hivatalos oldalon','A folyamatok és prioritások elemzése','Javaslat és opcionális aktiválás'],cta:{label:'Üzleti diagnosztika indítása',href:'https://app.departify.app/',external:true}});
site.footerNote='A ReComplex portfóliójának több részlege kialakítás alatt áll.';
export default site;
