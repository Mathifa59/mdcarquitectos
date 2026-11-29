/**
 * Contenido del inicio y de clientes según las directrices de rediseño (2026-11-26).
 * Los textos son los entregados por la clienta; no se reescriben.
 */

export const hero = {
  eyebrow: 'Arquitectura · Consultoría · Construcción',
  title: 'Ideas que construyen espacios extraordinarios.',
  lead: 'Arquitectura comercial y desarrollo inmobiliario. Dos trayectorias, una visión compartida.',
} as const;

/** Portada: dos imágenes de igual peso, una por trayectoria. */
export const heroPair = [
  {
    area: 'Arquitectura comercial',
    slug: 'indian-chic-real-plaza-puruchuco',
    photoKey: 'hero/indian-puruchuco', // foto original de portada
  },
  {
    area: 'Desarrollo inmobiliario',
    slug: 'residencial-los-ciruelos',
    photoKey: 'residencial-los-ciruelos',
  },
] as const;

export const studioIntro = {
  label: '01 / El estudio',
  title: 'Dos grandes trayectorias. Una visión que trasciende.',
  paragraphs: [
    'MD&C ARQUITECTOS nace de la unión estratégica de MDC Arquitectos y Canales Arquitectos, dos firmas que integran experiencia, talento y liderazgo en el desarrollo de proyectos arquitectónicos.',
    'Fusionamos nuestra especialización en arquitectura comercial, retail y corporativa con una sólida trayectoria en arquitectura residencial, urbanismo y desarrollo inmobiliario.',
    'Con una visión integral del diseño, la gestión y la ejecución, transformamos cada proyecto en una oportunidad para potenciar negocios, generar valor inmobiliario y construir espacios con identidad y carácter.',
  ],
  tagline: 'Diseñamos con visión. Construimos con propósito.',
  cta: 'Conoce nuestro estudio',
} as const;

export const areas = {
  label: '02 / Áreas de negocio',
  title: 'Arquitectura que potencia negocios y transforma ciudades.',
  items: [
    {
      title: 'Arquitectura comercial y corporativa',
      text: 'Diseñamos y ejecutamos espacios que fortalecen marcas, potencian negocios y transforman experiencias.',
      scope: 'Retail · Oficinas · Gastronomía · Interiorismo',
      href: '/proyectos?categoria=retail',
      projectsLabel: 'Explorar proyectos',
    },
    {
      title: 'Arquitectura y desarrollo inmobiliario',
      text: 'Desarrollamos proyectos que generan valor inmobiliario, transforman el entorno y contribuyen al crecimiento de las ciudades.',
      scope: 'Vivienda · Edificios · Urbanismo · Educación',
      href: '/proyectos?categoria=inmobiliario',
      projectsLabel: 'Explorar proyectos',
    },
  ],
  /** Línea inferior; el último término (Construcción) se resalta. */
  transversalItems: ['Diseño', 'Consultoría', 'Gerencia de proyectos', 'Construcción'],
  closing: 'De la visión a la realidad.',
} as const;

/** Ocho proyectos destacados: cuatro de cada trayectoria, intercalados (orden de la clienta). */
export const homeFeaturedSlugs = [
  // Fila 1: dos columnas de arquitectura comercial (izquierda) y dos inmobiliarias (derecha)
  'indian-chic-real-plaza-puruchuco',
  'oficinas-porta',
  'residencial-los-ciruelos',
  'casa-asia-golf',
  // Fila 2
  'starbucks-cayma',
  'topitop-mall-del-sur',
  'multifamiliar-colonial-cissac',
  'cibertec-san-juan-de-lurigancho',
] as const;

export const featured = {
  label: '03 / Proyectos destacados',
  lead: 'La experiencia se demuestra con obras.',
  title: 'Nuestra trayectoria habla por nosotros.',
  paragraphs: [
    'Cada proyecto refleja nuestra capacidad para interpretar necesidades, desarrollar soluciones arquitectónicas y materializar espacios con identidad, funcionalidad y visión de futuro.',
    'Desde arquitectura comercial y corporativa hasta grandes desarrollos inmobiliarios, nuestro portafolio refleja la diversidad, experiencia y capacidad de gestión de nuestra firma.',
  ],
  tagline: 'Distintas escalas. Diferentes desafíos. Un mismo compromiso con la excelencia.',
  cta: 'Explora nuestros proyectos',
} as const;

/** Destacados que usan su primera foto (portada) en vez de la mejor foto de pantalla completa. */
export const featuredUseCover: readonly string[] = ['multifamiliar-colonial-cissac', 'casa-asia-golf'];

/** Eslogan de marca (2026-11-28): sello a gran escala sobre negro carbón. */
export const slogan = {
  wordmark: 'MD&C ARQUITECTOS',
  lines: ['Diseñamos identidad.', 'Construimos valor.'],
} as const;

export const leadership = {
  label: '04 / Dirección y clientes',
  title: 'Experiencia que respalda cada proyecto.',
} as const;

export const closing = {
  label: '05 / Contacto',
  title: 'Hablemos de su próximo proyecto.',
  text: 'Cuéntenos qué desea desarrollar. Nuestro equipo le ayudará a definir el camino desde la idea hasta su materialización.',
} as const;

/** Página /clientes. TODO-CONFIRMAR: relación y permiso de uso de cada nombre y logotipo. */
export const clientsPage = {
  title: 'La confianza que construye nuestra trayectoria.',
  text: 'A lo largo de nuestras trayectorias hemos colaborado con empresas, marcas, desarrolladores e instituciones de distintos sectores. Cada proyecto representa una oportunidad para construir relaciones duraderas y aportar soluciones a medida.',
  groups: [
    {
      title: 'Marcas y empresas',
      names: [
        'Topitop',
        'Marathon',
        'Porta',
        'H.Stern',
        'Starbucks',
        'KFC',
        'Burger King',
        'Indian Chic',
        'Kuna',
        'Andean',
        'Cassinelli',
        'Celima',
        'DecorCenter',
        'Banco Ripley',
        'Cencosud',
        'New Balance',
        'Vainsa Innova',
        'Mae Alcott',
        'Sole',
        'Madam Tusan',
        'Perulandia',
        'Hard Rock Café',
      ],
    },
    {
      title: 'Desarrolladores e instituciones',
      names: [
        'CISSAC',
        'Armas Doomo',
        'Attura Inmobiliaria',
        'RedBay del Perú',
        'Cibertec',
        'Innova Schools',
        'GLC Constructores e Inmobiliaria',
        'Premier Advisory Services',
        'Dechini',
        'Sarao',
        'Mantto',
      ],
    },
  ],
} as const;
