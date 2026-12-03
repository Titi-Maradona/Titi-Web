export type ServiceId = 'identidad' | 'publicitario' | 'branding';
export type ProjectId = 'urban-burguer' | 'capitan-crunch';
export type CrunchPieceId = 'todas' | 'maqueta' | 'troquelado' | 'anuncio';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  description: string;
  relatedFocus: string;
  defaultProjectId: ProjectId;
  cardVariant: 'torn-card-1' | 'torn-card-2' | 'torn-card-3';
  tiltBias: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  contrastNote: string;
  textColor: string;
}

export interface ProjectPiece {
  id: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  aspectClass: string;
  bgClass?: string;
}

export interface CrunchHighlight {
  id: 'empaque' | 'publicidad';
  kicker: string;
  title: string;
  description: string;
  details: string[];
}

export interface ProjectEntry {
  id: ProjectId;
  index: string;
  shortName: string;
  titleTop: string;
  titleAccent: string;
  discipline: string;
  type: string;
  selectorSummary: string;
  overview: string;
  subKicker: string;
  subTitle: string;
  accentHex: string;
  accentSecondaryHex: string;
  services: ServiceId[];
  swatches: ColorSwatch[];
}

export const PORTFOLIO_COPY = {
  brand: 'CARVER',
  designerShort: 'TiTi',
  designerFull: 'Diego Toro',
  location: 'Pereira, Colombia',
  email: 'diegotoro072007@gmail.com',
  instagramHandle: 'diego_fernando271',
  instagramUrl: 'https://www.instagram.com/diego_fernando271/',
  availability: 'Disponible para proyectos freelance y colaboraciones · Pereira, Colombia',
  hero: {
    subtitle: 'DISEÑO CON IDENTIDAD',
    greeting: 'Hola, Soy TiTi',
    bio: 'Soy diseñador gráfico en formación, interesado principalmente en el branding y la creación de identidades visuales. Me gusta experimentar con formas, colores y tipografías para encontrar maneras diferentes de representar una idea. Para mí, diseñar no es solamente hacer que algo se vea bien, sino encontrar una identidad y transmitirla visualmente. Me interesa crear marcas que tengan personalidad, que se diferencien y que puedan conectar con las personas.',
    cta: 'Explorar Servicios',
  },
  services: {
    heading: '¿Qué puedo crear?',
    note: 'Me enfoco en desarrollar propuestas visuales que ayuden a darle personalidad y reconocimiento a una marca.',
    cta: 'Ver Proyectos',
    items: [
      {
        id: 'identidad',
        number: '01.',
        title: 'Identidad visual',
        description:
          'Desarrollo de conceptos visuales para construir una identidad coherente y reconocible.',
        relatedFocus: 'Sistemas cromáticos, logotipos y personajes aplicados a marca real',
        defaultProjectId: 'urban-burguer',
        cardVariant: 'torn-card-1',
        tiltBias: -0.8,
      },
      {
        id: 'publicitario',
        number: '02.',
        title: 'Diseño Publicitario',
        description: 'Conceptos visuales para comunicar una marca.',
        relatedFocus: 'Campañas de impacto visual, anuncios y piezas promocionales',
        defaultProjectId: 'capitan-crunch',
        cardVariant: 'torn-card-2',
        tiltBias: 0.4,
      },
      {
        id: 'branding',
        number: '03.',
        title: 'Branding',
        description:
          'Creación de logotipos, selección de colores, tipografías y elementos gráficos que representen una marca.',
        relatedFocus: 'Arquitectura editorial, aplicación física en mesa y experiencia de marca',
        defaultProjectId: 'urban-burguer',
        cardVariant: 'torn-card-3',
        tiltBias: 0.9,
      },
    ] as ServiceItem[],
  },
  projectsSection: {
    kicker: 'Proyectos',
    selectorHint: 'Selecciona un caso de estudio para explorar sus piezas gráficas y sistema visual.',
  },
  contact: {
    question: '¿Tienes una idea?',
    headline: 'Hagámosla realidad.',
    body: 'Estoy abierto a conocer nuevos proyectos, compartir ideas y seguir creciendo a través del diseño. Si te interesa mi trabajo o quieres desarrollar una propuesta visual, puedes ponerte en contacto conmigo.',
  },
};

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    id: 'urban-burguer',
    index: '01',
    shortName: 'Urban Burguer & Grill',
    titleTop: 'URBAN BURGUER',
    titleAccent: '& GRILL',
    discipline: 'Diseño gráfico · Identidad Visual',
    type: 'Diseño de menú y aplicación editorial.',
    selectorSummary: 'Carta impresa, sistema cromático brasa y presencia en mesa.',
    overview:
      'Este proyecto consiste en desarrollar una propuesta gráfica para Urban Burger & Grill, una marca relacionada con el mundo de las hamburguesas y la comida rápida. La intención fue trabajar una presentación visual que tuviera relación con el concepto del negocio, utilizando recursos gráficos, tipografías y colores para darle personalidad a la marca.',
    subKicker: 'Arquitectura Editorial de Carta',
    subTitle: 'Sistema Gráfico del Menú',
    accentHex: '#FF6633',
    accentSecondaryHex: '#333333',
    services: ['identidad', 'branding', 'publicitario'],
    swatches: [
      {
        name: 'Negro Parrilla',
        hex: '#333333',
        role: 'Fondo tipo pizarra & contraste cálido',
        contrastNote: 'Base oscura para resaltar tipografía blanca y acentos brasa',
        textColor: '#333333',
      },
      {
        name: 'Naranja Brasa',
        hex: '#FF6633',
        role: 'Categorías, precios & llamados de apetito',
        contrastNote: 'Acento cálido de alta energía para jerarquía de lectura rápida',
        textColor: '#FF6633',
      },
      {
        name: 'Blanco Tiza',
        hex: '#FFFFFF',
        role: 'Nombres de platos & descripciones',
        contrastNote: 'Máxima legibilidad en ambientes con iluminación cálida de salón',
        textColor: '#E5E5E5',
      },
    ],
  },
  {
    id: 'capitan-crunch',
    index: '02',
    shortName: 'Capitán Crunch',
    titleTop: 'CAPITÁN',
    titleAccent: 'CRUNCH',
    discipline: 'Identidad Visual · Diseño Publicitario',
    type: 'Empaque troquelado, personaje y campaña polar.',
    selectorSummary: 'Caja 3D, plano troquelado con laberinto y anuncio publicitario.',
    overview:
      'Propuesta integral de empaque e identidad publicitaria para el cereal Capitán Crunch. El proyecto combina el diseño de personaje del oso capitán polar y la arquitectura completa del troquelado de caja —con laberinto y ficha educativa recortable— junto a una pieza publicitaria vibrante pensada para despertar aventura y recordación en punto de venta.',
    subKicker: 'Empaque, Troquelado & Campaña',
    subTitle: 'Sistema Visual de Empaque y Anuncio',
    accentHex: '#38BDF8',
    accentSecondaryHex: '#FACC15',
    services: ['identidad', 'publicitario', 'branding'],
    swatches: [
      {
        name: 'Amarillo Solar',
        hex: '#FACC15',
        role: 'Franja superior, energía infantil & contraste de marca',
        contrastNote: 'Atrae la atención inmediata en góndola y resalta al personaje',
        textColor: '#FACC15',
      },
      {
        name: 'Azul Ártico',
        hex: '#38BDF8',
        role: 'Degradado polar, tipografía principal & atmósfera fresca',
        contrastNote: 'Conecta el entorno ártico con la frescura de la leche y el cereal',
        textColor: '#38BDF8',
      },
      {
        name: 'Azul Capitán',
        hex: '#0F4C81',
        role: 'Trazos del oso, laberinto lateral & jerarquía técnica',
        contrastNote: 'Aporta estructura, nitidez en la ilustración y lectura del juego',
        textColor: '#0F4C81',
      },
    ],
  },
];

export const URBAN_BURGUER_CONTENT = {
  boards: [
    {
      key: 'board1',
      src: '/assets/carver/menu_board_1.webp',
      title: 'Cara Frontal — Hamburguesas & Entradas',
      subtitle: 'Jerarquía tipográfica sobre pizarra con acentos #FF6633',
      services: ['identidad', 'publicitario'] as ServiceId[],
    },
    {
      key: 'board2',
      src: '/assets/carver/menu_board_2.webp',
      title: 'Cara Posterior — Acompañamientos, Bebidas & Postres',
      subtitle: 'Composición fotográfica con precios tabulares de lectura rápida',
      services: ['publicitario', 'branding'] as ServiceId[],
    },
  ],
  samplePairs: [
    { category: 'HAMBURGUESAS', item: 'CLÁSICA AMERICANA — $22.000' },
    { category: 'ENTRADAS / SNACKS', item: 'ALITAS BBQ O PICANTES — $10.000' },
    { category: 'BEBIDAS', item: 'GASEOSAS — $6.000' },
    { category: 'POSTRES', item: 'BROWNIE CON HELADO — $10.000' },
  ],
  mockupKicker: 'Aplicación en Entorno Real',
  mockupTitle: 'Del diseño digital a la mesa del restaurante',
  mockupBody:
    'Después de finalizar el diseño del menú de Urban Burger & Grill, realicé un mockup para mostrar cómo se vería la propuesta una vez llevada a un entorno real. Al representarlo como una pieza impresa ubicada dentro del restaurante, es posible visualizar mejor su presentación, legibilidad y cómo interactúa con los clientes en el espacio físico.',
  mockupPhoto: '/assets/carver/menu_printed_photo.webp',
};

export const CAPITAN_CRUNCH_CONTENT = {
  pieces: [
    {
      id: 'maqueta',
      categoryLabel: 'Empaque 3D',
      title: 'Maqueta de Caja de Cereal',
      subtitle: 'Volumen final, degradado amarillo-ártico y protagonista ilustrado en cara frontal.',
      src: '/assets/carver/capitan_maqueta.webp',
      alt: 'Maqueta 3D de la caja de cereal Capitán Crunch con oso polar capitán y tazón de cereal',
      aspectClass: 'aspect-[4/3]',
      bgClass: 'bg-[#e6e7e9]',
    },
    {
      id: 'troquelado',
      categoryLabel: 'Plano Técnico',
      title: 'Plano Desplegado y Troquelado',
      subtitle:
        'Desarrollo completo de caras, solapas de cierre, tabla nutricional, código QR, laberinto y ficha recortable.',
      src: '/assets/carver/capitan_troquelado.webp',
      alt: 'Plano desplegado y troquelado técnico de la caja Capitán Crunch con laberinto y ficha polar',
      aspectClass: 'aspect-[4/3]',
      bgClass: 'bg-white',
    },
    {
      id: 'anuncio',
      categoryLabel: 'Publicidad',
      title: 'Anuncio "¡El cereal de grandes aventuras!"',
      subtitle:
        'Composición dinámica en paisaje ártico con salpicaduras de leche y llamado coleccionable.',
      src: '/assets/carver/capitan_anuncio.webp',
      alt: 'Anuncio vibrante de Capitán Crunch con lema El cereal de grandes aventuras y Colecciónalas todas',
      aspectClass: 'aspect-[4/3]',
      bgClass: 'bg-[#0b3c68]',
    },
  ] as ProjectPiece[],
  highlights: [
    {
      id: 'empaque',
      kicker: 'Identidad & Empaque',
      title: 'Personaje ilustrado y arquitectura troquelada',
      description:
        'Construcción del oso polar con gorra de capitán y logotipo curvo de alto contraste, integrados en un troquelado funcional de 280g listo para producción.',
      details: [
        'Ilustración original del oso capitán con pez ártico',
        'Plano desplegado con solapas, tabla nutricional y código QR',
        'Sello de advertencia frontal y equilibrio cromático amarillo-celeste',
      ],
    },
    {
      id: 'publicidad',
      kicker: 'Publicidad & Dinámica Lúdica',
      title: 'Aventura polar, laberinto y colección',
      description:
        'Estrategia visual enfocada en interacción infantil: anuncio principal con movimiento de leche y cereal multicolor, más dinámicas jugables en la caja.',
      details: [
        'Anuncio de alto impacto: "¡El cereal de grandes aventuras!"',
        'Laberinto lateral: "¡Ayuda al oso a encontrar su comida!"',
        'Ficha del Conocimiento Polar ("Recorta aquí") y "¡Colecciónalas todas!"',
      ],
    },
  ] as CrunchHighlight[],
};
