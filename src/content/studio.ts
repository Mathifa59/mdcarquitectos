/**
 * Textos institucionales según las directrices de rediseño (2026-11-26) y los ajustes de la clienta
 * del 2026-11-28. Se publican tal cual (solo ortografía y tildes).
 * Los textos anteriores (fusión de dos empresas, 7 líneas de negocio, "Nuestros fundadores") quedan en
 * el historial de git y en la rama `version-actual-2026-11-26`.
 */

export const slogan = 'Ideas que construyen espacios extraordinarios.';

/** Texto institucional anterior de /estudio (se conserva por referencia; ya no se muestra en la página). */
export const about = {
  label: '01 / El estudio',
  title: 'Dos trayectorias. Una visión compartida.',
  paragraphs: [
    'MD&C ARQUITECTOS nace de la unión estratégica de MDC Arquitectos y Canales Arquitectos. Integramos la experiencia en arquitectura comercial y corporativa con una sólida trayectoria en arquitectura, urbanismo y desarrollo inmobiliario. Dos equipos complementarios, una visión compartida: crear proyectos que aporten valor a las personas, a los negocios y a la ciudad.',
    'Acompañamos a nuestros clientes desde la evaluación de una oportunidad y la conceptualización hasta el desarrollo técnico, la gestión y la ejecución, según el alcance de cada encargo. Nuestro enfoque combina identidad, funcionalidad, calidad arquitectónica y una gestión responsable de la inversión.',
    'Creemos en una arquitectura que trasciende la forma: fortalece la identidad de las marcas, optimiza el uso de los recursos y contribuye a mejorar la calidad de los espacios que habitamos.',
  ],
  signature: 'MD&C ARQUITECTOS',
  slogan,
} as const;

/** Hero de /estudio (2026-11-28): tres frases sobre dos fotos contiguas. */
export const studioHero = {
  label: '01 / El estudio',
  lines: ['Unimos experiencia.', 'Multiplicamos capacidades.', 'Construimos futuro.'],
  tagline: 'Arquitectura · Gestión · Construcción',
  signature: 'MD&C ARQUITECTOS',
} as const;

/** "Nuestro enfoque" (2026-11-28). */
export const approach = {
  label: 'Nuestro enfoque',
  headline: 'Entendemos la arquitectura como una estrategia de transformación.',
  blocks: [
    'En MD&C ARQUITECTOS concebimos la arquitectura como una disciplina que va más allá del diseño. Cada proyecto representa una oportunidad para transformar el entorno, potenciar negocios y generar valor a través de soluciones arquitectónicas inteligentes.',
    'La integración de nuestras dos firmas reúne experiencia, especialización y capacidad de gestión, permitiéndonos abordar proyectos de distintas escalas y niveles de complejidad, con una visión integral y estratégica.',
    'Entendemos las necesidades de nuestros clientes, interpretamos sus objetivos y los transformamos en propuestas arquitectónicas que equilibran identidad, estética, funcionalidad, viabilidad técnica y rentabilidad.',
    'Acompañamos cada proyecto desde su conceptualización hasta su materialización, integrando arquitectura, ingeniería, gestión y construcción, bajo criterios de calidad, eficiencia y optimización de la inversión.',
    'Nuestro compromiso es desarrollar proyectos con carácter propio, respetando los presupuestos, los plazos y las expectativas de quienes depositan su confianza en nosotros.',
    'Creemos en una arquitectura capaz de fortalecer marcas, transformar negocios, elevar la calidad de vida y contribuir al desarrollo de las ciudades.',
  ],
  closing: 'No solo diseñamos espacios. Construimos valor, identidad y futuro.',
  pillars: [
    {
      title: 'Visión estratégica',
      text: 'Entendemos los objetivos de cada cliente y el potencial de cada inversión.',
    },
    {
      title: 'Identidad arquitectónica',
      text: 'Diseñamos espacios con personalidad, coherencia y propósito.',
    },
    {
      title: 'Gestión integral',
      text: 'Coordinamos diseño, especialidades, presupuestos, cronogramas y ejecución.',
    },
    {
      title: 'Excelencia constructiva',
      text: 'Cuidamos la calidad técnica, los materiales, los detalles y los acabados.',
    },
  ],
} as const;

/** Declaración de marca que cierra la sección sobre negro carbón. */
export const brandStatement = {
  wordmark: 'M D & C  A R Q U I T E C T O S',
  lines: ['Pensamos estratégicamente.', 'Diseñamos con carácter.', 'Construimos con excelencia.'],
  tagline: 'Arquitectura · Gestión · Construcción',
} as const;

export const team = {
  label: '02 / Equipo',
  title: 'Nuestros fundadores y equipo',
} as const;
