const shared = {
  brand: 'ReComplex',
  legalLine: 'ReComplex Kft · Dunaszeg, Magyarország',
  email: 'hello@recomplex.hu',
  domain: 'recomplex.hu',
  footerNote: 'A portfólió több részlege jelenleg kialakítás alatt áll.',
  nav: [
    { label: 'Kezdőlap', href: '/' },
    { label: 'Szolgáltatások', href: '/#szolgaltatasok', dropdown: true },
    { label: 'Departify', href: '/departify/' },
    { label: 'ReNTer', href: '/renter/' },
    { label: 'Rólunk', href: '/#rolunk' },
    { label: 'Kapcsolat', href: '/#kapcsolat' },
  ],
  serviceBar: [
    { slug:'reactive', name:'ReActive', sub:'Fitness GYM', href:'/reactive/', icon:'fa-person-running', color:'orange' },
    { slug:'removepain', name:'ReMovePain', sub:'Fizioterápia', href:'/removepain/', icon:'fa-hand-holding-medical', color:'teal' },
    { slug:'resauna', name:'ReSauna', sub:'Rooftop Sauna', href:'/resauna/', icon:'fa-hot-tub-person', color:'amber' },
    { slug:'refuel', name:'ReFuel', sub:'Health Food', href:'/refuel/', icon:'fa-blender', color:'lime' },
    { slug:'renter', name:'ReNTer', sub:'Tér- és eszközbérlés', href:'/renter/', icon:'fa-key', color:'sky' },
    { slug:'departify', name:'Departify', sub:'Business OS', href:'/departify/', icon:'fa-layer-group', color:'violet' },
  ],
};

const legal = {
  title: 'Jogi tájékoztató',
  intro: 'A weboldal üzemeltetőjének és az adatkezelés alapvető információinak összefoglalója.',
  updated: 'Utolsó frissítés: 2026. november 28.',
  sections: [
    { h:'Üzemeltető', p:['ReComplex Kft (Trading and Services Limited Liability)','Székhely: Deák Ferenc utca 13, 9174 Dunaszeg, Magyarország','Cégjegyzékszám: 0809012945 · Adószám: 10702545-2-08 · EU VAT: HU10702545','Tulajdonos: Ágoston Zoltán · E-mail: hello@recomplex.hu'] },
    { h:'Tartalom és felelősség', p:['A weboldalon szereplő információk tájékoztató jellegűek. A „Hamarosan nyitunk” / „Kialakítás alatt” jelölésű szolgáltatások még nem elérhetők.'] },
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
    eyebrow: 'RECOMPLEX KFT.',
    titleLine1: 'Életminőség.',
    titleLine2: 'Egészség. Technológia.',
    titleAccent: 'Egy helyen.',
    lead: 'A ReComplex egy komplex szolgáltatási ökoszisztéma, amely az egészségtől a regeneráción át a vállalati hatékonyságig nyújt modern megoldásokat.',
    ctaPrimary: { label: 'Fedezd fel szolgáltatásainkat', href: '#szolgaltatasok' },
    ctaSecondary: { label: 'Rólunk', href: '#rolunk' },
    heroImage: 'assets/img/upload-2.png',
    ecosystemTitle: 'SZOLGÁLTATÁSI ÖKOSZISZTÉMÁNK',
    ecosystemLead: 'Komplex megoldások az aktív élethez és a modern üzlethez.',
    features: [
      { icon:'fa-brain', title:'AI-alapú megoldások', color:'violet' },
      { icon:'fa-heart-pulse', title:'Egészség és életminőség', color:'teal' },
      { icon:'fa-layer-group', title:'Integrált szolgáltatások', color:'sky' },
      { icon:'fa-rocket', title:'Vállalati hatékonyság', color:'orange' },
      { icon:'fa-leaf', title:'Fenntartható szemlélet', color:'lime' },
      { icon:'fa-users', title:'Közösség és partnerség', color:'indigo' },
    ],
    bottomTitle: 'Egy komplex ökoszisztéma, valódi értékkel.',
    bottomLead: 'Fedezd fel, hogyan kapcsolódnak össze szolgáltatásaink a Te életedben vagy vállalkozásodban.',
    about: {
      title: 'Rólunk',
      lead: 'A ReComplex nem egyetlen szolgáltatás, hanem egy gondosan felépített ökoszisztéma. Célunk, hogy az egészség, a regeneráció, a táplálkozás és a digitális hatékonyság egy közös, prémium minőségű rendszerben találkozzon. Szolgáltatásaink bevezetése folyamatban van: lépésről lépésre építjük fel és indítjuk el őket.',
      points: [
        { title:'Egészség és életminőség', text:'Mozgás, regeneráció, fájdalommentesség és tudatos táplálkozás egy rendszerben.' },
        { title:'Technológia és hatékonyság', text:'A Departify külön digitális ágazatként ad modern vállalati operációs megoldást.' },
        { title:'Folyamatos bevezetés', text:'A részlegek megvalósítása folyamatban van, és fokozatosan nyitnak meg.' },
      ],
    },
    team: {
      kicker: 'A CSAPAT',
      people: [
        { name:'Ágoston Zoltán', role:'Tulajdonos, ügyvezető · ReComplex Kft.', roleColor:'text-orange-600', grad:'from-orange-500 to-amber-500',
          text:'A ReComplex Kft. alapítója és vezetője, a cég minden részlegének gazdája. Webfejlesztőként az OMTG-vel építi a ReComplex digitális felületeit, a Departifyban pedig társfejlesztőként dolgozik.',
          tags:['ReComplex Kft.','Webfejlesztés · OMTG','Departify társfejlesztő'], link:{ label:'omtg.hu', href:'https://omtg.hu' } },
        { name:'Valentin Buibar', role:'Alapító, vezető fejlesztő · Departify', roleColor:'text-violet-600', grad:'from-violet-600 to-indigo-600',
          text:'A Departify alapítója és vezető fejlesztője. Ő felel a kisvállalkozásoknak készülő vállalatirányítási szoftver termékéért és fejlesztéséért.',
          tags:['Departify'], link:{ label:'departify.app', href:'https://www.departify.app/hu' } },
      ],
    },
    contact: { title:'Kapcsolat', lead:'Érdekel a ReComplex vagy valamelyik részleg? Írj nekünk.', email:'hello@recomplex.hu', partner:'Digitális kivitelező partner: OMTG', partnerHref:'https://omtg.hu' },
  },
  cards: {
    reactive: { name:'ReActive Fitness GYM', short:'Mozgás. Regeneráció. Eredmény.', href:'/reactive/', image:'assets/img/reactive-character.jpg', fit:'cover', color:'orange', logo:'ReActive', logoSub:'FITNESS' },
    removepain: { name:'ReMovePain', short:'Mozogj újra fájdalom nélkül!', href:'/removepain/', image:'assets/img/removepain-original.jpg', fit:'cover', color:'teal', logo:'ReMovePain', logoSub:'FIZIOTERÁPIA' },
    resauna: { name:'ReSauna', short:'Rooftop szauna és regeneráció.', href:'/resauna/', image:'assets/img/resauna-character.jpg', fit:'cover', color:'amber', logo:'ReSauna', logoSub:'ROOFTOP SAUNA' },
    refuel: { name:'ReFuel', short:'Egészséges ételek, italok és street food.', href:'/refuel/', image:'assets/img/refuel-character.jpg', fit:'cover', color:'lime', logo:'reFuel', logoSub:'SMOOTHIES · SHAKES · BITES' },
    renter: { name:'reNTer', short:'Eszköz-, tér- és szolgáltatásbérlés egyszerűen.', href:'/renter/', image:'assets/img/renter-content.jpg', fit:'cover', color:'sky', logo:'reNTer', logoSub:'BÉRLÉS' },
    departify: { name:'Departify', short:'Vállalatirányítási szoftver kisvállalkozásoknak, digitális csapattal.', href:'/departify/', image:'assets/img/departify-logo-circle.png', fit:'contain', color:'violet', logo:'DEPARTIFY', logoSub:'Business Operating System' },
  },
  pages: {
    reactive: {
      slug:'reactive', href:'/reactive/', eyebrow:'ReComplex Health Division', logo:'ReActive', logoSub:'FITNESS & RECOVERY', title:'Aktív élet egyensúlyban.', lead:'Edzés, mozgásfejlesztés és regeneráció egyetlen rendszerben – az egészségesebb, energikusabb mindennapokért.', image:'assets/img/reactive-character.jpg', fit:'cover', color:'orange',
      ctas:[{label:'Időpontfoglalás', icon:'fa-calendar-check', primary:true},{label:'Bemutató videó', icon:'fa-play', primary:false}],
      stats:[{label:'Pulzus', value:'132 bpm'},{label:'Kalória', value:'418 kcal'},{label:'Edzésidő', value:'45 perc'},{label:'Regeneráció', value:'92%'}],
      features:[{icon:'fa-dumbbell', title:'Edzésprogramok', text:'Személyre szabott erőnléti és funkcionális edzések.'},{icon:'fa-person-running', title:'Mozgásfejlesztés', text:'Mobilitás, stabilitás és teljesítményjavítás.'},{icon:'fa-spa', title:'Regeneráció', text:'Gyorsabb felépülés és jobb közérzet.'},{icon:'fa-shield-heart', title:'Megelőzés', text:'Sérülésmegelőzés, hosszú távú egészség.'}],
      sections:[],
    },
    removepain: {
      slug:'removepain', href:'/removepain/', eyebrow:'ReComplex Health Division', logo:'ReMovePain', logoSub:'MOZOGJ ÚJRA FÁJDALOM NÉLKÜL!', title:'Személyre szabott fizioterápia a fájdalommentes, aktív életért.', status:'Időpontfoglalás elérhető', statusTone:'live', lead:'Személyre szabott fizioterápiás állapotfelmérés és kezelés Győrben, Csatári-Székely Ágota okleveles fizioterapeuta (MSc) közreműködésével.', image:'assets/img/removepain-original.jpg', fit:'cover', color:'teal',
      ctas:[{label:'Időpontfoglalás', icon:'fa-calendar-check', primary:true},{label:'Szolgáltatások', icon:'fa-list', primary:false}],
      stats:[{label:'Okleveles fizioterapeuta', value:'MSc'},{label:'Rákóczi Ferenc u. 44/1.', value:'Győr'},{label:'Hétfő, kedd, csütörtök · 9:00–16:00', value:'Rendelés'},{label:'Gyors és egyszerű', value:'Online foglalás'}],
      socials:[{type:'facebook', icon:'fa-facebook-f', label:'ReMovePain a Facebookon', href:'https://www.facebook.com/profile.php?id=61588597310759'},{type:'instagram', icon:'fa-instagram', label:'ReMovePain az Instagramon', href:'https://www.instagram.com/removepain.hu/'},{type:'whatsapp', icon:'fa-whatsapp', label:'Írj WhatsAppon', href:'https://wa.me/36307536557'}],
      features:[],
      specialties:[{icon:'fa-tooth', title:'Állkapocs kezelések', text:'Ízületi diszfunkciók, feszültség és fájdalom csökkentése.'},{icon:'fa-bone', title:'Gerinc terápia', text:'Tartásjavítás, mozgásfunkció helyreállítás, fájdalomkezelés.'},{icon:'fa-shoe-prints', title:'Láb és terhelés', text:'Mozgáselemzés, láb funkciójának optimalizálása.'}],
      doctor:{ name:'Csatári-Székely Ágota', role:'Okleveles fizioterapeuta (MSc)', phone:'+36 30 75 36 557', email:'agotorna@gmail.com', address:'9022 Győr, Rákóczi Ferenc u. 44/1.', hours:[{d:'Hétfő',h:'9:00 – 16:00'},{d:'Kedd',h:'9:00 – 16:00'},{d:'Szerda',h:'zárva'},{d:'Csütörtök',h:'9:00 – 16:00'},{d:'Péntek',h:'zárva'},{d:'Szombat',h:'zárva'},{d:'Vasárnap',h:'zárva'}] },
      external:{label:'removepain.hu', href:'https://removepain.hu'},
    },
    resauna: {
      slug:'resauna', href:'/resauna/', eyebrow:'ReComplex Wellness Division', logo:'ReSauna', logoSub:'ROOFTOP SAUNA', title:'Regeneráció új szinten.', lead:'Prémium szaunaélmény modern környezetben, a mozgás, regeneráció és mentális feltöltődés tökéletes kiegészítője.', image:'assets/img/resauna-character.jpg', fit:'cover', color:'amber',
      ctas:[{label:'Hamarosan nyitunk', icon:'fa-calendar-check', primary:true},{label:'Értesítést kérek', icon:'fa-bell', primary:false}],
      stats:[{label:'Finn szauna', value:'90°C'},{label:'Bio szauna', value:'60°C'},{label:'Infraszauna', value:'40–50°C'}],
      features:[{icon:'fa-spa', title:'Regeneráció', text:'Gyorsabb izomregeneráció és jobb közérzet.'},{icon:'fa-shield-heart', title:'Egészség', text:'Immunrendszer erősítése és stresszcsökkentés.'},{icon:'fa-brain', title:'Mentális feltöltődés', text:'Pihenés, fókusz, kiegyensúlyozottság.'},{icon:'fa-users', title:'Közösség', text:'Egy inspiráló, aktív életmód részeként.'}],
      sections:[],
    },
    refuel: {
      slug:'refuel', href:'/refuel/', eyebrow:'ReComplex Food Division', logo:'reFuel', logoSub:'SMOOTHIES · SHAKES · BITES', title:'Egészség, energia, élmény.', lead:'Friss smoothie-k, tápláló shake-ek és egészségtudatos street food falatok az aktív mindennapokhoz. A dunaszegi koncepció kialakítás alatt áll.', image:'assets/img/refuel-character.jpg', fit:'cover', color:'lime',
      ctas:[{label:'Nézd meg a kínálatot', icon:'fa-blender', primary:true},{label:'Hol találsz minket?', icon:'fa-location-dot', primary:false}],
      stats:[{label:'frissen készül', value:'Smoothie-k'},{label:'fehérjével', value:'Shake-ek'},{label:'könnyedén', value:'Bite-ek'},{label:'mindennap', value:'Menük'}],
      features:[{icon:'fa-blender', title:'Smoothie-k', text:'Friss gyümölcsből.'},{icon:'fa-mug-hot', title:'Shake-ek', text:'Fehérje, energia, regeneráció.'},{icon:'fa-utensils', title:'Bite-ek', text:'Könnyű, tápláló ételek.'},{icon:'fa-bowl-food', title:'Egészséges menük', text:'Fit és kiegyensúlyozott választék.'}],
      sections:[],
    },
    renter: {
      slug:'renter', href:'/renter/', eyebrow:'ReComplex Rental Division', logo:'reNTer', logoSub:'TE HOZOD AZ ÜGYFELET, MI ADJUK A TERET.', title:'Bérelj teret, eszközt, szobát vagy felszerelést – rugalmasan!', lead:'A reNTer a ReComplex rugalmas bérleti részlege: eszközök, terek és szolgáltatások egyszerű, átlátható bérlése.', image:'assets/img/renter-content.jpg', fit:'cover', color:'sky',
      ctas:[{label:'Foglalás', icon:'fa-calendar-check', primary:true},{label:'Bérlés', icon:'fa-key', primary:false}],
      stats:[{label:'Irodák, tárgyalók', value:'Terek'},{label:'Gépek, eszközök', value:'Bérlés'},{label:'Rugalmas használat', value:'Szobák'},{label:'Teljes körű', value:'Felszerelés'}],
      features:[{icon:'fa-house', title:'Terek', text:'Irodák, tárgyalók, rendezvényterek.'},{icon:'fa-screwdriver-wrench', title:'Eszközök', text:'Gépek és felszerelések rugalmasan.'},{icon:'fa-bed', title:'Szobák', text:'Igény szerinti használat.'},{icon:'fa-box', title:'Felszerelések', text:'Bérlés egyszerűen.'}],
      sections:[],
    },
    departify: {
      slug:'departify', href:'/departify/', eyebrow:'Külön digitális ágazat', logo:'DEPARTIFY', logoSub:'Business Operating System', title:'Business Operating System vállalkozásoknak.', lead:'Kilenc eszköz helyett egyetlen rendszer: ügyfelek, számlák, közösségi média, naptár és webshop egy helyen. A munkát mesterséges intelligenciával működő asszisztensek végzik, te csak jóváhagyod.', image:'assets/img/departify-logo-circle.png', fit:'contain', color:'violet', separate:true,
      ctas:[{label:'departify.app', icon:'fa-globe', primary:true},{label:'Powered by ReComplex', icon:'fa-bolt', primary:false}],
      stats:[{label:'Business Health', value:'92%'},{label:'Osztályok', value:'6'},{label:'AI Assistant', value:'24/7'},{label:'Folyamatok', value:'automatizálva'}],
      features:[{icon:'fa-bullhorn', title:'Marketing', text:'Kampányok, tartalom, jóváhagyás.'},{icon:'fa-chart-line', title:'Sales', text:'Értékesítés és ügyfélkezelés.'},{icon:'fa-gear', title:'Operations', text:'Működési folyamatok.'},{icon:'fa-clipboard', title:'Administration', text:'Adminisztráció és dokumentumok.'},{icon:'fa-pen-nib', title:'Content', text:'Tartalomkészítés és ütemezés.'},{icon:'fa-headset', title:'Customer Care', text:'Ügyfélszolgálat és támogatás.'}],
      external:{label:'departify.app', href:'https://www.departify.app/hu'},
    },
  },
};

site.cards.reactive.short='0–24 órás, személyzet nélküli edzőterem bérletes rendszerrel (tervezett).';
site.cards.reactive.image='assets/img/reactive-content.jpg';
Object.assign(site.pages.reactive,{
 title:'Edzés a saját ritmusodban. 24/7.',
 logoSub:'FITNESS GYM · SELF-SERVICE',
 lead:'A ReActive Fitness GYM tervezett koncepciója a hét minden napján, napi 24 órában elérhető, személyzet nélküli, önkiszolgáló edzőterem. Edzés akkor, amikor neked megfelel – a megszokott nyitvatartási korlátok nélkül.',
 image:'assets/img/reactive-content.jpg',
 ctas:[{label:'Érdeklődés a nyitásról',icon:'fa-envelope',primary:true},{label:'Hogyan működik?',icon:'fa-circle-info',primary:false}],
 stats:[{label:'Nyitvatartás a hét minden napján',value:'0–24'},{label:'Rugalmas bérletek',value:'Bérletes'},{label:'Személyzet nélküli működés',value:'Önkiszolgáló'},{label:'Okos öltözőszekrények',value:'Automatizált'}],
 features:[
  {icon:'fa-clock',title:'0–24 órás nyitvatartás',text:'A tervek szerint a hét minden napján, éjjel-nappal edzhetsz.'},
  {icon:'fa-id-card',title:'Bérletes rendszer',text:'Rugalmas bérletek egyszerű online vásárlással és megújítással.'},
  {icon:'fa-mobile-screen',title:'Digitális beléptetés',text:'Belépés a bérleteddel – recepció és sorban állás nélkül.'},
  {icon:'fa-lock',title:'Automatizált szekrények',text:'Kulcs nélküli, okos öltözőszekrények, a bérletedhez kötve.'},
  {icon:'fa-user-check',title:'Személyzet nélküli működés',text:'Önálló használatra kialakított terek és edzőeszközök.'},
  {icon:'fa-shield-halved',title:'Biztonság',text:'Folyamatos megfigyelés és segélyhívási lehetőség a nap 24 órájában.'},
  {icon:'fa-dumbbell',title:'Erő és állóképesség',text:'Erőnléti, kardió- és funkcionális edzésre tervezett környezet.'},
  {icon:'fa-heart-pulse',title:'Mozgás és regeneráció',text:'Kapcsolódás a ReComplex egészség- és wellness-szolgáltatásaihoz.'}
 ]
});
site.pages.departify.stats=[{label:'Első lépés',value:'Diagnosztika'},{label:'Üzleti területek',value:'6'},{label:'Döntés',value:'Emberi kontroll'}];
site.nav=[{label:'Kezdőlap',href:'/'},{label:'Egészség és fitness',href:'/#szolgaltatasok',dropdown:true},{label:'Technológia',href:'/#technologia'},{label:'Departify',href:'/departify/'},{label:'Rólunk',href:'/#rolunk'},{label:'Kapcsolat',href:'/#kapcsolat'}];
export default site;
