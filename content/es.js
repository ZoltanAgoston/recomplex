// ReComplex Kft — contenido. Español (España).
// Cadenas compartidas tomadas del deck de Departify para que ambos productos hablen igual.

export default {
  code: 'es',
  htmlLang: 'es',
  url: '/es/',
  legalUrl: '/legal/es/',
  locale: 'es_ES',

  seo: {
    title: 'ReComplex Kft — Empresa de software en Hungría, creadora de Departify',
    description:
      'ReComplex Kft es una empresa de software en Dunaszeg, Hungría. Creamos Departify, el sistema operativo de las empresas donde diez departamentos de IA hacen el trabajo y el dueño aprueba lo que importa.',
    ogAlt: 'ReComplex Kft — empresa de software, Dunaszeg, Hungría',
  },

  ui: {
    skip: 'Ir al contenido',
    menu: 'Menú',
    close: 'Cerrar',
    language: 'Idioma',
    demo: 'Reservar demo',
    demoSubject: 'Solicitud de demo — Departify',
    demoBody:
      'Hola,\n\nMe gustaría reservar una demo de 20 minutos de Departify.\n\nEmpresa:\nTamaño (empleados):\nQué nos gustaría delegar primero:\n\nUn saludo,\n',
    readDeck: 'Leer el deck pre-seed',
    loading: 'Cargando',
    live: 'En vivo',
    newBadge: 'Nuevo',
  },

  nav: [
    { label: 'Por qué ahora', href: '#why-now' },
    { label: 'El producto', href: '#product' },
    { label: 'El estudio', href: '#studio' },
    { label: 'Inversores', href: '#investors' },
  ],

  languages: [
    { code: 'en', label: 'English', href: '/' },
    { code: 'hu', label: 'Magyar', href: '/hu/' },
    { code: 'ro', label: 'Română', href: '/ro/' },
    { code: 'es', label: 'Español', href: '/es/' },
  ],

  hero: {
    eyebrow: 'Empresa de software · Dunaszeg, Hungría',
    title: 'Tu empresa. Más equipo.',
    titleLead: 'Tu empresa.',
    titleAccent: 'Más equipo.',
    lead:
      'ReComplex crea Departify: el sistema operativo de las empresas pequeñas. Diez departamentos de IA que hacen el trabajo mientras el dueño aprueba lo que importa.',
    ctaPrimary: 'Reservar demo',
    ctaSecondary: 'Abrir departify.app',
    note: 'Producto construido y en producción. Beta abierta bajo petición.',
  },

  queue: {
    title: 'Aprobaciones',
    subtitle: 'app.departify.app / aprobaciones',
    items: [
      { tag: 'Email', text: 'Respuesta a Martech Ltd — borrador listo' },
      { tag: 'Redes', text: 'Publicación en Instagram · semana 12' },
      { tag: 'CRM', text: 'Cliente nuevo — Nagybáza Kft' },
      { tag: 'Facturación', text: 'Factura 2026-0142 · 1.480 €' },
    ],
    approve: 'OK',
    approved: 'Aprobado',
    waiting: 'esperando tu OK',
    footer: 'Nada sale de la empresa sin pasar por esta pantalla.',
  },

  problem: {
    eyebrow: 'El problema',
    title: 'En una empresa pequeña, el dueño es el cuello de botella.',
    tiles: [
      {
        value: '9',
        label: 'herramientas desconectadas',
        note: 'clientes, facturas, correo, calendario, redes, tienda, RRHH',
      },
      {
        value: '283 €',
        label: 'al mes en software',
        note: 'antes de que nadie haya hecho ningún trabajo',
      },
      {
        value: '0',
        label: 'personas en las que delegar',
        note: 'con 3 a 30 empleados no hay presupuesto para un departamento por área',
      },
    ],
    source:
      'Precios de tarifa públicos, facturación mensual, verificados el 19 de noviembre de 2026. IVA no incluido. Una empresa, una factura, desde 49 € al mes.',
  },

  whyNow: {
    eyebrow: 'Por qué ahora',
    title: 'Tres cosas se volvieron ciertas a la vez — y ninguna lo era en 2023.',
    pillars: [
      {
        n: '01',
        kicker: 'Economía',
        title: 'Una unidad de trabajo es ~100× más barata',
        body:
          'La inferencia de primera línea bajó órdenes de magnitud por token entre 2023 y 2026. Eso es lo que convierte «un departamento de IA» de una demo en una suscripción de 49 € con un 78% de margen bruto.',
        proof: '0,0625 € — nuestro coste de IA modelado por tarea completada',
      },
      {
        n: '02',
        kicker: 'Capacidad',
        title: 'Los agentes pasaron a responder de su trabajo, no solo a conversar',
        body:
          'Llamada a herramientas fiable más una pasarela de aprobación obligatoria: esa es la diferencia entre un chatbot que sugiere y un departamento que entrega. La pasarela la construimos primero: 61 herramientas entregadas al modelo y toda acción hacia fuera en cola.',
        proof: '61 herramientas · 21 conexiones · nada sale sin un OK',
      },
      {
        n: '03',
        kicker: 'Demanda',
        title: 'El mercado se educó solo — y después le vendieron una licencia',
        body:
          'Microsoft puso un asistente de IA delante de cientos de millones de oficinistas y lo cobra por persona. Las empresas pequeñas ya entienden la idea y ya han visto la factura. No quieren un asistente cada uno. Quieren que el trabajo esté hecho.',
        proof: 'Copilot: 18–21 $ por usuario y mes, según precio público',
      },
    ],
    windowLabel: 'La ventana:',
    windowBody:
      'la capacidad llegó en el mismo momento que el precio. Una empresa que construye ahora la capa de aprobación posee la relación de confianza antes de que los asistentes horizontales descubran que las pequeñas empresas no quieren un asistente cada uno.',
    source:
      'Afirmaciones direccionales sobre el mercado. El coste por tarea y el número de herramientas son nuestros y medibles.',
  },

  solution: {
    eyebrow: 'Por qué Departify',
    title: 'Toda tu empresa en un sitio, con un equipo digital que hace el trabajo.',
    steps: [
      {
        n: '01',
        title: 'Pide lo que necesitas',
        body:
          'En el chat, con tus palabras. El equipo ya conoce tus precios, tu calendario, tus clientes y tu tono.',
      },
      {
        n: '02',
        title: 'Aprueba lo que importa',
        body:
          'Correos, publicaciones, clientes nuevos y cualquier cosa que toque dinero esperan en Aprobaciones. Nada sale sin tu OK.',
      },
      {
        n: '03',
        title: 'Mira lo que se ha hecho',
        body:
          'Inicio te muestra qué espera tu decisión y qué ha terminado el equipo mientras estabas en otra cosa.',
      },
    ],
  },

  control: {
    eyebrow: 'Control y confianza',
    title: 'El equipo hace el trabajo. Tú te quedas con cada decisión que importa.',
    columns: [
      {
        tone: 'auto',
        title: 'Hace por su cuenta',
        items: [
          'Lee y clasifica el correo',
          'Prepara borradores y propuestas',
          'Crea tareas y citas',
          'Analiza tu web',
          'Mantiene los registros al día',
        ],
      },
      {
        tone: 'ask',
        title: 'Te pregunta antes',
        items: [
          'Enviar cualquier correo',
          'Publicar en redes sociales',
          'Guardar un cliente nuevo',
          'Escribir en tus documentos',
          'Cualquier cosa que toque dinero',
        ],
      },
      {
        tone: 'owner',
        title: 'Siempre es tuyo',
        items: [
          'Tus precios y tus condiciones',
          'A quién vendes',
          'Lo que se publica en tu nombre',
          'Tus datos, exportables',
          'El código que te construimos',
        ],
      },
    ],
    compliance: [
      'Cada acción registrada, atribuible y reversible',
      'Datos alojados en la UE, RGPD desde el diseño',
      'Humano en el bucle por arquitectura, no por política — que es como la AI Act europea pide que se construya',
    ],
  },

  product: {
    eyebrow: 'El producto',
    title: 'Diez departamentos. Una sola dirección.',
    sub:
      'Empleados digitales con nombre y descripción de puesto, no una caja de prompts. Dirección reparte el trabajo; tú ves una sola cola.',
    departments: [
      { name: 'Ventas', person: 'Marcos', does: 'Detecta clientes potenciales y prepara propuestas.' },
      { name: 'Soporte', person: 'Julio', does: 'Ordena las consultas y redacta las respuestas.' },
      { name: 'Administración', person: 'Ana', does: 'Correo, calendario, documentos y seguimientos.' },
      { name: 'Marketing', person: 'Elvira', does: 'Contenidos, redes sociales y campañas.' },
      { name: 'SEO', person: 'Sandra', does: 'Mejoras de la web para Google, por prioridad.' },
      { name: 'Web y tecnología', person: 'Alberto', does: 'Webs, tiendas y las herramientas a medida que te faltan.' },
      { name: 'Operaciones', person: '', does: 'Procesos, proveedores y pedidos.' },
      { name: 'Recursos humanos', person: '', does: 'Selección, alta, ausencias y el portal del empleado.', isNew: true },
      { name: 'Finanzas y administración', person: '', does: 'Presupuestos, facturas, compras y stock.' },
      { name: 'Dirección', person: '', does: 'Reparte el trabajo y te da la visión general.' },
    ],
    includedKicker: 'Todo incluido',
    includedTitle: 'No hay que pagar herramientas aparte.',
    includedSub:
      'CRM, ERP, RRHH, publicación en redes y la tienda viven dentro de Departify, con el equipo digital trabajando encima. Importa tus datos y empieza.',
    included: [
      { name: 'CRM', does: 'Clientes, oportunidades y seguimientos' },
      { name: 'ERP', does: 'Presupuestos, facturas, compras y stock' },
      { name: 'RRHH', does: 'Selección, ausencias y portal del empleado', isNew: true },
      { name: 'Redes', does: 'Crear, programar y publicar' },
      { name: 'Chat', does: 'Encargar trabajo con tus palabras' },
      { name: 'Tareas', does: 'Tareas, citas y recordatorios' },
      { name: 'Tienda', does: 'Catálogo y pedidos (en pruebas)' },
      { name: 'Studio', does: 'Imágenes, vídeo y publicaciones' },
    ],
    connectionsLine: 'conexiones vivas — el trabajo ocurre en las herramientas que la empresa ya usa',
    connections: [
      'Gmail', 'Outlook', 'Google Workspace', 'Facebook', 'Instagram', 'Meta Ads',
      'Google Ads', 'Shopify', 'WordPress', 'GitHub', 'Vercel', 'Supabase', 'Zoho FSM',
    ],
    connectionsNote: 'y más',
  },

  studio: {
    eyebrow: 'El estudio',
    title: 'Construimos software que sigue siendo tuyo.',
    lead:
      'ReComplex Kft es una empresa de software en Dunaszeg, Hungría. Diseñamos, construimos y mantenemos productos para empresas que no pueden tener un departamento para todo — y entregamos el código, no una dependencia.',
    cards: [
      {
        title: 'Productos desde cero',
        body:
          'Descubrimiento, arquitectura, interfaz y construcción, con entrega y mantenimiento. Un solo equipo, del primer boceto a la versión en producción.',
      },
      {
        title: 'La herramienta interna que falta',
        body:
          'La hoja de cálculo que nadie quiere tocar, el proceso que vive en la cabeza de una persona. Lo convertimos en software que funciona solo.',
      },
      {
        title: 'Web, tienda e integraciones',
        body:
          'Webs, catálogos y las conexiones entre las herramientas que la empresa ya paga: un stack que se habla a sí mismo.',
      },
      {
        title: 'La propiedad desde el primer día',
        body:
          'Tu repositorio, tu hosting, tu dominio. Trabajamos dentro de tus cuentas y el código sigue siendo tuyo cuando nos vayamos.',
      },
    ],
    note:
      'Cada encargo se cierra por escrito, en lenguaje claro, y se entrega con el código fuente. Sin ataduras, sin rehenes.',
  },

  traction: {
    eyebrow: 'Dónde estamos',
    title: 'Producto construido. Beta abierta. Nada facturado todavía — a propósito.',
    tiles: [
      { value: '1 año', label: 'de desarrollo', note: 'Portal, diez departamentos y motor propio, en producción en app.departify.app' },
      { value: '10', label: 'departamentos lanzados', note: 'RRHH y el portal del empleado fueron los últimos' },
      { value: '21', label: 'conexiones vivas', note: 'Gmail, Workspace, Meta, Google Ads, Shopify, WordPress, GitHub, Vercel…' },
      { value: '7', label: 'idiomas', note: 'Web en ES, EN, FR, DE, IT, RO, HU · app en ES, EN, RO' },
    ],
    timeline: [
      { when: 'Q4 2025', what: 'Primera línea de código. Arquitectura antes que funcionalidades.' },
      { when: 'Q1 2026', what: 'Motor propio, modelo de departamento y pasarela de aprobación.' },
      { when: 'Q2 2026', what: 'CRM y ERP dentro del producto. 21 conexiones.' },
      { when: 'Q3 2026', what: 'Studio: imágenes, vídeo y publicación social. Claves propias cifradas.' },
      { when: 'Q4 2026', what: 'Recursos Humanos + Portal del Empleado. Beta abierta bajo petición.' },
      { when: 'Ahora', what: 'Los primeros 50 clientes de pago.' },
    ],
    prerevenueTitle: 'Todavía no le hemos pedido dinero a nadie.',
    prerevenueBody:
      'Fue una decisión, no un fracaso. Una empresa de una persona no tiene una segunda oportunidad de causar una primera impresión al dueño de una pyme. El producto está terminado, el margen está diseñado dentro, y la ronda es lo que convierte un producto construido en ingresos. El primer hito que firmamos es 50 clientes de pago en 90 días.',
  },

  team: {
    eyebrow: 'Equipo',
    title: 'Dos fundadores. Uno construye, el otro vende.',
    people: [
      {
        name: 'Valentín Buibar',
        role: 'Fundador y CEO',
        where: 'Barcelona',
        body:
          'Producto, tecnología y arquitectura. Construyó Departify de principio a fin: el motor, los diez departamentos, el portal y las conexiones.',
      },
      {
        name: 'Zoltán Ágoston',
        role: 'Fundador y Ventas',
        where: 'Hungría',
        body:
          'Dirige su propia empresa con clientes reales. Lidera ventas y el canal de partners, empezando por su propio mercado. Titular de ReComplex Kft.',
      },
    ],
  },

  investors: {
    eyebrow: 'Para inversores y partners',
    title: 'Un producto terminado, un margen diseñado y un canal de partners que no arrastra coste comercial local.',
    cards: [
      {
        label: 'Mercado',
        title: 'Millones de empresas sin un equipo en el que delegar.',
        body:
          '33,9 M de pymes en la UE; 5,2 M con 3–30 empleados; 610 mil en España y Hungría, los dos mercados que alcanzamos en 24 meses.',
        note: 'Eurostat SBS 2024 · SAM y SOM son nuestras propias estimaciones',
      },
      {
        label: 'Canal',
        title: 'El canal de partners es la verdadera palanca.',
        body:
          'Un partner comercial que ya tiene la relación con el cliente revende Departify en su mercado y se queda una parte del beneficio. Vivo en Hungría; el mismo contrato se copia al siguiente país.',
        note: 'Sin coste comercial local, sin inversión local en marketing',
      },
      {
        label: 'Modelo',
        title: 'Una suscripción, desde 49 € al mes.',
        body:
          'El cliente paga trabajo terminado, no créditos. La cuota es el tope de coste, y por eso el margen aguanta incluso con el uso completo.',
        note: 'Essential 49 € · Business 99 € · Growth 199 € · Enterprise a medida',
      },
    ],
    honest: 'Todavía no le hemos pedido dinero a nadie. Fue una decisión, no un fracaso.',
    cta: 'Leer el deck pre-seed completo',
  },

  cta: {
    eyebrow: 'Siguiente paso',
    title: 'Vuelve a dirigir tu empresa.',
    sub:
      'Veinte minutos, el producto real, sin slides. Te enseñamos la cola de aprobaciones de una empresa viva.',
    primary: 'Reservar demo',
    secondary: 'hello@recomplex.hu',
    note: 'Beta abierta bajo petición. Respondemos en un día laborable.',
  },

  footer: {
    blurb:
      'ReComplex Kft es una empresa de software registrada en Hungría. Diseñamos, construimos y mantenemos productos, y operamos los nuestros.',
    legalTitle: 'Aviso legal',
    legalRows: [
      { label: 'Razón social', value: 'ReComplex Kft (Trading and Services Limited Liability)' },
      { label: 'Número de registro', value: '0809012945' },
      { label: 'Número de identificación fiscal', value: '10702545-2-08' },
      { label: 'NIF-IVA intracomunitario', value: 'HU10702545' },
      { label: 'Domicilio social', value: 'Deák Ferenc utca 13, 9174 Dunaszeg, Hungría' },
      { label: 'Autoridad competente', value: '08 – Győr-Moson-Sopron County Tax and Customs Directorate' },
      { label: 'Titular', value: 'Ágoston Zoltán' },
      { label: 'Correo electrónico', value: 'hello@recomplex.hu', href: 'mailto:hello@recomplex.hu' },
    ],
    product: 'Departify',
    productNote: 'Departify es nuestro propio producto. Puedes verlo en marcha en departify.app.',
    rights: 'Todos los derechos reservados.',
    backToTop: 'Volver arriba',
  },

  legal: {
    title: 'Aviso legal',
    intro:
      'Este aviso explica quién gestiona este sitio web, cómo contactar con nosotros y cómo tratamos los datos que nos llegan a través de él.',
    sections: [
      {
        h: 'Prestador del servicio',
        p: [
          'Este sitio web lo gestiona ReComplex Kft (Trading and Services Limited Liability), sociedad registrada en Hungría.',
          'Domicilio social: Deák Ferenc utca 13, 9174 Dunaszeg, Hungría.',
          'Número de registro: 0809012945. Número de identificación fiscal: 10702545-2-08. NIF-IVA intracomunitario: HU10702545.',
          'Autoridad competente: 08 – Győr-Moson-Sopron County Tax and Customs Directorate.',
          'Titular: Ágoston Zoltán. Correo: hello@recomplex.hu',
        ],
      },
      {
        h: 'Responsable del contenido',
        p: [
          'Ágoston Zoltán, titular de ReComplex Kft, es responsable del contenido editorial de este sitio web conforme al artículo 18.2 de la LSSI.',
        ],
      },
      {
        h: 'Productos y marcas',
        p: [
          'Departify y el nombre y los signos que lo acompañan son nuestro propio producto. «Departify» se utiliza aquí para referirse a ese producto y no podrá usarse por terceros de forma que sugiera respaldo o afiliación sin nuestro consentimiento por escrito.',
          'Los nombres de terceros que aparecen en este sitio —incluidos, sin estar limitados a ellos, Microsoft, HubSpot, Shopify o Vercel— pertenecen a sus respectivos titulares y se mencionan a efectos puramente informativos.',
        ],
      },
      {
        h: 'Exención de responsabilidad',
        p: [
          'Preparamos el contenido de este sitio con cuidado, pero no garantizamos que sea completo, esté actualizado o libre de errores. Las cifras identificadas como estimaciones son proyecciones, no resultados.',
          'La información publicada es de carácter general y no constituye asesoramiento legal, fiscal, contable ni de inversión. Si necesitas asesoramiento sobre tu caso concreto, consulta a un profesional cualificado.',
        ],
      },
      {
        h: 'Protección de datos',
        p: [
          'Tratamos datos personales únicamente cuando es necesario para hacer funcionar este sitio web y responder a tus solicitudes, de conformidad con el Reglamento (UE) 2016/679 (RGPD).',
          'Cuando nos escribes, utilizamos tu dirección de correo y el contenido de tu mensaje para responderte. Conservamos esa correspondencia el tiempo necesario para gestionar tu solicitud y su seguimiento.',
          'Nuestro proveedor de alojamiento registra datos técnicos de conexión —como la dirección IP, la URL solicitada y la hora de la petición— en sus propios registros de servidor, con fines de seguridad y diagnóstico.',
          'Tienes derecho a acceder, rectificar, suprimir, limitar u oponerte al tratamiento de tus datos personales, así como a presentar una reclamación ante la Autoridad Nacional de Protección de Datos e Información de Hungría (Nemzeti Információs és adatvédelmi hatóság, www.naih.hu).',
          'Para cualquier asunto relacionado con tus datos personales, escribe a hello@recomplex.hu.',
        ],
      },
      {
        h: 'Cookies',
        p: [
          'Este sitio web no utiliza cookies publicitarias, de perfilado ni de analítica. Solo se tratan los datos técnicos necesarios para servir las páginas.',
        ],
      },
      {
        h: 'Resolución de litigios',
        p: [
          'Siempre intentaremos resolver cualquier controversia de forma directa. Los consumidores también pueden usar la plataforma europea de resolución alternativa de controversias en ec.europa.eu/consumers/odr.',
        ],
      },
      {
        h: 'Legislación aplicable',
        p: [
          'Este aviso se rige por la legislation húngara. Cuando el lugar de residencia del consumidor esté en otro Estado miembro de la UE, no quedan afectadas las normas imperativas de protección al consumo de ese Estado.',
        ],
      },
    ],
    updated: 'Última actualización: 22 de noviembre de 2026',
  },
};
