import type { Service } from './types';

/**
 * Textos oficiales de "Definiciones y conceptos de servicios y sub-servicios".
 * Ortografía corregida y redacción pulida sin cambiar el sentido; se unifica el trato en "usted".
 */
export const services: Service[] = [
  {
    slug: 'arquitectura-retail',
    category: 'retail',
    title: 'Arquitectura Retail',
    label: 'Tiendas y centros comerciales',
    intro:
      'La arquitectura retail busca crear una experiencia de compra única y memorable que empieza en un buen diseño, interior y exterior, capaz de atraer e invitar al consumidor a entrar a la tienda. En MD&C llevamos este concepto en nuestro ADN y lo plasmamos en proyectos únicos que se convierten en un éxito comercial para nuestro cliente.',
    cover: { project: 'indian-chic-real-plaza-puruchuco', index: 1 },
    subservices: [
      {
        id: 'diseno',
        short: 'Diseño y conceptualización',
        title: 'Diseño y conceptualización de tiendas',
        text: 'La conceptualización parte de una propuesta de ideas que transmiten la identidad de la marca y sus valores, y las transforma en espacios únicos, rentables y atractivos, donde el consumidor se sienta acogido. Nos inspiramos en la marca y en las tendencias de consumo.',
      },
      {
        id: 'look-feel',
        short: 'Look & Feel',
        title: 'Look & Feel',
        text: '¿Ha pensado qué quiere que perciba y sienta quien entra por primera vez a su tienda? La impresión del primer momento es decisiva para impactar, sorprender y despertar curiosidad. Esos primeros segundos son su oportunidad de crear la magia que engancha; en ellos todo es principalmente visual, pero si detrás no hay un porqué, es difícil conectar. En MD&C somos especialistas en trasladar esas sensaciones a su cliente.',
      },
      {
        id: 'implementacion',
        short: 'Acondicionamiento e implementación',
        title: 'Acondicionamiento e implementación',
        text: 'Acondicionar, implementar y remodelar un espacio es la forma en que plasmamos el diseño y convertimos los sueños en realidad. Sabemos trasladar la esencia de su marca al diseño conceptual y garantizar así el éxito de su local, sin importar la naturaleza ni la escala del proyecto: crear un espacio nuevo o renovar una tienda existente. Con nuestro equipo de arquitectos lo acompañamos desde la definición de sus necesidades hasta la entrega llave en mano.',
      },
      {
        id: 'gerencia',
        short: 'Gerencia de proyectos',
        title: 'Gerencia de proyectos',
        text: 'Aplicamos conocimientos, habilidades, técnicas y herramientas para alcanzar o superar las necesidades y expectativas de nuestros clientes en el desarrollo de una tienda: eso es para nosotros la gerencia de proyectos. En MD&C nos permite equilibrar alcance, tiempo, costo y calidad para que el proyecto sea eficiente.',
      },
      {
        id: 'remodelacion',
        short: 'Remodelación',
        title: 'Remodelación',
        text: 'En MD&C remodelar es comunicar a todos sus clientes nuevas razones para entrar. La imagen que perciban, dentro y fuera de la tienda, provoca un impacto positivo y los hace sentir cómodos y dispuestos a consumir sus productos y servicios. No importa la dimensión de su espacio comercial: el concepto que quiera crear, lo podemos lograr.',
      },
    ],
  },
  {
    slug: 'arquitectura-corporativa',
    category: 'corporativa',
    title: 'Arquitectura Corporativa',
    label: 'Oficinas y espacios de trabajo',
    intro:
      'La arquitectura corporativa refleja las ideas que se quiere asociar a la identidad de la empresa: innovación, calidad, seguridad, profesionalismo y progreso. Sus efectos sobre la cultura empresarial son amplios. En MD&C somos expertos en proyectos corporativos (oficinas, comedores, recepciones, salas de reuniones y demás ambientes) y sabemos trasladar con éxito la imagen de la empresa al lugar de trabajo.',
    cover: { project: 'oficinas-porta', index: 1 },
    subservices: [
      {
        id: 'diseno',
        short: 'Diseño y conceptualización',
        title: 'Diseño y conceptualización de oficinas',
        text: 'La conceptualización parte de una propuesta de ideas que transmiten la identidad de la marca y sus valores, y las transforma en espacios corporativos únicos: un lugar de trabajo armonioso donde el colaborador se sienta cómodo, inspirado en los valores de la empresa.',
      },
      {
        id: 'look-feel',
        short: 'Look & Feel',
        title: 'Look & Feel',
        text: 'El espacio de trabajo debe contribuir al bienestar físico, cognitivo y emocional de sus colaboradores, que así serán más productivos, creativos e innovadores. Si quiere que su ambiente tenga el estilo y transmita la identidad que caracteriza a su empresa, deje su proyecto en nuestras manos: en MD&C somos especialistas en trasladar esas sensaciones.',
      },
      {
        id: 'implementacion',
        short: 'Acondicionamiento e implementación',
        title: 'Acondicionamiento e implementación',
        text: 'Acondicionar, implementar y remodelar un espacio es la forma en que plasmamos el diseño y convertimos los sueños en realidad. Le ayudamos a llevar a cabo los cambios necesarios para el éxito de su empresa y el bienestar de sus empleados. Diseñamos y ejecutamos proyectos de acondicionamiento de oficinas a cualquier escala: nuevos espacios o renovación de ambientes anticuados o en desuso. Con nuestro equipo de arquitectos lo acompañamos desde la definición de sus necesidades hasta la entrega llave en mano.',
      },
      {
        id: 'gerencia',
        short: 'Gerencia de proyectos',
        title: 'Gerencia de proyectos',
        text: 'Aplicamos conocimientos, habilidades, herramientas y técnicas para alcanzar o superar las necesidades y expectativas de nuestros clientes en el desarrollo de una oficina: eso es para nosotros la gerencia de proyectos. En MD&C nos permite equilibrar alcance, tiempo, costo y calidad para que el proyecto sea eficiente.',
      },
      {
        id: 'remodelacion',
        short: 'Remodelación',
        title: 'Remodelación de oficinas',
        text: 'En MD&C remodelar es comunicar a todos sus clientes nuevas razones para entrar. La imagen que perciba su colaborador, dentro y fuera de la oficina, provoca un impacto motivador y lo hace sentir cómodo en un ambiente adecuado para trabajar. No importa la dimensión de su oficina: el concepto que quiera crear, lo podemos lograr.',
      },
    ],
  },
  {
    slug: 'arquitectura-gastronomica',
    category: 'gastronomica',
    title: 'Arquitectura Gastronómica',
    label: 'Restaurantes y cafeterías',
    intro:
      'La arquitectura gastronómica ya es una especialidad dentro de la arquitectura comercial y puede determinar el éxito o el fracaso de un negocio del sector. Los colores, las formas, las texturas y el diseño de iluminación son los elementos fundamentales para crear la atmósfera; los revestimientos, la ventilación, la acústica y la cartelería, interna y externa, son aspectos clave que en MD&C conocemos a la perfección.',
    cover: { project: 'burger-king', index: 0 },
    subservices: [
      {
        id: 'diseno',
        short: 'Diseño y conceptualización',
        title: 'Diseño y conceptualización',
        text: 'El diseño y la conceptualización parten de una propuesta de ideas que transmiten la identidad del restaurante y las convierte en espacios armónicos y únicos, que combinan iluminación, sectorización, materiales y más, para que el comensal llegue, disfrute y permanezca relajado durante toda su estancia.',
      },
      {
        id: 'look-feel',
        short: 'Look & Feel',
        title: 'Look & Feel',
        text: 'Un buen restaurante no se valora solo por su comida: sus ambientes deben crear ese sentimiento especial que conecta a sus clientes con su cocina. Si quiere que su local tenga el estilo que imagina y transmita la identidad que caracteriza a su cocina, deje su proyecto en nuestras manos: en MD&C somos especialistas en trasladar esas sensaciones a sus clientes.',
      },
      {
        id: 'implementacion',
        short: 'Acondicionamiento e implementación',
        title: 'Acondicionamiento e implementación',
        text: 'Acondicionar, implementar y remodelar un espacio es la forma en que plasmamos el diseño y convertimos los sueños en realidad. Le ayudamos a llevar a cabo los cambios necesarios para el éxito de su restaurante y el bienestar de sus clientes. Diseñamos y ejecutamos proyectos de acondicionamiento a cualquier escala: nuevos espacios o renovación de ambientes anticuados o en desuso. Con nuestro equipo de arquitectos lo acompañamos desde la definición de sus necesidades hasta la entrega llave en mano.',
      },
      {
        id: 'gerencia',
        short: 'Gerencia de proyectos',
        title: 'Gerencia de proyectos',
        text: 'Aplicamos conocimientos, habilidades, herramientas y técnicas para alcanzar o superar las necesidades y expectativas de nuestros clientes en el desarrollo de un proyecto gastronómico: eso es para nosotros la gerencia de proyectos. En MD&C nos permite equilibrar alcance, tiempo, costo y calidad para que el proyecto sea eficiente.',
      },
      {
        id: 'remodelacion',
        short: 'Remodelación',
        title: 'Remodelación',
        text: 'En MD&C remodelar es comunicar a todos sus clientes nuevas razones para entrar. La imagen que perciba su comensal, dentro y fuera del restaurante, provoca un impacto positivo y lo hace sentir cómodo en un ambiente especial. No importa la dimensión de su proyecto: el concepto que quiera crear, lo podemos lograr.',
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/**
 * Las nueve especialidades de servicio (2026-11-28), con los textos de la clienta. Las tres últimas
 * (consultoría, gerencia y construcción) son servicios principales, no complementarios: MD&C también
 * actúa como contratista principal. `detail` enlaza a la ficha del servicio (solo las 3 líneas que ya la
 * tienen); `category` lleva al portafolio filtrado; `tipo` preselecciona el formulario de contacto;
 * `photo` es la foto panorámica de un proyecto propio (clave de images.json y posición).
 */
export type ServiceCard = {
  id: string;
  title: string;
  /** Un párrafo por elemento. */
  paragraphs: string[];
  detail?: string;
  category?:
    'retail' | 'inmobiliario' | 'corporativa' | 'residencial' | 'gastronomica' | 'educacion';
  tipo: string;
  photo: { key: string; index: number; project: string };
};

export const serviceCatalog: ServiceCard[] = [
  {
    id: 'arquitectura-comercial-retail',
    title: 'Arquitectura comercial y retail',
    paragraphs: [
      'Diseñamos y ejecutamos espacios comerciales que fortalecen la identidad de las marcas, potencian su posicionamiento y optimizan la experiencia de compra.',
      'Desarrollamos conceptos comerciales, store planning, visual merchandising, tiendas, showrooms e implementaciones integrales, alineando el diseño arquitectónico con los objetivos comerciales de cada cliente.',
    ],
    detail: 'arquitectura-retail',
    category: 'retail',
    tipo: 'Retail',
    photo: { key: 'andean-inkalpaca-mall-aventura-arequipa', index: 1, project: 'Andean · Mall Aventura Plaza' },
  },
  {
    id: 'desarrollo-inmobiliario-urbanismo',
    title: 'Desarrollo inmobiliario y urbanismo',
    paragraphs: [
      'Transformamos el potencial de un terreno en oportunidades de desarrollo inmobiliario mediante propuestas arquitectónicas estratégicas, funcionales y económicamente viables.',
      'Desarrollamos estudios de cabida, factibilidad, conjuntos habitacionales, edificios multifamiliares, condominios y habilitaciones urbanas, buscando maximizar el valor de la inversión.',
    ],
    category: 'inmobiliario',
    tipo: 'Inmobiliario',
    photo: { key: 'residencial-los-ciruelos', index: 0, project: 'Residencial Los Ciruelos' },
  },
  {
    id: 'arquitectura-corporativa',
    title: 'Arquitectura corporativa',
    paragraphs: [
      'Diseñamos espacios de trabajo que proyectan la identidad empresarial, promueven la productividad y responden a las nuevas dinámicas laborales.',
      'Desarrollamos e implementamos oficinas, sedes corporativas y edificios empresariales, integrando funcionalidad, tecnología, confort y eficiencia espacial.',
    ],
    detail: 'arquitectura-corporativa',
    category: 'corporativa',
    tipo: 'Corporativo',
    photo: { key: 'oficinas-porta', index: 0, project: 'Oficinas Porta' },
  },
  {
    id: 'arquitectura-residencial',
    title: 'Arquitectura residencial',
    paragraphs: [
      'Concebimos espacios habitacionales con identidad propia, donde el diseño, la calidad espacial y la relación con el entorno se convierten en protagonistas.',
      'Desarrollamos viviendas unifamiliares, residencias exclusivas, casas de playa y condominios, cuidando cada detalle arquitectónico y constructivo.',
    ],
    category: 'residencial',
    tipo: 'Residencial',
    photo: { key: 'casa-asia-golf', index: 0, project: 'Casa Asia Golf' },
  },
  {
    id: 'arquitectura-gastronomica',
    title: 'Arquitectura gastronómica',
    paragraphs: [
      'Creamos espacios gastronómicos con personalidad, capaces de transmitir la esencia de cada marca y generar experiencias memorables.',
      'Diseñamos e implementamos restaurantes, cafeterías y cadenas gastronómicas, integrando estética, funcionalidad, distribución estratégica y eficiencia operativa.',
    ],
    detail: 'arquitectura-gastronomica',
    category: 'gastronomica',
    tipo: 'Gastronómico',
    photo: { key: 'starbucks-cayma', index: 0, project: 'Starbucks · Cayma' },
  },
  {
    id: 'arquitectura-educativa-institucional',
    title: 'Arquitectura educativa e institucional',
    paragraphs: [
      'Desarrollamos espacios que favorecen el aprendizaje, la interacción y el bienestar de sus usuarios.',
      'Proyectamos infraestructura educativa e institucional bajo criterios de innovación, flexibilidad, accesibilidad, seguridad y eficiencia funcional, respondiendo a las necesidades presentes y futuras de cada organización.',
    ],
    category: 'educacion',
    tipo: 'Educativo',
    photo: { key: 'cibertec-san-juan-de-lurigancho', index: 0, project: 'Cibertec · San Juan de Lurigancho' },
  },
  {
    id: 'consultoria-asesoria-tecnica',
    title: 'Consultoría y asesoría técnica',
    paragraphs: [
      'Brindamos asesoramiento especializado para la toma de decisiones arquitectónicas, técnicas e inmobiliarias, evaluando oportunidades, restricciones normativas, viabilidad y optimización de recursos.',
    ],
    tipo: 'Otro',
    photo: { key: 'divemotor-oficina-y-showroom', index: 0, project: 'Oficina y showroom Divemotor' },
  },
  {
    id: 'gerencia-supervision-proyectos',
    title: 'Gerencia y supervisión de proyectos',
    paragraphs: [
      'Lideramos la planificación, coordinación y control integral de proyectos, gestionando presupuestos, cronogramas, especialidades técnicas y estándares de calidad, con el objetivo de proteger la inversión de nuestros clientes.',
    ],
    tipo: 'Otro',
    photo: { key: 'hero/procesos-constructivos', index: 1, project: 'Equipo MD&C en obra' },
  },
  {
    id: 'construccion-implementacion-integral',
    title: 'Construcción e implementación integral',
    paragraphs: [
      'Asumimos el rol de contratista principal, gestionando y ejecutando obras de arquitectura, remodelación e implementación integral.',
      'Coordinamos equipos multidisciplinarios, especialidades, proveedores y procesos constructivos, bajo criterios de calidad, seguridad, cumplimiento de plazos y control presupuestal.',
      'Desarrollamos proyectos llave en mano, de acuerdo con los requerimientos y alcance de cada cliente.',
    ],
    tipo: 'Otro',
    photo: { key: 'hero/procesos-constructivos', index: 0, project: 'Procesos constructivos' },
  },
];

/** Hero de /servicios (2026-11-28): texto de la clienta y secuencia de fotos panorámicas. */
export const servicesHero = {
  label: '02 / Servicios',
  lines: ['Diseñamos con visión.', 'Gestionamos con precisión.', 'Construimos con excelencia.'],
  lead: 'Integramos arquitectura, ingeniería, gerencia de proyectos y construcción, desarrollando soluciones que optimizan la inversión, potencian los negocios y responden a las exigencias de cada proyecto.',
  tagline: 'De la conceptualización a la entrega final',
  /** `key`/`index` apuntan a images.json. La foto de ejecución de obra 02 (640 px) no se usa por su baja resolución. */
  slides: [
    {
      key: 'hero/svc-comercial',
      index: 0,
      label: 'Arquitectura comercial y retail',
      project: 'Andean · Mall Aventura Plaza',
      alt: 'Tienda Andean en Mall Aventura Plaza, proyecto de MD&C Arquitectos',
    },
    {
      key: 'hero/svc-corporativa',
      index: 0,
      label: 'Arquitectura corporativa',
      project: 'Oficinas Porta',
      alt: 'Oficinas Porta, proyecto de MD&C Arquitectos',
    },
    {
      key: 'habilitacion-urbana-la-victoria',
      index: 1,
      label: 'Desarrollo inmobiliario',
      project: 'Habilitación Urbana La Victoria',
      alt: 'Habilitación urbana con áreas verdes, proyecto de Canales Arquitectos',
    },
    {
      key: 'hero/svc-obra-retail',
      index: 0,
      label: 'Ejecución de obras retail',
      project: 'Porta Pro',
      alt: 'Tienda Porta Pro ejecutada por MD&C Arquitectos',
    },
    {
      key: 'hero/svc-procesos',
      index: 0,
      label: 'Procesos constructivos',
      project: 'Obra de MD&C',
      alt: 'Personal de MD&C Arquitectos en una obra de acondicionamiento',
    },
    {
      key: 'hero/svc-procesos',
      index: 1,
      label: 'Procesos constructivos',
      project: 'Equipo MD&C en obra',
      alt: 'Equipo de MD&C Arquitectos colocando un cerramiento en obra',
    },
  ],
} as const;
