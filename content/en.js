// ReComplex Kft — landing content. English (master copy).
// Strings reused verbatim from the Departify deck so both products speak the same voice.

export default {
  code: 'en',
  htmlLang: 'en',
  url: '/',
  legalUrl: '/legal/',
  locale: 'en_GB',

  seo: {
    title: 'ReComplex Kft — Software studio from Hungary, building Departify',
    description:
      'ReComplex Kft is a software company in Dunaszeg, Hungary. We build Departify, the business operating system where ten AI departments do the work and the owner approves what matters.',
    ogAlt: 'ReComplex Kft — software studio, Dunaszeg, Hungary',
  },

  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    demo: 'Book a demo',
    demoSubject: 'Demo request — Departify',
    demoBody:
      'Hello,\n\nI would like to book a 20-minute demo of Departify.\n\nCompany:\nSize (employees):\nWhat we would like to delegate first:\n\nBest,\n',
    readDeck: 'Read the pre-seed deck',
    loading: 'Loading',
    live: 'Live',
    newBadge: 'New',
  },

  nav: [
    { label: 'Why now', href: '#why-now' },
    { label: 'The product', href: '#product' },
    { label: 'The studio', href: '#studio' },
    { label: 'Investors', href: '#investors' },
  ],

  languages: [
    { code: 'en', label: 'English', href: '/' },
    { code: 'hu', label: 'Magyar', href: '/hu/' },
    { code: 'ro', label: 'Română', href: '/ro/' },
    { code: 'es', label: 'Español', href: '/es/' },
  ],

  hero: {
    eyebrow: 'Software studio · Dunaszeg, Hungary',
    title: 'Your business. More team.',
    titleLead: 'Your business.',
    titleAccent: 'More team.',
    lead:
      'ReComplex builds Departify: the business operating system for small companies. Ten AI departments that do the work, while the owner approves what matters.',
    ctaPrimary: 'Book a demo',
    ctaSecondary: 'Open departify.app',
    note: 'Product shipped and running. Beta access by request.',
  },

  queue: {
    title: 'Approvals',
    subtitle: 'app.departify.app / approvals',
    items: [
      { tag: 'Email', text: 'Reply to Martech Ltd — draft ready' },
      { tag: 'Social', text: 'Instagram post · week 12' },
      { tag: 'CRM', text: 'New customer — Nagybáza Kft' },
      { tag: 'Finance', text: 'Invoice 2026-0142 · €1,480' },
    ],
    approve: 'OK',
    approved: 'Approved',
    waiting: 'waiting for your OK',
    footer: 'Nothing leaves the company without this screen.',
  },

  problem: {
    eyebrow: 'The problem',
    title: 'In a small company, the owner is the bottleneck.',
    tiles: [
      {
        value: '9',
        label: 'disconnected tools',
        note: 'customers, invoices, email, calendar, social, shop, HR',
      },
      {
        value: '€283',
        label: 'per month in software',
        note: 'before anyone has done any actual work',
      },
      {
        value: '0',
        label: 'people to delegate to',
        note: 'at 3–30 employees there is no budget for a department per area',
      },
    ],
    source:
      'Public list prices, monthly billing, verified 19 November 2026. VAT excluded. One company, one bill, from €49 a month.',
  },

  whyNow: {
    eyebrow: 'Why now',
    title: 'Three things became true at once — and none of them was true in 2023.',
    pillars: [
      {
        n: '01',
        kicker: 'Economics',
        title: 'A unit of work got ~100× cheaper',
        body:
          'Frontier-class inference fell by orders of magnitude per token between 2023 and 2026. That is what turns “an AI department” from a demo into a €49 subscription with a 78% gross margin.',
        proof: '€0.0625 — our modelled AI cost per completed task',
      },
      {
        n: '02',
        kicker: 'Capability',
        title: 'Agents became accountable, not just conversational',
        body:
          'Reliable tool-calling plus a hard approval gate is the difference between a chatbot that suggests and a department that delivers. We built the gate first: 61 tools delivered to the model, every outbound action queued for the owner.',
        proof: '61 tools · 21 connections · nothing sends without an OK',
      },
      {
        n: '03',
        kicker: 'Demand',
        title: 'The market educated itself — and then got upsold a seat',
        body:
          'Microsoft put an AI assistant in front of hundreds of millions of office workers and charges per person for it. Small companies now understand the idea and have discovered the bill. They do not want an assistant each. They want the work done.',
        proof: 'Copilot: $18–21 per user / month, per public pricing',
      },
    ],
    windowLabel: 'The window:',
    windowBody:
      'the capability arrived at the same moment as the price. A company that builds the approval layer now owns the trust relationship before the horizontal assistants work out that small businesses do not want an assistant each.',
    source:
      'Directional claims about the market. The per-task cost and the tool count are ours and measurable.',
  },

  solution: {
    eyebrow: 'Why Departify',
    title: 'One place for the whole company, with a digital team that does the work.',
    steps: [
      {
        n: '01',
        title: 'Ask for what you need',
        body:
          'In the chat, in your own words. The team already knows your prices, your calendar, your customers and your tone.',
      },
      {
        n: '02',
        title: 'Approve what matters',
        body:
          'Emails, posts, new customers and anything touching money wait in Approvals. Nothing leaves without your OK.',
      },
      {
        n: '03',
        title: 'See what got done',
        body:
          'Home shows what is waiting on your decision and what the team finished while you were elsewhere.',
      },
    ],
  },

  control: {
    eyebrow: 'Control & trust',
    title: 'The team does the work. You keep every decision that matters.',
    columns: [
      {
        tone: 'auto',
        title: 'Does on its own',
        items: [
          'Reads and sorts email',
          'Prepares drafts and proposals',
          'Creates tasks and appointments',
          'Analyses your website',
          'Keeps records up to date',
        ],
      },
      {
        tone: 'ask',
        title: 'Asks you first',
        items: [
          'Sending any email',
          'Posting on social media',
          'Saving a new customer',
          'Writing to your documents',
          'Anything involving money',
        ],
      },
      {
        tone: 'owner',
        title: 'Always yours',
        items: [
          'Your prices and your terms',
          'Who you sell to',
          'What gets published in your name',
          'Your data, exportable',
          'The code we build for you',
        ],
      },
    ],
    compliance: [
      'Every action logged, attributable and reversible',
      'EU-hosted data, GDPR by design',
      'Human-in-the-loop by architecture, not by policy — which is how the EU AI Act asks you to build it',
    ],
  },

  product: {
    eyebrow: 'The product',
    title: 'Ten departments. One direction.',
    sub:
      'Named digital employees with a job description, not a prompt box. Management shares out the work; you see one queue.',
    departments: [
      { name: 'Sales', person: 'Marcos', does: 'Spots potential customers and prepares proposals.' },
      { name: 'Support', person: 'Julio', does: 'Sorts enquiries and drafts replies.' },
      { name: 'Admin', person: 'Ana', does: 'Email, calendar, documents and follow-ups.' },
      { name: 'Marketing', person: 'Elvira', does: 'Content, social media and campaigns.' },
      { name: 'SEO', person: 'Sandra', does: 'Website improvements for Google, by priority.' },
      { name: 'Web & tech', person: 'Alberto', does: 'Websites, shops and the custom tools you are missing.' },
      { name: 'Operations', person: '', does: 'Processes, suppliers and orders.' },
      { name: 'Human resources', person: '', does: 'Hiring, onboarding, absences and the employee portal.', isNew: true },
      { name: 'Finance & admin', person: '', does: 'Quotes, invoices, purchasing and stock.' },
      { name: 'Management', person: '', does: 'Shares out the work and gives you the big picture.' },
    ],
    includedKicker: 'All included',
    includedTitle: 'No separate tools to pay for.',
    includedSub:
      'CRM, ERP, HR, social publishing and the shop live inside Departify, with the digital team working on top of them. Import your data and start.',
    included: [
      { name: 'CRM', does: 'Customers, deals and follow-ups' },
      { name: 'ERP', does: 'Quotes, invoices, purchasing and stock' },
      { name: 'HR', does: 'Hiring, absences and the employee portal', isNew: true },
      { name: 'Social', does: 'Create, schedule and publish' },
      { name: 'Chat', does: 'Assign work in your own words' },
      { name: 'Tasks', does: 'Tasks, appointments and reminders' },
      { name: 'Shop', does: 'Catalogue and orders (in testing)' },
      { name: 'Studio', does: 'Images, video and posts' },
    ],
    connectionsLine: 'live connections — the work happens in the tools the company already uses',
    connections: [
      'Gmail', 'Outlook', 'Google Workspace', 'Facebook', 'Instagram', 'Meta Ads',
      'Google Ads', 'Shopify', 'WordPress', 'GitHub', 'Vercel', 'Supabase', 'Zoho FSM',
    ],
    connectionsNote: 'and more',
  },

  studio: {
    eyebrow: 'The studio',
    title: 'We build software that stays yours.',
    lead:
      'ReComplex Kft is a software company in Dunaszeg, Hungary. We design, build and ship products for companies that cannot staff a department for everything — and we hand over the code, not a dependency.',
    cards: [
      {
        title: 'Products from zero',
        body:
          'Discovery, architecture, interface and build, shipped and maintained. One team, from the first sketch to the release.',
      },
      {
        title: 'The missing internal tool',
        body:
          'The spreadsheet nobody wants to touch, the process that lives in one person’s head. We turn it into software that runs on its own.',
      },
      {
        title: 'Web, shop and integrations',
        body:
          'Sites, catalogues and the connections between the tools a company is already paying for — one stack that talks to itself.',
      },
      {
        title: 'Ownership from day one',
        body:
          'Your repository, your hosting, your domain. We work inside your accounts and the code stays yours when we are gone.',
      },
    ],
    note:
      'Every engagement is scoped in writing, in plain language, and delivered with the source code. No lock-in, no hostage.',
  },

  traction: {
    eyebrow: 'Where we are',
    title: 'Product built. Beta open. Nothing invoiced yet — on purpose.',
    tiles: [
      { value: '1 year', label: 'of development', note: 'Portal, ten departments and our own engine, live at app.departify.app' },
      { value: '10', label: 'departments shipped', note: 'HR and the employee portal landed last' },
      { value: '21', label: 'live connections', note: 'Gmail, Workspace, Meta, Google Ads, Shopify, WordPress, GitHub, Vercel…' },
      { value: '7', label: 'languages', note: 'Site in ES, EN, FR, DE, IT, RO, HU · app in ES, EN, RO' },
    ],
    timeline: [
      { when: 'Q4 2025', what: 'First line of code. Architecture before features.' },
      { when: 'Q1 2026', what: 'Own engine, department model and approval gate.' },
      { when: 'Q2 2026', what: 'CRM and ERP inside the product. 21 connections.' },
      { when: 'Q3 2026', what: 'Studio: images, video and social publishing. BYOK encrypted.' },
      { when: 'Q4 2026', what: 'Human Resources + Employee Portal. Beta open by request.' },
      { when: 'Next', what: 'The first 50 paying customers.' },
    ],
    prerevenueTitle: 'We have not asked anyone to pay yet.',
    prerevenueBody:
      'That was a decision, not a failure. A one-person company does not get a second chance at a first impression with a small business owner. The product is finished, the margin is designed in, and the round is what turns a built product into revenue. The first milestone we are underwriting is 50 paying customers in 90 days.',
  },

  team: {
    eyebrow: 'Team',
    title: 'Two founders. One builds, one sells.',
    people: [
      {
        name: 'Valentín Buibar',
        role: 'Founder & CEO',
        where: 'Barcelona',
        body:
          'Product, technology and architecture. Built Departify end to end: the engine, the ten departments, the portal and the connections.',
      },
      {
        name: 'Zoltán Ágoston',
        role: 'Founder & Sales',
        where: 'Hungary',
        body:
          'Runs his own company with real customers. Leads sales and the partner channel, starting in his own market. Owner of ReComplex Kft.',
      },
    ],
  },

  investors: {
    eyebrow: 'For investors and partners',
    title: 'A finished product, a designed margin, and a partner channel that carries no local sales cost.',
    cards: [
      {
        label: 'Market',
        title: 'Millions of companies with no team to delegate to.',
        body:
          '33.9M SMEs in the EU; 5.2M with 3–30 employees; 610K in Spain and Hungary, the two markets we can reach in 24 months.',
        note: 'Eurostat SBS 2024 · SAM and SOM are our own estimates',
      },
      {
        label: 'Channel',
        title: 'The partner channel is the real unlock.',
        body:
          'A partner who already owns the customer relationship resells Departify in their own market and keeps a share of the profit. Live in Hungary; the same contract copies to the next country.',
        note: 'No local sales cost, no local marketing spend',
      },
      {
        label: 'Model',
        title: 'One subscription, from €49 a month.',
        body:
          'The customer buys completed work, not credits. The quota is the cost cap, which is why the margin holds at full usage.',
        note: 'Essential €49 · Business €99 · Growth €199 · Enterprise on request',
      },
    ],
    honest: 'We have not asked anyone to pay yet. That was a decision, not a failure.',
    cta: 'Read the full pre-seed deck',
  },

  cta: {
    eyebrow: 'Next step',
    title: 'Get back to running your company.',
    sub:
      'Twenty minutes, the real product, no slides. We show you the approval queue of a live company.',
    primary: 'Book a demo',
    secondary: 'hello@recomplex.hu',
    note: 'Beta access by request. We answer within one working day.',
  },

  footer: {
    blurb:
      'ReComplex Kft is a software company registered in Hungary. We design, build and maintain products, and we operate our own.',
    legalTitle: 'Legal notice',
    legalRows: [
      { label: 'Company', value: 'ReComplex Kft (Trading and Services Limited Liability)' },
      { label: 'Company registration number', value: '0809012945' },
      { label: 'Tax number', value: '10702545-2-08' },
      { label: 'EU VAT number', value: 'HU10702545' },
      { label: 'Registered office', value: 'Deák Ferenc utca 13, 9174 Dunaszeg, Hungary' },
      { label: 'Competent authority', value: '08 – Győr-Moson-Sopron County Tax and Customs Directorate' },
      { label: 'Owner', value: 'Ágoston Zoltán' },
      { label: 'Email', value: 'hello@recomplex.hu', href: 'mailto:hello@recomplex.hu' },
    ],
    product: 'Departify',
    productNote: 'Departify is our own product. See it live at departify.app.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },

  legal: {
    title: 'Legal notice',
    intro:
      'This notice describes who operates this website, how to reach us, and how we handle the data that reaches us through it.',
    sections: [
      {
        h: 'Service provider',
        p: [
          'This website is operated by ReComplex Kft (Trading and Services Limited Liability), registered in Hungary.',
          'Registered office: Deák Ferenc utca 13, 9174 Dunaszeg, Hungary.',
          'Company registration number: 0809012945. Tax number: 10702545-2-08. EU VAT number: HU10702545.',
          'Competent authority: 08 – Győr-Moson-Sopron County Tax and Customs Directorate.',
          'Owner: Ágoston Zoltán. Email: hello@recomplex.hu',
        ],
      },
      {
        h: 'Responsible for the content',
        p: [
          'Ágoston Zoltán, as owner of ReComplex Kft, is responsible for the editorial content of this website under section 18 (2) MIVATV.',
        ],
      },
      {
        h: 'Products and trademarks',
        p: [
          'Departify and the associated name and marks are our own product. “Departify” is used here to refer to that product and may not be used by third parties in a way that suggests an endorsement or affiliation without our written consent.',
          'Third-party names mentioned on this site — including, without limitation, Microsoft, HubSpot, Shopify and Vercel — belong to their respective owners and are referenced for factual purposes only.',
        ],
      },
      {
        h: 'Disclaimer for content',
        p: [
          'We prepare the content of this site with care, but we give no warranty that it is complete, current or free of errors. Figures identified as estimates are projections, not results.',
          'The information published on this site is general in nature and does not constitute legal, tax, accounting or investment advice. If you need advice on your specific situation, contact a qualified professional.',
        ],
      },
      {
        h: 'Data protection',
        p: [
          'We process personal data only where it is necessary to operate this website and to answer your requests, in line with Regulation (EU) 2016/679 (GDPR).',
          'When you write to us, we use your email address and the content of your message to answer you. We keep that correspondence for as long as it is needed to handle your request and any follow-up.',
          'Our web host records technical connection data — such as the IP address, the requested URL and the time of the request — in its own server logs, for security and troubleshooting purposes.',
          'You have the right to access, correct, delete, restrict or object to the processing of your personal data, and to lodge a complaint with the Hungarian National Information and Data Protection Authority (Nemzeti Információs és adatvédelmi hatóság, www.naih.hu).',
          'For anything related to your personal data, write to hello@recomplex.hu.',
        ],
      },
      {
        h: 'Cookies',
        p: [
          'This website does not use advertising, profiling or analytics cookies. Only the technical data that is needed to deliver the pages is processed.',
        ],
      },
      {
        h: 'Dispute resolution',
        p: [
          'We will always try to settle a dispute directly. Consumers may also use the European Commission’s online dispute resolution platform at ec.europa.eu/consumers/odr.',
        ],
      },
      {
        h: 'Applicable law',
        p: [
          'This notice is governed by Hungarian law. Where the consumer’s place of residence is in another EU member state, the mandatory consumer protection rules of that state remain unaffected.',
        ],
      },
    ],
    updated: 'Last updated: 22 November 2026',
  },
};
