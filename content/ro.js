// ReComplex Kft — conținut. Română.
// Textele comune preluate din deck-ul Departify, ca ambele produse să sune la fel.

export default {
  code: 'ro',
  htmlLang: 'ro',
  url: '/ro/',
  legalUrl: '/legal/ro/',
  locale: 'ro_RO',

  seo: {
    title: 'ReComplex Kft — Companie de software din Ungaria, creatorul Departify',
    description:
      'ReComplex Kft este o companie de software din Dunaszeg, Ungaria. Construim Departify, sistemul de operare al companiilor, în care zece departamente AI fac treaba, iar proprietarul aprobă ce contează.',
    ogAlt: 'ReComplex Kft — companie de software, Dunaszeg, Ungaria',
  },

  ui: {
    skip: 'Sari la conținut',
    menu: 'Meniu',
    close: 'Închide',
    language: 'Limbă',
    demo: 'Cere o demonstrație',
    demoSubject: 'Cerere de demonstrație — Departify',
    demoBody:
      'Bună ziua,\n\nAș vrea să rezerv o demonstrație de 20 de minute pentru Departify.\n\nCompanie:\nNumăr de angajați:\nCe am vrea să delegăm primul:\n\nCu stimă,\n',
    readDeck: 'Citește deck-ul pre-seed',
    loading: 'Se încarcă',
    live: 'Live',
    newBadge: 'Nou',
  },

  nav: [
    { label: 'De ce acum', href: '#why-now' },
    { label: 'Produsul', href: '#product' },
    { label: 'Studioul', href: '#studio' },
    { label: 'Investitori', href: '#investors' },
  ],

  languages: [
    { code: 'en', label: 'English', href: '/' },
    { code: 'hu', label: 'Magyar', href: '/hu/' },
    { code: 'ro', label: 'Română', href: '/ro/' },
    { code: 'es', label: 'Español', href: '/es/' },
  ],

  hero: {
    eyebrow: 'Companie de software · Dunaszeg, Ungaria',
    title: 'Afacerea ta. Mai multă echipă.',
    titleLead: 'Firma ta.',
    titleAccent: 'Mai multă echipă.',
    lead:
      'ReComplex construiește Departify: sistemul de operare al companiilor mici. Zece departamente AI care fac treaba, în timp ce proprietarul aprobă ce contează.',
    ctaPrimary: 'Cere o demonstrație',
    ctaSecondary: 'Deschide departify.app',
    note: 'Produs construit și funcțional. Acces în beta, la cerere.',
  },

  queue: {
    title: 'Aprobări',
    subtitle: 'app.departify.app / aprobări',
    items: [
      { tag: 'Email', text: 'Răspuns pentru Martech Ltd — ciornă gata' },
      { tag: 'Social', text: 'Postare Instagram · săptămâna 12' },
      { tag: 'CRM', text: 'Client nou — Nagybáza Kft' },
      { tag: 'Facturare', text: 'Factura 2026-0142 · 1.480 €' },
    ],
    approve: 'OK',
    approved: 'Aprobat',
    waiting: 'așteaptă OK-ul tău',
    footer: 'Nimic nu iese din companie fără să treacă prin acest ecran.',
  },

  problem: {
    eyebrow: 'Problema',
    title: 'Într-o companie mică, proprietarul este blocajul.',
    tiles: [
      {
        value: '9',
        label: 'unelte deconectate',
        note: 'clienți, facturi, e-mail, calendar, social, magazin, HR',
      },
      {
        value: '283 €',
        label: 'pe lună în software',
        note: 'înainte ca cineva să fi făcut muncă adevărată',
      },
      {
        value: '0',
        label: 'oameni către care să delegi',
        note: 'la 3–30 de angajați nu există buget pentru un departament pe fiecare arie',
      },
    ],
    source:
      'Prețuri de listă publice, facturare lunară, verificate pe 19 noiembrie 2026. Fără TVA. O companie, o factură, de la 49 € pe lună.',
  },

  whyNow: {
    eyebrow: 'De ce acum',
    title: 'Trei lucruri au devenit adevărate în același timp — și niciunul nu era adevărat în 2023.',
    pillars: [
      {
        n: '01',
        kicker: 'Economic',
        title: 'O unitate de muncă a devenit ~100× mai ieftină',
        body:
          'Inferența de nivel de frontieră a scăzut cu ordinuri de mărime pe token între 2023 și 2026. Asta transformă „un departament AI” dintr-o demonstrație într-un abonament de 49 € cu o marjă brută de 78%.',
        proof: '0,0625 € — costul nostru AI modelat pe sarcină finalizată',
      },
      {
        n: '02',
        kicker: 'Capabilitate',
        title: 'Agenții au devenit răspunzători, nu doar conversationali',
        body:
          'Apelul de instrumente fiabil plus o poartă de aprobare obligatorie: asta e diferența dintre un chatbot care sugerează și un departament care livrează. Poarta am construit-o prima: 61 de unelte livrate modelului, orice acțiune către exterior în așteptare.',
        proof: '61 de unelte · 21 de conexiuni · nimic nu pleacă fără un OK',
      },
      {
        n: '03',
        kicker: 'Cerere',
        title: 'Piața s-a educat singură — și apoi i s-a vândut un abonament',
        body:
          'Microsoft a pus un asistent AI în fața a sute de milioane de angajați de birou și îl taxează per persoană. Companiile mici au înțeles deja ideea și au văzut deja factura. Nu vor câte un asistent fiecare. Vor ca treaba să fie făcută.',
        proof: 'Copilot: 18–21 $ pe utilizator pe lună, conform prețurilor publice',
      },
    ],
    windowLabel: 'Fereastra:',
    windowBody:
      'capabilitatea a sosit în același moment cu prețul. O companie care construiește acum stratul de aprobare deține relația de încredere înainte ca asistentele orizontale să afle că firmele mici nu vor câte un asistent fiecare.',
    source:
      'Afirmații orientative despre piață. Costul pe sarcină și numărul de unelte sunt ale noastre și măsurabile.',
  },

  solution: {
    eyebrow: 'De ce Departify',
    title: 'Toată afacerea într-un singur loc, cu o echipă digitală care face treaba.',
    steps: [
      {
        n: '01',
        title: 'Ceri ce ai nevoie',
        body:
          'În chat, cu cuvintele tale. Echipa știe deja prețurile, calendarul, clienții și tonul tău.',
      },
      {
        n: '02',
        title: 'Aprobă ce contează',
        body:
          'E-mailuri, postări, clienți noi și orice lucru care atinge banii așteaptă în Aprobări. Nimic nu pleacă fără OK-ul tău.',
      },
      {
        n: '03',
        title: 'Vezi ce s-a terminat',
        body:
          'Acasă vezi ce așteaptă decizia ta și ce a terminat echipa cât timp ai fost în altă parte.',
      },
    ],
  },

  control: {
    eyebrow: 'Control și încredere',
    title: 'Echipa face treaba. Tu păstrezi fiecare decizie care contează.',
    columns: [
      {
        tone: 'auto',
        title: 'Face singur',
        items: [
          'Citește și sortează e-mailurile',
          'Pregătește ciorne și propuneri',
          'Creează sarcini și întâlniri',
          'Analizează site-ul tău',
          'Ține evidențele la zi',
        ],
      },
      {
        tone: 'ask',
        title: 'Te întreabă primul',
        items: [
          'Trimiterea oricărui e-mail',
          'Publicarea pe rețele sociale',
          'Salvarea unui client nou',
          'Scrierea în documentele tale',
          'Orice lucru care implică bani',
        ],
      },
      {
        tone: 'owner',
        title: 'Rămâne întotdeauna al tău',
        items: [
          'Prețurile și condițiile tale',
          'Cui vinzi',
          'Ce se publică în numele tău',
          'Datele tale, exportabile',
          'Codul pe care ți-l construim',
        ],
      },
    ],
    compliance: [
      'Fiecare acțiune înregistrată, atribuibilă și reversibilă',
      'Date găzduite în UE, GDPR prin design',
      'Omul în buclă prin arhitectură, nu prin politică — așa cum cere AI Act-ul european',
    ],
  },

  product: {
    eyebrow: 'Produsul',
    title: 'Zece departamente. O singură direcție.',
    sub:
      'Angajați digitali cu nume și fișă de post, nu o cutie de prompturi. Conducerea împarte treaba; tu vezi o singură coadă.',
    departments: [
      { name: 'Vânzări', person: 'Marcos', does: 'Identifică clienți potențiali și pregătește oferte.' },
      { name: 'Suport', person: 'Julio', does: 'Sortează solicitările și redactează răspunsurile.' },
      { name: 'Administrare', person: 'Ana', does: 'E-mail, calendar, documente și urmăriri.' },
      { name: 'Marketing', person: 'Elvira', does: 'Conținut, rețele sociale și campanii.' },
      { name: 'SEO', person: 'Sandra', does: 'Îmbunătățiri ale site-ului pentru Google, după prioritate.' },
      { name: 'Web și tehnologie', person: 'Alberto', does: 'Site-uri, magazine și uneltele custom care îți lipsesc.' },
      { name: 'Operațiuni', person: '', does: 'Procese, furnizori și comenzi.' },
      { name: 'Resurse umane', person: '', does: 'Recrutare, onboarding, absențe și portalul angajatului.', isNew: true },
      { name: 'Finanțe și administrare', person: '', does: 'Devize, facturi, achiziții și stoc.' },
      { name: 'Conducere', person: '', does: 'Împarte treaba și îți dă imaginea de ansamblu.' },
    ],
    includedKicker: 'Tot inclus',
    includedTitle: 'Nu plătești separat pentru unelte.',
    includedSub:
      'CRM, ERP, HR, publicare socială și magazinul trăiesc în interiorul Departify, cu echipa digitală lucrând deasupra lor. Importă datele și pornești.',
    included: [
      { name: 'CRM', does: 'Clienți, oferte și urmăriri' },
      { name: 'ERP', does: 'Devize, facturi, achiziții și stoc' },
      { name: 'HR', does: 'Recrutare, absențe și portalul angajatului', isNew: true },
      { name: 'Social', does: 'Creează, programează și publică' },
      { name: 'Chat', does: 'Encargează treaba cu cuvintele tale' },
      { name: 'Sarcini', does: 'Sarcini, întâlniri și mementouri' },
      { name: 'Magazin', does: 'Catalog și comenzi (în teste)' },
      { name: 'Studio', does: 'Imagini, video și postări' },
    ],
    connectionsLine: 'conexiuni active — treaba se întâmplă în uneltele pe care compania le folosește deja',
    connections: [
      'Gmail', 'Outlook', 'Google Workspace', 'Facebook', 'Instagram', 'Meta Ads',
      'Google Ads', 'Shopify', 'WordPress', 'GitHub', 'Vercel', 'Supabase', 'Zoho FSM',
    ],
    connectionsNote: 'și altele',
  },

  studio: {
    eyebrow: 'Studioul',
    title: 'Construim software care rămâne al tău.',
    lead:
      'ReComplex Kft este o companie de software din Dunaszeg, Ungaria. Proiectăm, construim și întreținem produse pentru companii care nu pot angaja un departament pentru fiecare arie — și predăm codul, nu o dependență.',
    cards: [
      {
        title: 'Produse de la zero',
        body:
          'Descoperire, arhitectură, interfață și construcție, cu livrare și mentenanță. O singură echipă, de la primul schiț la versiunea în producție.',
      },
      {
        title: 'Unealta internă care lipsește',
        body:
          'Fișa de calcul pe care nimeni nu vrea să o atingă, procesul care trăiește în capul unei singure persoane. Îl transformăm în software care merge singur.',
      },
      {
        title: 'Web, magazin și integrare',
        body:
          'Site-uri, cataloguri și conexiunile dintre uneltele pe care compania le plătește deja — un stack care vorbește cu el însuși.',
      },
      {
        title: 'Proprietate din prima zi',
        body:
          'Repository-ul tău, hostingul tău, domeniul tău. Lucrăm în conturile tale și codul rămâne al tău când plecăm.',
      },
    ],
    note:
      'Fiecare proiect este stabilit în scris, în limba clară, și livrat împreună cu codul sursă. Fără dependențe, fără ostatici.',
  },

  traction: {
    eyebrow: 'Unde suntem',
    title: 'Produs construit. Beta deschisă. Nimeni facturat încă — intenționat.',
    tiles: [
      { value: '1 an', label: 'de dezvoltare', note: 'Portal, zece departamente și motor propriu, live pe app.departify.app' },
      { value: '10', label: 'departamente livrate', note: 'HR și portalul angajatului au venit ultimele' },
      { value: '21', label: 'conexiuni active', note: 'Gmail, Workspace, Meta, Google Ads, Shopify, WordPress, GitHub, Vercel…' },
      { value: '7', label: 'limbi', note: 'Site în ES, EN, FR, DE, IT, RO, HU · aplicația în ES, EN, RO' },
    ],
    timeline: [
      { when: 'Q4 2025', what: 'Prima linie de cod. Arhitectură înainte de funcționalități.' },
      { when: 'Q1 2026', what: 'Motor propriu, model de departament și poartă de aprobare.' },
      { when: 'Q2 2026', what: 'CRM și ERP în interiorul produsului. 21 de conexiuni.' },
      { when: 'Q3 2026', what: 'Studio: imagini, video și publicare socială. Chei proprii criptate.' },
      { when: 'Q4 2026', what: 'Resurse Umane + Portalul Angajatului. Beta deschisă la cerere.' },
      { when: 'Următorul', what: 'Primii 50 de clienți plătitori.' },
    ],
    prerevenueTitle: 'Nu am cerut încă nimic de la nimeni.',
    prerevenueBody:
      'A fost o decizie, nu o eșec. O companie de o persoană nu primește o a doua șansă la prima impresie în fața unui proprietar de IMM. Produsul e terminat, marja e proiectată înăuntru, iar runda este ceea ce transformă un produs construit în venituri. Prima bornă pe care o subscriem: 50 de clienți plătitori în 90 de zile.',
  },

  team: {
    eyebrow: 'Echipa',
    title: 'Doi fondatori. Unul construiește, celălalt vinde.',
    people: [
      {
        name: 'Valentín Buibar',
        role: 'Fondator și CEO',
        where: 'Barcelona',
        body:
          'Produs, tehnologie și arhitectură. A construit Departify de la zero: motorul, cele zece departamente, portalul și conexiunile.',
      },
      {
        name: 'Zoltán Ágoston',
        role: 'Fondator și Vânzări',
        where: 'Ungaria',
        body:
          'Își conduce propria companie cu clienți reali. Lead la vânzări și la canalul de parteneri, pornind din piața lui. Titular al ReComplex Kft.',
      },
    ],
  },

  investors: {
    eyebrow: 'Pentru investitori și parteneri',
    title: 'Un produs terminat, o marjă proiectată și un canal de parteneri fără cost de vânzări local.',
    cards: [
      {
        label: 'Piață',
        title: 'Milioane de companii fără o echipă către care să delegeze.',
        body:
          '33,9 mil. de IMM-uri în UE; 5,2 mil. cu 3–30 de angajați; 610 mii în Spania și Ungaria, cele două piețe pe care le atingem în 24 de luni.',
        note: 'Eurostat SBS 2024 · SAM și SOM sunt estimările noastre',
      },
      {
        label: 'Canal',
        title: 'Canalul de parteneri este adevărata pârghie.',
        body:
          'Un partener care are deja relația cu clientul revinde Departify în piața lui și își păstrează o parte din profit. Funcționează în Ungaria; același contract se copiază în țara următoare.',
        note: 'Fără cost de vânzări local, fără cheltuieli locale de marketing',
      },
      {
        label: 'Model',
        title: 'Un singur abonament, de la 49 € pe lună.',
        body:
          'Clientul plătește muncă finalizată, nu credite. Cuota este plafonul de cost, și de aceea marja rezistă chiar și la utilizare completă.',
        note: 'Essential 49 € · Business 99 € · Growth 199 € · Enterprise la cerere',
      },
    ],
    honest: 'Nu am cerut încă nimic de la nimeni. A fost o decizie, nu o eșec.',
    cta: 'Citește deck-ul pre-seed complet',
  },

  cta: {
    eyebrow: 'Pasul următor',
    title: 'Întoarce-te să îți conduci compania.',
    sub:
      'Douăzeci de minute, produsul real, fără prezentări. Îți arătăm coada de aprobări a unei companii reale.',
    primary: 'Cere o demonstrație',
    secondary: 'hello@recomplex.hu',
    note: 'Acces în beta, la cerere. Răspundem într-o zi lucrătoare.',
  },

  footer: {
    blurb:
      'ReComplex Kft este o companie de software înregistrată în Ungaria. Proiectăm, construim și întreținem produse, și ne operăm propriile produse.',
    legalTitle: 'Notificare legală',
    legalRows: [
      { label: 'Denumire', value: 'ReComplex Kft (Trading and Services Limited Liability)' },
      { label: 'Număr de înregistrare', value: '0809012945' },
      { label: 'Cod fiscal', value: '10702545-2-08' },
      { label: 'TVA intracomunitar', value: 'HU10702545' },
      { label: 'Sediu social', value: 'Deák Ferenc utca 13, 9174 Dunaszeg, Ungaria' },
      { label: 'Autoritate competentă', value: '08 – Győr-Moson-Sopron County Tax and Customs Directorate' },
      { label: 'Titular', value: 'Ágoston Zoltán' },
      { label: 'E-mail', value: 'hello@recomplex.hu', href: 'mailto:hello@recomplex.hu' },
    ],
    product: 'Departify',
    productNote: 'Departify este produsul nostru. Poți să-l vezi live la departify.app.',
    rights: 'Toate drepturile rezervate.',
    backToTop: 'Înapoi sus',
  },

  legal: {
    title: 'Notificare legală',
    intro:
      'Această notificare explică cine operează acest site, cum să ne contactezi și cum tratăm datele care ne ajung prin el.',
    sections: [
      {
        h: 'Prestatorul serviciului',
        p: [
          'Acest site este operat de ReComplex Kft (Trading and Services Limited Liability), societate înregistrată în Ungaria.',
          'Sediu social: Deák Ferenc utca 13, 9174 Dunaszeg, Ungaria.',
          'Număr de înregistrare: 0809012945. Cod fiscal: 10702545-2-08. TVA intracomunitar: HU10702545.',
          'Autoritate competentă: 08 – Győr-Moson-Sopron County Tax and Customs Directorate.',
          'Titular: Ágoston Zoltán. E-mail: hello@recomplex.hu',
        ],
      },
      {
        h: 'Responsabil pentru conținut',
        p: [
          'Ágoston Zoltán, în calitate de titular al ReComplex Kft, este responsabil pentru conținutul editorial al acestui site, conform art. 18 alin. (2) din Legea nr. 39/2008.',
        ],
      },
      {
        h: 'Produse și mărci',
        p: [
          'Departify, precum și numele și semnele asociate, sunt produsul nostru. „Departify” este folosit aici pentru a desemna acest produs și nu poate fi utilizat de terți într-un mod care sugerează un endorsament sau o afiliare fără acordul nostru scris.',
          'Numele unor terți menționate pe acest site — inclusiv, fără a se limita la acestea, Microsoft, HubSpot, Shopify și Vercel — aparțin titularilor lor și sunt folosite exclusiv în scopuri informative.',
        ],
      },
      {
        h: 'Excluderea răspunderii',
        p: [
          'Redactăm conținutul acestui site cu atenție, dar nu garantăm că este complet, actualizat sau lipsit de erori. Cifrele identificate ca estimări sunt proiecții, nu rezultate.',
          'Informațiile publicate au caracter general și nu constituie consultanță juridică, fiscală, contabilă sau de investiții. Dacă ai nevoie de consultanță pentru situația ta concretă, adresează-te unui profesionist calificat.',
        ],
      },
      {
        h: 'Protecția datelor',
        p: [
          'Prelucrăm date cu caracter personal doar atunci când este necesar pentru buna funcționare a acestui site și pentru a răspunde solicitărilor tale, în conformitate cu Regulamentul (UE) 2016/679 (GDPR).',
          'Când ne scrii, folosim adresa ta de e-mail și conținutul mesajului pentru a-ți răspunde. Păstrăm această corespondență cât timp este necesar pentru a gestiona solicitarea și urmăririle ei.',
          'Furnizorul nostru de găzduire înregistrează date tehnice de conectare — precum adresa IP, URL-ul cerut și momentul cererii — în propriile jurnale de server, în scopuri de securitate și diagnosticare.',
          'Ai dreptul de acces, rectificare, ștergere, limitare sau opoziție cu privire la prelucrarea datelor tale cu caracter personal, precum și dreptul de a depune o plângere la Autoritatea Națională pentru Protecția Datelor din Ungaria (Nemzeti Információs és adatvédelmi hatóság, www.naih.hu).',
          'Pentru orice privire datele tale cu caracter personal, scrie la hello@recomplex.hu.',
        ],
      },
      {
        h: 'Cookie-uri',
        p: [
          'Acest site nu folosește cookie-uri de publicitate, de profilare sau de analiză. Se prelucrează doar datele tehnice necesare pentru furnizarea paginilor.',
        ],
      },
      {
        h: 'Soluționarea disputelor',
        p: [
          'Vom încerca întotdeauna să soluționăm direct orice dispută. Consumatorii pot folosi și platforma europeană de soluționare a disputelor, la ec.europa.eu/consumers/odr.',
        ],
      },
      {
        h: 'Drept aplicabil',
        p: [
          'Prezenta notificare este guvernată de dreptul ungar. Dacă locul de reședință al consumatorului se află în alt stat membru al UE, normele imperative de protecție a consumatorului din acel stat rămân neafectate.',
        ],
      },
    ],
    updated: 'Ultima actualizare: 22 noiembrie 2026',
  },
};
