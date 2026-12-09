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
 * Servicios de MD&C (2026-12-08). Los tipos de proyecto (retail, inmobiliario, corporativo, residencial,
 * gastronómico, educativo) ya no son servicios: pasaron a Proyectos. Las dos firmas (MDC y Canales)
 * ofrecen todos estos servicios, sin distinguir por origen.
 * TODO-CONFIRMAR: la clienta mandó el listado en una imagen que no llegó; solo se conocen 07 Estudio de
 * cabida, 08 Gestión de expediente técnico integral y 10 Supervisión de obra. El resto del orden y los
 * textos de 07, 08 y 10 son propuesta (marcados abajo) hasta que ella los confirme.
 * `photo` es la foto de un proyecto propio (clave de images.json y posición).
 */
export type ServiceCard = {
  id: string;
  title: string;
  /** Un párrafo por elemento. */
  paragraphs: string[];
  tipo: string;
  photo: { key: string; index: number; project: string };
};

export const serviceCatalog: ServiceCard[] = [
  {
    id: 'diseno-conceptualizacion',
    title: 'Diseño y conceptualización',
    paragraphs: [
      'Partimos de una propuesta de ideas que transmiten la identidad del cliente y sus valores, y las transformamos en espacios únicos, funcionales y rentables.',
      'Nos inspiramos en la marca, en las tendencias y en los objetivos de cada proyecto.',
    ],
    tipo: 'Otro',
    photo: { key: 'andean-inkalpaca-mall-aventura-arequipa', index: 0, project: 'Andean · Mall Aventura Plaza' },
  },
  {
    id: 'look-feel',
    title: 'Look & Feel',
    paragraphs: [
      'La impresión del primer momento es decisiva para impactar, sorprender y despertar curiosidad.',
      'Trasladamos las sensaciones y la identidad que cada marca o empresa quiere transmitir a la experiencia visual de sus espacios.',
    ],
    tipo: 'Otro',
    photo: { key: 'new-balance', index: 0, project: 'New Balance · Jockey Plaza' },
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
    id: 'gerencia-proyectos',
    title: 'Gerencia de proyectos',
    paragraphs: [
      'Lideramos la planificación, coordinación y control integral de proyectos, gestionando presupuestos, cronogramas, especialidades técnicas y estándares de calidad, con el objetivo de proteger la inversión de nuestros clientes.',
    ],
    tipo: 'Otro',
    photo: { key: 'topitop-mega-plaza', index: 0, project: 'Topitop · Mega Plaza' },
  },
  {
    id: 'acondicionamiento-implementacion',
    title: 'Acondicionamiento e implementación',
    paragraphs: [
      'Acondicionar e implementar un espacio es la forma en que plasmamos el diseño y convertimos las ideas en realidad, sin importar la naturaleza ni la escala del proyecto.',
      'Acompañamos al cliente desde la definición de sus necesidades hasta la entrega llave en mano.',
    ],
    tipo: 'Otro',
    photo: { key: 'marathon-san-borja', index: 1, project: 'Marathon · San Borja' },
  },
  {
    id: 'remodelacion',
    title: 'Remodelación',
    paragraphs: [
      'Remodelar es comunicar nuevas razones para entrar y renovar la experiencia de quienes usan el espacio.',
      'Intervenimos locales, oficinas y ambientes existentes de cualquier dimensión, logrando el concepto que cada cliente quiere crear.',
    ],
    tipo: 'Otro',
    photo: { key: 'burger-king', index: 0, project: 'Burger King' },
  },
  {
    // TODO-CONFIRMAR: nombre dado por la clienta; texto propuesto (basado en su descripción de desarrollo inmobiliario).
    id: 'estudio-cabida',
    title: 'Estudio de cabida',
    paragraphs: [
      'Evaluamos el potencial de un terreno y desarrollamos propuestas de cabida que permiten maximizar el valor de la inversión, con criterios de factibilidad normativa, funcionalidad y viabilidad económica.',
    ],
    tipo: 'Inmobiliario',
    photo: { key: 'residencial-los-ciruelos', index: 0, project: 'Residencial Los Ciruelos' },
  },
  {
    // TODO-CONFIRMAR: nombre dado por la clienta; texto propuesto.
    id: 'gestion-expediente-tecnico',
    title: 'Gestión de expediente técnico integral',
    paragraphs: [
      'Coordinamos y desarrollamos el expediente técnico del proyecto, integrando arquitectura, especialidades, presupuestos y cronogramas, para llevarlo a la ejecución con información completa y precisa.',
    ],
    tipo: 'Otro',
    photo: { key: 'multifamiliar-colonial-cissac', index: 0, project: 'Multifamiliar Colonial' },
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
  {
    // TODO-CONFIRMAR: nombre dado por la clienta; texto propuesto.
    id: 'supervision-obra',
    title: 'Supervisión de obra',
    paragraphs: [
      'Supervisamos la ejecución de obras de arquitectura, remodelación e implementación, controlando la calidad, los plazos y el presupuesto para asegurar que lo construido responda al proyecto.',
    ],
    tipo: 'Otro',
    photo: { key: 'hero/procesos-constructivos', index: 1, project: 'Equipo MD&C en obra' },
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
      label: 'Diseño y conceptualización',
      project: 'Andean · Mall Aventura Plaza',
      alt: 'Tienda Andean en Mall Aventura Plaza, proyecto de MD&C Arquitectos',
    },
    {
      key: 'hero/svc-corporativa',
      index: 0,
      label: 'Consultoría y asesoría técnica',
      project: 'Oficinas Porta',
      alt: 'Oficinas Porta, proyecto de MD&C Arquitectos',
    },
    {
      key: 'habilitacion-urbana-la-victoria',
      index: 1,
      label: 'Estudio de cabida',
      project: 'Habilitación Urbana La Victoria',
      alt: 'Habilitación urbana con áreas verdes, proyecto de Canales Arquitectos',
    },
    {
      key: 'hero/svc-obra-retail',
      index: 0,
      label: 'Acondicionamiento e implementación',
      project: 'Porta Pro',
      alt: 'Tienda Porta Pro ejecutada por MD&C Arquitectos',
    },
    {
      key: 'hero/svc-procesos',
      index: 0,
      label: 'Construcción e implementación integral',
      project: 'Obra de MD&C',
      alt: 'Personal de MD&C Arquitectos en una obra de acondicionamiento',
    },
    {
      key: 'hero/svc-procesos',
      index: 1,
      label: 'Supervisión de obra',
      project: 'Equipo MD&C en obra',
      alt: 'Equipo de MD&C Arquitectos colocando un cerramiento en obra',
    },
  ],
} as const;
