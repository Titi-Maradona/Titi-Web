export type ServiceId = 'identidad' | 'publicitario' | 'branding';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  description: string;
  relatedFocus: string;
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

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  category: 'Hamburguesas' | 'Entradas / Snacks' | 'Acompañamientos' | 'Bebidas' | 'Postres';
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
        relatedFocus: 'Sistema cromático, logotipo e iconografía de Urban Burguer & Grill',
        cardVariant: 'torn-card-1',
        tiltBias: -0.8,
      },
      {
        id: 'publicitario',
        number: '02.',
        title: 'Diseño Publicitario',
        description: 'Conceptos visuales para comunicar una marca.',
        relatedFocus: 'Piezas de carta impresa y composición visual enfocada en apetito',
        cardVariant: 'torn-card-2',
        tiltBias: 0.4,
      },
      {
        id: 'branding',
        number: '03.',
        title: 'Branding',
        description:
          'Creación de logotipos, selección de colores, tipografías y elementos gráficos que representen una marca.',
        relatedFocus: 'Aplicación física en mesa del restaurante y tono urbano de marca',
        cardVariant: 'torn-card-3',
        tiltBias: 0.9,
      },
    ] as ServiceItem[],
  },
  project: {
    kicker: 'Proyectos',
    titleTop: 'URBAN BURGUER',
    titleAccent: '& GRILL',
    discipline: 'Diseño gráfico / Identidad Visual',
    type: 'Diseño de menú.',
    overview:
      'Este proyecto consiste en desarrollar una propuesta gráfica para Urban Burger & Grill, una marca relacionada con el mundo de las hamburguesas y la comida rápida. La intención fue trabajar una presentación visual que tuviera relación con el concepto del negocio, utilizando recursos gráficos, tipografías y colores para darle personalidad a la marca.',
    subKicker: 'Arquitectura Editorial de Carta',
    subTitle: 'Sistema Gráfico del Menú',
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
    ] as ColorSwatch[],
    menuItems: [
      {
        name: 'Clásica Americana',
        description: 'carne · queso · lechuga · tomate',
        price: '$22.000',
        category: 'Hamburguesas',
      },
      {
        name: 'BBQ Bacon',
        description: 'tocineta · cebolla caramelizada · salsa BBQ',
        price: '$25.000',
        category: 'Hamburguesas',
      },
      {
        name: 'Chicken Deluxe',
        description: 'pollo crocante · mayonesa de ajo · pepinillos',
        price: '$23.000',
        category: 'Hamburguesas',
      },
      {
        name: 'Veggie Burger',
        description: 'garbanzos · aguacate · rúgula',
        price: '$21.000',
        category: 'Hamburguesas',
      },
      {
        name: 'Aros de cebolla',
        price: '$10.000',
        category: 'Entradas / Snacks',
      },
      {
        name: 'Alitas BBQ o picantes',
        description: '6 unidades',
        price: '$10.000',
        category: 'Entradas / Snacks',
      },
      {
        name: 'Papas rústicas con queso cheddar',
        price: '$8.000',
        category: 'Entradas / Snacks',
      },
      {
        name: 'Papas a la francesa',
        price: '$6.000',
        category: 'Acompañamientos',
      },
      {
        name: 'Ensalada fresca',
        price: '$7.000',
        category: 'Acompañamientos',
      },
      {
        name: 'Yuca frita',
        price: '$6.000',
        category: 'Acompañamientos',
      },
      {
        name: 'Gaseosas',
        price: '$6.000',
        category: 'Bebidas',
      },
      {
        name: 'Cerveza artesanal',
        price: '$6.000',
        category: 'Bebidas',
      },
      {
        name: 'Malteada de vainilla, chocolate o fresa',
        price: '$6.000',
        category: 'Bebidas',
      },
      {
        name: 'Limonada frappé',
        price: '$6.000',
        category: 'Bebidas',
      },
      {
        name: 'Brownie con helado',
        price: '$10.000',
        category: 'Postres',
      },
      {
        name: 'Cheesecake de frutos rojos',
        price: '$9.000',
        category: 'Postres',
      },
      {
        name: 'Helado artesanal',
        description: '1 bola',
        price: '$5.000',
        category: 'Postres',
      },
    ] as MenuItem[],
    mockupKicker: 'Aplicación en Entorno Real',
    mockupTitle: 'Del diseño digital a la mesa del restaurante',
    mockupBody:
      'Después de finalizar el diseño del menú de Urban Burger & Grill, realicé un mockup para mostrar cómo se vería la propuesta una vez llevada a un entorno real. Al representarlo como una pieza impresa ubicada dentro del restaurante, es posible visualizar mejor su presentación, legibilidad y cómo interactúa con los clientes en el espacio físico.',
  },
  contact: {
    question: '¿Tienes una idea?',
    headline: 'Hagámosla realidad.',
    body: 'Estoy abierto a conocer nuevos proyectos, compartir ideas y seguir creciendo a través del diseño. Si te interesa mi trabajo o quieres desarrollar una propuesta visual, puedes ponerte en contacto conmigo.',
  },
};
