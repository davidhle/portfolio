import type { Dictionary } from './en';

// Textos de la interfaz y de las secciones en español. Mismas claves que
// en.ts (lo impone el tipo); marcado: [texto](url) y **negrita**,
// marcadores: {name}.
//
// Estilo: español internacional neutro, en primera persona; tú para
// dirigirse a quien lee ("Haz clic"); sin regionalismos ni voseo; formas
// inclusivas sin @, x ni e (personas participantes, equipo); comillas
// angulares («…»); fechas como «sep. 2022 – abr. 2025». Nombres propios,
// instituciones, títulos de grado y nombres de cursos, en el original.
// Solo se publica si 'es' está en ENABLED_LOCALES (src/i18n/locales.ts).
export const es: Dictionary = {
  meta: {
    homeTitle: 'David Lê — Investigador y diseñador de experiencia de usuario',
    homeDescription:
      'David Lê, investigador y diseñador de experiencia de usuario, trabaja junto a comunidades para entender sus historias y necesidades, y diseña con ellas, desde prototipos probados hasta narrativas visuales claras. Casos de estudio: Dabble, ChoreoMapper, Hey Siri, Seestadt ARobot.',
    ogLocale: 'es_ES',
    jobTitle: 'Investigador y diseñador de experiencia de usuario',
  },

  nav: {
    label: 'Secciones',
    about: 'Sobre mí',
    work: 'Proyectos',
    cv: 'CV',
  },

  controls: {
    languageLabel: 'Idioma',
    themeToDark: 'Cambiar al modo oscuro',
    themeToLight: 'Cambiar al modo claro',
  },

  hero: {
    greeting: 'Hola 👋🏼 yo soy',
    alsoKnownAs: 'también',
    /** In Spanish, unlike en/de: written out for readers outside tech; masculine per David */
    role: 'Investigador y diseñador de experiencia de usuario',
    intro:
      'Trabajo junto a comunidades para entender sus historias y necesidades, y diseño con ellas, desde prototipos probados hasta narrativas visuales claras.',
    portraitAlt:
      'David sonríe y levanta el pulgar junto a la diapositiva de título de ChoreoMapper proyectada, en la defensa de su tesis de máster',
  },

  about: {
    heading: 'Sobre mí',
    blocks: [
      {
        heading: 'Me mueven la curiosidad y la creatividad',
        text: 'Empecé estudiando informática y, después de mis primeras prácticas profesionales, me cambié a [Computational Media](https://computationalmedia.gatech.edu/): quería dedicarme al lado creativo y más cercano al diseño de la informática. Eso, junto con mi curiosidad por otras lenguas y culturas, me llevó al [máster en Human-Computer Interaction de la Bauhaus-Universität Weimar](https://www.uni-weimar.de/de/medien/studium/human-computer-interaction-msc/the-programme/). Allí seguí explorando lenguas y culturas, prácticas creativas y cómo situar los métodos de HCI en esos contextos.',
      },
      {
        heading: 'Lo que más me llena: diseñar e investigar para personas y espacios subrepresentados',
        text: 'La accesibilidad atraviesa el trabajo que me atrae: detectar sesgos en el diseño de productos y trabajar con personas subrepresentadas para que los beneficios de una tecnología también les lleguen. La investigación en HCI y UX que más me importa fortalece a quienes el diseño de productos dominante deja de lado; por eso me inclino por el diseño participativo y por la HCI feminista y queer.',
      },
    ],
    alsoFoundHeading: 'También me puedes encontrar…',
    alsoFound: [
      '🪨 en el gimnasio de escalada, practicando movimientos dinámicos o en mi pared favorita: la placa',
      '💃🏻 en el estudio de danza, practicando equilibrios sobre las manos o puliendo mis trucos, aéreos y de suelo',
      '🛋️ en casa leyendo, haciendo crochet, estudiando un idioma o pensando en qué nuevo pasatiempo probar',
    ],
    photoAlts: {
      portraitWave: 'David con una camisa holgada de rayas en una terraza soleada, con una mano levantada hacia la cámara.',
      pole: 'David boca abajo en la barra de pole dance, con las rodillas recogidas y una mano agarrada abajo, en un estudio con luz roja.',
      portraitBeach: 'David en la playa al atardecer, levantando una lata de cerveza y sonriendo a la cámara.',
      boulder: 'David escalando un bloque alto de arenisca en placa en Bahratal, estirándose hacia un agarre cerca de la cima.',
      bauhaus:
        'David subiendo la escalera de caracol de la Bauhaus-Universität Weimar, bajo un mural de formas azules, rojas y amarillas.',
    },
  },

  work: {
    heading: 'Proyectos destacados',
    tagsLabel: 'Métodos',
    comingSoon: 'Próximamente',
    underConstruction: 'En construcción',
    statusNote: 'Los proyectos marcados como «{label}» aún se están terminando, así que sus textos y contenidos pueden cambiar.',
    lastUpdated: 'Última actualización:',
  },

  projects: {
    choreomapper: {
      title: 'ChoreoMapper',
      tagline: 'Tesis de máster: un archivo vivo de trayectorias en la danza, codiseñado con mujeres profesionales de la danza',
    },
    'hey-siri': {
      title: 'Hey Siri, Are You Feminist?',
      tagline: 'Estudio de HCI feminista sobre cómo las mujeres usan y perciben los asistentes de voz',
    },
    arobot: {
      title: 'Seestadt ARobot',
      tagline: 'Robot especulativo de AR que hace visibles los patrones de movilidad de un barrio para quienes viven en él',
    },
    dabble: {
      title: 'Dabble',
      tagline: 'Aplicación web para registrar y visualizar momentos de mis pasatiempos',
    },
  },

  cv: {
    heading: 'Currículum vítae',
    groups: [
      {
        heading: 'Formación',
        entries: [
          { years: '2020–2025', title: 'M.Sc. Human-Computer Interaction', place: 'Bauhaus-Universität Weimar, Weimar, Alemania' },
          {
            years: '2021–2022',
            title: 'M.Sc. Media & Human-Centered Computing (Erasmus)',
            place: 'Technische Universität Wien, Viena, Austria',
          },
          { years: '2015–2020', title: 'B.Sc. Computational Media', place: 'Georgia Institute of Technology, Atlanta, EE. UU.' },
          {
            years: '2019',
            title: 'Bachelor in Film, Television & Media Studies (Erasmus)',
            place: 'Universidad Carlos III Madrid, Getafe, España',
          },
          {
            years: '2017',
            title: 'Faculty-Led Undergraduate Summer Program',
            place: 'Universitat Politècnica de Catalunya, Barcelona, España',
          },
        ],
      },
      {
        heading: 'Experiencia profesional',
        entries: [
          { years: '2022–2023', title: 'Prácticas de investigación en HCI', place: 'Ex)Situ, Université Paris-Saclay, París, Francia' },
          { years: '2019', title: 'Prácticas en Program Management', place: 'Microsoft, Redmond, Washington, EE. UU.' },
          { years: '2018', title: 'Prácticas en Strategic Solutions Engineering', place: 'Zuora, Atlanta, Georgia, EE. UU.' },
          { years: '2017', title: 'Prácticas en desarrollo de software', place: 'CareerBuilder, Norcross, Georgia, EE. UU.' },
        ],
      },
    ],
    languagesHeading: 'Idiomas',
    languages: ['Inglés (nativo)', 'Alemán (C1)', 'Español (C1)', 'Francés (B1)', 'Vietnamita (A2)'],
    workEligibility: 'Ciudadanía estadounidense con permiso de residencia en Alemania; cumplo los requisitos para la Tarjeta Azul de la UE.',
    credit: 'Tipografía del título: Patriot, de Hoàng Lê, vía [Republish](https://republi.sh/)',
  },

  caseStudy: {
    pagerLabel: 'Casos de estudio',
    pagerLabelEnd: 'Casos de estudio (final de la página)',
    backToWork: 'Volver a Proyectos',
    signatureLabel: 'David Lê — volver al portafolio',
    tagsLabel: 'Métodos',
    details: {
      collaborators: 'Equipo',
      affiliations: 'Instituciones',
      location: 'Lugar',
      supervisors: 'Supervisión',
      period: 'Periodo',
    },
    underConstructionTitle: 'En construcción',
    underConstructionText: 'sigo terminando este caso de estudio, así que su contenido puede cambiar.',
    glance: {
      heading: 'De un vistazo',
      problem: 'Problema',
      role: 'Mi rol',
      methods: 'Métodos',
      decisions: 'Decisiones clave',
      outcome: 'Resultado',
    },
    outline: {
      label: 'Contenido del caso de estudio',
      show: 'Mostrar contenido',
      hide: 'Ocultar contenido',
    },
  },

  media: {
    photo: 'Foto',
    photoPlaceholder: 'Foto pendiente: {label}',
    photoPlaceholderOf: '({n} de {total})',
    previousImage: 'Imagen anterior',
    nextImage: 'Imagen siguiente',
    goToImage: 'Ir a la imagen {n}',
    slideOf: '{n} de {total}',
    pause: 'Pausar',
    play: 'Reproducir',
    openInNewTab: 'Abrir en una pestaña nueva ↗',
    openInNewTabLabel: '{label}: abrir en una pestaña nueva',
    viewPresentation: 'Ver presentación ↗',
    viewPresentationLabel: '{label}: ver la presentación en una pestaña nueva',
    zoomHint: 'Haz clic para explorar',
    zoomOpen: 'Abrir vista ampliable: {label}',
    zoomableImage: 'Imagen ampliable',
    image: 'imagen',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    zoomFit: 'Ajustar',
    close: 'Cerrar',
    comparisonLabel: 'Comparación de antes y después',
    previousThemes: 'Temas anteriores',
    updatedThemes: 'Temas revisados',
  },

  languageHint: {
    text: 'Esta página también está disponible en español.',
    link: 'Ver en español',
    dismiss: 'Cerrar aviso',
  },
};
