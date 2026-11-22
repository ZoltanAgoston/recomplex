// ReComplex Kft — tartalom. Magyar.
// A közös szövegek a Departify deckből származnak, hogy a két termék ugyanúgy szóljon.

export default {
  code: 'hu',
  htmlLang: 'hu',
  url: '/hu/',
  legalUrl: '/legal/hu/',
  locale: 'hu_HU',

  seo: {
    title: 'ReComplex Kft — szoftvercég Magyarországról, a Departify készítője',
    description:
      'A ReComplex Kft szoftvercég Dunaszegen, Magyarországon. A Departifyt készítjük: az kisvállalkozások üzleti operációs rendszere, ahol tíz MI-osztály elvégzi a munkát, a tulajdonos pedig jóváhagyja, ami fontos.',
    ogAlt: 'ReComplex Kft — szoftvercég, Dunaszeg, Magyarország',
  },

  ui: {
    skip: 'Ugrás a tartalomra',
    menu: 'Menü',
    close: 'Bezárás',
    language: 'Nyelv',
    demo: 'Időpontot kérek',
    demoSubject: 'Bemutatókérés — Departify',
    demoBody:
      'Szia,\n\nSzeretnék 20 perces Departify bemutatót kérni.\n\nCég:\nMéret (alkalmazottak):\nMit szeretnénk elsőként delegálni:\n\nÜdvözlettel,\n',
    readDeck: 'Pre-seed deck elolvasása',
    loading: 'Betöltés',
    live: 'Élő',
    newBadge: 'ÚJ',
  },

  nav: [
    { label: 'Miért most', href: '#why-now' },
    { label: 'A termék', href: '#product' },
    { label: 'A stúdió', href: '#studio' },
    { label: 'Befektetők', href: '#investors' },
  ],

  languages: [
    { code: 'en', label: 'English', href: '/' },
    { code: 'hu', label: 'Magyar', href: '/hu/' },
    { code: 'ro', label: 'Română', href: '/ro/' },
    { code: 'es', label: 'Español', href: '/es/' },
  ],

  hero: {
    eyebrow: 'Szoftvercég · Dunaszeg, Magyarország',
    title: 'A céged. Több csapat.',
    titleLead: 'A céged.',
    titleAccent: 'Több csapat.',
    lead:
      'A ReComplex a Departifyt készíti: a kisvállalkozások üzleti operációs rendszere. Tíz MI-osztály, amely elvégzi a munkát, miközben a tulajdonos azt hagyja jóvá, ami számít.',
    ctaPrimary: 'Időpontot kérek',
    ctaSecondary: 'departify.app megnyitása',
    note: 'A termék elkészült és élesben fut. Beta-hozzáférés kérésre.',
  },

  queue: {
    title: 'Jóváhagyások',
    subtitle: 'app.departify.app / jóváhagyások',
    items: [
      { tag: 'E-mail', text: 'Válasz a Martech Ltd-nek — a piszkozat kész' },
      { tag: 'Közösségi', text: 'Instagram poszt · 12. hét' },
      { tag: 'CRM', text: 'Új ügyfél — Nagybáza Kft' },
      { tag: 'Pénzügy', text: 'Számla 2026-0142 · 1.480 €' },
    ],
    approve: 'OK',
    approved: 'Jóváhagyva',
    waiting: 'vár az OK-ra',
    footer: 'Semmi nem hagyja el a céget ezen a képernyőn.',
  },

  problem: {
    eyebrow: 'A probléma',
    title: 'Egy kis cégben a tulajdonos a szűk keresztmetszet.',
    tiles: [
      {
        value: '9',
        label: 'össze nem függő eszköz',
        note: 'ügyfelek, számlák, e-mail, naptár, közösségi média, bolt, HR',
      },
      {
        value: '283 €',
        label: 'havonta szoftverre',
        note: 'mielőtt bárki elvégzett volna valódi munkát',
      },
      {
        value: '0',
        label: 'ember, akinek delegálhatnál',
        note: '3–30 főnél nincs keret minden területhez külön osztályra',
      },
    ],
    source:
      'Nyilvános listaárak, havi számlázás, ellenőrizve 2026. november 19-én. ÁFA nélkül. Egy cég, egy számla, 49 € havi szinttől.',
  },

  whyNow: {
    eyebrow: 'Miért most',
    title: 'Három dolog egyszerre lett igaz — és 2023-ban egyik sem volt az.',
    pillars: [
      {
        n: '01',
        kicker: 'Gazdaságosság',
        title: 'Egy munkatermék egységáraként ~100× olcsóbb lett',
        body:
          'A csúcskategóriás inferencia tokenenként nagyságrendekkel esett 2023 és 2026 között. Ettől lesz az „MI-osztály” demóból 49 €-os előfizetés 78%-os bruttó marzzsal.',
        proof: '0,0625 € — a modellezett MI-költségünk egy befejezett feladatonként',
      },
      {
        n: '02',
        kicker: 'Képesség',
        title: 'Az ügynökök már felelnek, nem csak beszélgetnek',
        body:
          'A megbízható eszközhívás plusz a kötelező jóváhagyási kapu: ez a különbség a javasoló chatbot és a teljesítő osztály között. A kaput mi építettük meg először: 61 eszköz jut el a modellhez, minden kimenő művelet a sorban vár.',
        proof: '61 eszköz · 21 integráció · semmi sem megy ki OK nélkül',
      },
      {
        n: '03',
        kicker: 'Kereslet',
        title: 'A piac maga tanult meg — aztán eladtak neki egy licencet',
        body:
          'A Microsoft számilliók irodai munkatársai elé tett egy MI-asszisztenst, és fejenként számláz érte. A kisvállalkozások már értik az ötletet, és már látták a számlát. Nem fognak fejenként egy asszisztenst kérni. Azt akarják, hogy a munka kész legyen.',
        proof: 'Copilot: 18–21 $ / felhasználó / hó, nyilvános ár alapján',
      },
    ],
    windowLabel: 'Az ablak:',
    windowBody:
      'a képesség pontosan akkor érkezett meg, amikor az ár. Az a cég, amelyik most építi meg a jóváhagyási réteget, megszerzi a bizalmi kapcsolatot, mielőtt a horizontális asszisztensek rájönnének, hogy egy kis cég nem akar fejenként egy asszisztenst.',
    source:
      'Irányított piaci állítások. A feladatonkénti költség és az eszközszám a mi számaink, mérhetők.',
  },

  solution: {
    eyebrow: 'Miért a Departify',
    title: 'Az egész cég egy helyen, digitális csapattal, amely elvégzi a munkát.',
    steps: [
      {
        n: '01',
        title: 'Kérd szóban, ami kell',
        body:
          'A chaten, a saját szavaiddal. A csapat már ismeri az áradataidat, a naptáradat, az ügyfeleidet és a hangnemedet.',
      },
      {
        n: '02',
        title: 'Jóváhagyd, ami fontos',
        body:
          'A levelek, a posztok, az új ügyfelek és minden pénzügyi művelet a Jóváhagyások alatt várakozik. Semmi nem megy ki az OK-d nélkül.',
      },
      {
        n: '03',
        title: 'Nézd meg, mi készült el',
        body:
          'A Kezdőlap megmutatja, mi vár döntésre, és mit végzett el a csapat, amíg máshol voltál.',
      },
    ],
  },

  control: {
    eyebrow: 'Irányítás és bizalom',
    title: 'A csapat elvégzi a munkát. Minden fontos döntés nálad marad.',
    columns: [
      {
        tone: 'auto',
        title: 'Magától elvégzi',
        items: [
          'Olvassa és rendezi a leveleket',
          'Piszkozatokat és ajánlatokat készít',
          'Létrehoz feladatokat és időpontokat',
          'Elemzi a weboldaladat',
          'Naprakészen tartja a nyilvántartásokat',
        ],
      },
      {
        tone: 'ask',
        title: 'Előbb megkérdez',
        items: [
          'Bármelyik e-mail kiküldése',
          'Közösségi média posztolás',
          'Új ügyfél mentése',
          'Írás a dokumentumaidba',
          'Minden, ami pénzhez nyúl',
        ],
      },
      {
        tone: 'owner',
        title: 'Mindig a tiéd',
        items: [
          'Az áraid és a feltételeid',
          'Kinek adsz el',
          'Mi jelenik meg a nevedben',
          'Az adataid, exportálhatóan',
          'A kód, amit neked írtunk',
        ],
      },
    ],
    compliance: [
      'Minden művelet naplózva, visszakereshető és visszavonható',
      'EU-s adat tárolás, GDPR szerint tervezve',
      'Az ember a hurokban architektúra szerint, nem csak szabályzat szerint — így kéri az EU AI Act',
    ],
  },

  product: {
    eyebrow: 'A termék',
    title: 'Tíz osztály. Egy irány.',
    sub:
      'Névvel és munkakörrel rendelkező digitális munkatársak, nem egy promptdoboz. A vezetés kiosztja a munkát, te pedig egyetlen sort látsz.',
    departments: [
      { name: 'Értékesítés', person: 'Marcos', does: 'Megtalálja a potenciális ügyfeleket és előkészíti az ajánlatokat.' },
      { name: 'Ügyfélszolgálat', person: 'Julio', does: 'Rendezi a megkereséseket és megírja a válaszokat.' },
      { name: 'Adminisztráció', person: 'Ana', does: 'E-mail, naptár, dokumentumok és utánkövetés.' },
      { name: 'Marketing', person: 'Elvira', does: 'Tartalom, közösségi média és kampányok.' },
      { name: 'SEO', person: 'Sandra', does: 'Google-optimalizálás prioritás szerint.' },
      { name: 'Web és technológia', person: 'Alberto', does: 'Weboldalak, boltok és a hiányzó egyedi eszközök.' },
      { name: 'Üzemeltetés', person: '', does: 'Folyamatok, beszállítók és rendelések.' },
      { name: 'Emberi erőforrások', person: '', does: 'Felvétel, belépés, távollét és a dolgozóportál.', isNew: true },
      { name: 'Pénzügy', person: '', does: 'Ajánlatok, számlák, beszerzés és készlet.' },
      { name: 'Vezetés', person: '', does: 'Kiosztja a munkát és megmutatja a nagy képet.' },
    ],
    includedKicker: 'Minden benne van',
    includedTitle: 'Nem kell külön eszközökre fizetni.',
    includedSub:
      'A CRM, az ERP, a HR, a közösségi média és a bolt a Departify belsejében él, fölöttük dolgozik a digitális csapat. Importáld az adataidat, és indulhatsz.',
    included: [
      { name: 'CRM', does: 'Ügyfelek, ajánlatok és utánkövetés' },
      { name: 'ERP', does: 'Ajánlatok, számlák, beszerzés és készlet' },
      { name: 'HR', does: 'Felvétel, távollét és dolgozóportál', isNew: true },
      { name: 'Közösségi', does: 'Létrehozás, ütemezés, publikálás' },
      { name: 'Chat', does: 'Munkamegosztás a saját szavaiddal' },
      { name: 'Feladatok', does: 'Feladatok, időpontok és emlékeztetők' },
      { name: 'Bolt', does: 'Katalógus és rendelések (tesztelés alatt)' },
      { name: 'Studio', does: 'Képek, videó és posztok' },
    ],
    connectionsLine: 'élő integráció — a munka ott történik, ahol a cég már amúgy is dolgozik',
    connections: [
      'Gmail', 'Outlook', 'Google Workspace', 'Facebook', 'Instagram', 'Meta Ads',
      'Google Ads', 'Shopify', 'WordPress', 'GitHub', 'Vercel', 'Supabase', 'Zoho FSM',
    ],
    connectionsNote: 'és több',
  },

  studio: {
    eyebrow: 'A stúdió',
    title: 'Olyan szoftvert építünk, ami a tiéd marad.',
    lead:
      'A ReComplex Kft szoftvercég Dunaszegen, Magyarországon. Olyan termékeket tervezünk, építünk és tartunk karban, amelyekre egy cég nem tud minden területen saját csapatot állítani — és a kódot adjuk át, nem a függőséget.',
    cards: [
      {
        title: 'Termék nulláról',
        body:
          'Felfedezés, architektúra, felület és kivitelezés, átadással és karbantartással. Egy csapat, az első vázlattól az éles verzióig.',
      },
      {
        title: 'A hiányzó belső eszköz',
        body:
          'Az a táblázat, amelyhez senki sem nyúlna, az a folyamat, amely egyetlen ember fejében lakik. Olyan szoftverré alakítjuk, amelyik magától működik.',
      },
      {
        title: 'Web, bolt és integrációk',
        body:
          'Oldalak, katalógusok és azoknak az eszközöknek az összekapcsolása, amelyeket a cég már fizet — egy stack, amely beszél önmagával.',
      },
      {
        title: 'A tulajdon az első naptól',
        body:
          'A te repozitóriumod, a te hostingod, a te domained. A te fiókjaidban dolgozunk, és a kód nálad marad, amikor elmegyünk.',
      },
    ],
    note:
      'Minden megbízást írásban, világos nyelven rögzítünk, és a forráskóddal együtt adjuk át. Nincs bezárás, nincs túsz.',
  },

  traction: {
    eyebrow: 'Hol tartunk',
    title: 'A termék elkészült. A beta nyitott. Még nem számláztunk senkinek — szándékosan.',
    tiles: [
      { value: '1 év', label: 'fejlesztés', note: 'Portál, tíz osztály és a saját motorunk, élőben az app.departify.app-on' },
      { value: '10', label: 'átadott osztály', note: 'A HR és a dolgozóportál jött utolsóként' },
      { value: '21', label: 'élő integráció', note: 'Gmail, Workspace, Meta, Google Ads, Shopify, WordPress, GitHub, Vercel…' },
      { value: '7', label: 'nyelv', note: 'Oldal: ES, EN, FR, DE, IT, RO, HU · app: ES, EN, RO' },
    ],
    timeline: [
      { when: '2025 Q4', what: 'Az első kódsor. Előbb architektúra, aztán funkciók.' },
      { when: '2026 Q1', what: 'Saját motor, osztálymodell és a jóváhagyási kapu.' },
      { when: '2026 Q2', what: 'CRM és ERP a terméken belül. 21 integráció.' },
      { when: '2026 Q3', what: 'Studio: képek, videó és közösségi publikálás. Saját titkosított kulcsok.' },
      { when: '2026 Q4', what: 'Emberi erőforrások + Dolgozóportál. Beta-hozzáférés kérésre.' },
      { when: 'Következő', what: 'Az első 50 fizető ügyfél.' },
    ],
    prerevenueTitle: 'Még nem kértünk pénzt senkitől.',
    prerevenueBody:
      'Ez döntés volt, nem kudarc. Egy egyemberes cégnek nincs második esélye az első benyomásra egy kisvállalkozó tulajdonosnál. A termék kész, a marzs be van tervezve, és a körből lesz bevétel. Az első mérföldkő, amit aláírunk: 50 fizető ügyfél 90 nap alatt.',
  },

  team: {
    eyebrow: 'Csapat',
    title: 'Két alapító. Az egyik épít, a másik értékesít.',
    people: [
      {
        name: 'Valentín Buibar',
        role: 'Alapító és ügyvezető',
        where: 'Barcelona',
        body:
          'Termék, technológia és architektúra. Végig megépítette a Departify-t: a motor, a tíz osztály, a portál és az integrációk.',
      },
      {
        name: 'Ágoston Zoltán',
        role: 'Alapító és értékesítés',
        where: 'Magyarország',
        body:
          'A saját cégét vezeti, valódi ügyfelekkel. Az értékesítést és a partneri csatornát viszi, a saját piacán kezdve. A ReComplex Kft tulajdonosa.',
      },
    ],
  },

  investors: {
    eyebrow: 'Befektetőknek és partnereknek',
    title: 'Kész termék, megtervezett marzs, és olyan partneri csatorna, ami nem visz helyi értékesítési költséget.',
    cards: [
      {
        label: 'Piac',
        title: 'Milliók cégek, akinek nincs csapat, akire delegálhatnának.',
        body:
          '33,9 millió KKV az EU-ban; 5,2 millió 3–30 fő között; 610 ezer Portugáliában és Magyarországon — a két piac, amelyet 24 hónap alatt elérünk.',
        note: 'Eurostat SBS 2024 · a SAM és a SOM a mi becslésünk',
      },
      {
        label: 'Csatorna',
        title: 'A partneri csatorna a valódi kioldó.',
        body:
          'Az a partner, akinek már van ügyfélkapcsolata, a saját piacán értékesíti a Departify-t, és megtartja a profit egy részét. Magyarországon már működik; ugyanaz a szerződés másolódik a következő országba.',
        note: 'Nincs helyi értékesítési költség, nincs helyi marketingkiadás',
      },
      {
        label: 'Modell',
        title: 'Egy előfizetés, havi 49 €-tól.',
        body:
          'Az ügyfél kész munkát fizet, nem kreditet. A kvóta a költségplafon, és ezért bírja a marzs a teljes kihasználást is.',
        note: 'Essential 49 € · Business 99 € · Growth 199 € · Enterprise egyedi ár',
      },
    ],
    honest: 'Még nem kértünk pénzt senkitől. Ez döntés volt, nem kudarc.',
    cta: 'A teljes pre-seed deck elolvasása',
  },

  cta: {
    eyebrow: 'Következő lépés',
    title: 'Térj vissza a céged vezetéséhez.',
    sub:
      'Húsz perc, az igazi termék, prezentáció nélkül. Megmutatjuk egy működő cég jóváhagyási sorát.',
    primary: 'Időpontot kérek',
    secondary: 'hello@recomplex.hu',
    note: 'Beta-hozzáférés kérésre. Egy munkanapon belül válaszolunk.',
  },

  footer: {
    blurb:
      'A ReComplex Kft magyarországi bejegyzett szoftvercég. Termékeket tervezünk, építünk és tartunk karban, és a sajátjainkat is üzemeltetjük.',
    legalTitle: 'Tájékoztató',
    legalRows: [
      { label: 'Cégnév', value: 'ReComplex Kft (Trading and Services Limited Liability)' },
      { label: 'Cégjegyzékszám', value: '0809012945' },
      { label: 'Adószám', value: '10702545-2-08' },
      { label: 'Közösségi adószám', value: 'HU10702545' },
      { label: 'Székhely', value: 'Deák Ferenc utca 13, 9174 Dunaszeg, Magyarország' },
      { label: 'Illetékes hatóság', value: '08 – Győr-Moson-Sopron Vám- és Pénzügyi Főosztály' },
      { label: 'Tulajdonos', value: 'Ágoston Zoltán' },
      { label: 'E-mail', value: 'hello@recomplex.hu', href: 'mailto:hello@recomplex.hu' },
    ],
    product: 'Departify',
    productNote: 'A Departify a saját termékünk. Élőben itt: departify.app.',
    rights: 'Minden jog fenntartva.',
    backToTop: 'Vissza a tetejére',
  },

  legal: {
    title: 'Tájékoztató',
    intro:
      'Ez a tájékoztató elmondja, ki működteti ezt a weboldalt, hogyan ér elhetsz minket, és hogyan kezeljük a rajta keresztül hozzánk érkező adatokat.',
    sections: [
      {
        h: 'Szolgáltató',
        p: [
          'A weboldalt a ReComplex Kft (Trading and Services Limited Liability) működteti, amely Magyarországon bejegyzett társaság.',
          'Székhely: Deák Ferenc utca 13, 9174 Dunaszeg, Magyarország.',
          'Cégjegyzékszám: 0809012945. Adószám: 10702545-2-08. Közösségi adószám: HU10702545.',
          'Illetékes hatóság: 08 – Győr-Moson-Sopron Vám- és Pénzügyi Főosztály.',
          'Tulajdonos: Ágoston Zoltán. E-mail: hello@recomplex.hu',
        ],
      },
      {
        h: 'A tartalomért felelős',
        p: [
          'Ágoston Zoltán, a ReComplex Kft tulajdonosa felel a weboldal szerkesztői tartalmáért a 2008. évi XCVIII. törvény 18. § (2) bekezdése szerint.',
        ],
      },
      {
        h: 'Termékek és védjegyek',
        p: [
          'A Departify és az ahhoz tartozó név és jelek a saját termékünk. A „Departify” elnevezés itt ezt a terméket jelöli, és harmadik felek nem használhatják úgy, mintha támogatásról vagy kapcsolatról szólna, az írásos hozzájárulásunk nélkül.',
          'Az ezen a weboldalon említett harmadik felek nevei — a Microsoft, a HubSpot, a Shopify és a Vercel beleértve, de nem kizárólagosan — az adott tulajdonosaiké, és kizárólag tényszerű említésre használjuk őket.',
        ],
      },
      {
        h: 'Tartalmi felelősség',
        p: [
          'A weboldal tartalmát gondoskodással készítjük, de nem garantáljuk, hogy teljes, aktuális vagy hibamentes. A becslésként jelölt számok előrejelzések, nem eredmények.',
          'A közzétett információk általános jellegűek, és nem minülnek jogi, adózási, számviteli vagy befektetési tanácsadásnak. Ha a konkrét helyzetedhez tanács kell, fordulj megfelelő szakemberhez.',
        ],
      },
      {
        h: 'Adatvédelem',
        p: [
          'Személyes adatot csak akkor kezelünk, ha ez a weboldal működtetéséhez és a kéréseid megválaszolásához szükséges, az (EU) 2016/679 rendelet (GDPR) szerint.',
          'Amikor írsz nekünk, a válaszadáshoz az e-mail-címedet és az üzeneted tartalmát használjuk. Ezt a levelezést addig tartjuk meg, ameddig a kérésed kezeléséhez és az utókövetéshez szükséges.',
          'A tárhelyszolgáltató technikai kapcsolati adatokat rögzít a saját szervernaplóiban — például az IP-címet, a kért URL-t és a kérés időpontját — biztonsági és hibakeresési célból.',
          'Jogod van a hozzáféréshez, a helyesbítéshez, a törléshez, a korlátozáshoz és a kezelés elleni tiltakozáshoz, valamint panaszt tehet a Nemzeti Információs és adatvédelmi hatóságnál (www.naih.hu).',
          'A személyes adataidhoz kapcsolódó ügyeket a hello@recomplex.hu címre írd.',
        ],
      },
      {
        h: 'Sütik',
        p: [
          'A weboldal nem használ hirdetési, profilalkotási vagy analitikai sütiket. Csak az oldalak kiszolgálásához szükséges technikai adatok kerülnek feldolgozásra.',
        ],
      },
      {
        h: 'Peres rendezés',
        p: [
          'Minden vitát először közvetlenül igyekszünk rendezni. A fogyasztók az Európai Bizottság online fogyasztói vitarendezési platformját is használhatják: ec.europa.eu/consumers/odr.',
        ],
      },
      {
        h: 'Alkalmazandó jog',
        p: [
          'E tájékoztatóra a magyar jog az irányadó. Ha a fogyasztó lakóhelye másik uniós tagállamban van, az állam fogyasztóvédelmi kötelező szabályai változatlanul érvényesek.',
        ],
      },
    ],
    updated: 'Utolsó frissítés: 2026. november 22.',
  },
};
