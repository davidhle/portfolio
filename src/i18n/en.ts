import type { Widen } from './types';

// English UI and section copy. This file defines the dictionary's shape:
// every other language (de.ts) must have exactly these keys.
//
// Inline markup in strings (rendered by <Rich>): [link text](url) and **bold**.
// {name} placeholders are filled in by fmt().
export const en = {
  meta: {
    /** <title> of the one-pager; case studies use "<title> — David Lê" */
    homeTitle: 'David Lê — User Experience Researcher & Designer',
    homeDescription:
      'David Lê, User Experience Researcher & Designer, works with communities to understand their stories and needs, then designs with them, from tested prototypes to clear visual storytelling. Case studies: Dabble, ChoreoMapper, Hey Siri, Seestadt ARobot.',
    ogLocale: 'en_US',
    jobTitle: 'User Experience Researcher & Designer',
  },

  nav: {
    label: 'Sections',
    about: 'About',
    work: 'Work',
    cv: 'CV',
  },

  controls: {
    languageLabel: 'Language',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
  },

  hero: {
    greeting: 'Hi 👋🏼 my name is',
    /** Screen readers hear "David Lê, also Đạt Lê" */
    alsoKnownAs: 'also',
    /** Spelled out on purpose: "UX" isn't widely known outside tech */
    role: 'User Experience Researcher & Designer',
    intro: 'I work with communities to understand their stories and needs, then design with them, from tested prototypes to clear visual storytelling.',
    portraitAlt:
      "David smiling and giving a thumbs-up beside a projected ChoreoMapper title slide at his master's thesis defense",
  },

  about: {
    heading: 'About Me',
    blocks: [
      {
        heading: 'Curiosity and creativity motivate me',
        text: "I started out in computer science and switched to [computational media](https://computationalmedia.gatech.edu/) after my first internship: I wanted the creative, design-focused side of computing. That, and my curiosity about other languages and cultures, brought me to the [Human-Computer Interaction master's at Bauhaus-Universität Weimar](https://www.uni-weimar.de/de/medien/studium/human-computer-interaction-msc/the-programme/). There I kept exploring languages and cultures, creative practices, and how HCI methods can be situated in those contexts.",
      },
      {
        heading: 'I feel fulfilled when designing & researching for underrepresented people & spaces',
        text: "Accessibility runs through the work I'm drawn to: uncovering bias in product design, and working with underrepresented people so the benefits of a technology reach them too. The HCI and UX research I care about most empowers people whom mainstream product design underserves, which is why I gravitate toward participatory design and feminist and queer HCI.",
      },
    ],
    alsoFoundHeading: 'I can also be found…',
    alsoFound: [
      '🪨 at the bouldering gym, practicing dynamic moves or on my favorite wall: the slab',
      '💃🏻 at the dance studio, working on handstands or cleaning up my tricks, aerial & floor',
      '🛋️ at home reading, crocheting, studying a language, or considering a new hobby to dabble in',
    ],
    photoAlts: {
      portraitWave: 'David in a loose striped shirt on a sunny terrace, holding a hand up toward the camera.',
      pole: 'David upside down on a pole in a tucked grip, knees pulled in and one hand gripping low, in a studio lit red.',
      portraitBeach: 'David at the beach at dusk, holding up a can of beer and smiling at the camera.',
      boulder: 'David climbing a tall sandstone slab boulder at Bahratal, reaching for a hold near the top.',
      bauhaus:
        'David climbing the spiral staircase at Bauhaus University Weimar, under a mural of blue, red, and yellow shapes.',
    },
  },

  work: {
    heading: 'Selected Work',
    tagsLabel: 'Methods',
    comingSoon: 'Coming soon',
    underConstruction: 'Under construction',
    /** Under the heading; {label} is underConstruction, so the two always match */
    statusNote: 'Projects marked “{label}” are still being finalized, so their copy and content may change.',
    /** Followed by the date (src/data/lastUpdated.ts) and a full stop */
    lastUpdated: 'Last updated',
  },

  /** Work card title and tagline per project id (see src/data/projects.ts) */
  projects: {
    choreomapper: {
      title: 'ChoreoMapper',
      tagline: "Master's thesis: a living archive of dance careers, co-designed with female dance practitioners",
    },
    'hey-siri': {
      title: 'Hey Siri, Are You Feminist?',
      tagline: 'Feminist HCI study of how women use and perceive voice assistants',
    },
    arobot: {
      title: 'Seestadt ARobot',
      tagline: "Speculative AR robot that makes a district's mobility patterns visible to its residents",
    },
    dabble: {
      title: 'Dabble',
      tagline: 'Web app for logging and visualizing moments across hobbies',
    },
  },

  cv: {
    heading: 'Curriculum Vitae',
    groups: [
      {
        heading: 'Education',
        entries: [
          { years: '2020–2025', title: 'M.Sc. Human-Computer Interaction', place: 'Bauhaus-Universität Weimar, Weimar, Germany' },
          {
            years: '2021–2022',
            title: 'M.Sc. Media & Human-Centered Computing (Erasmus)',
            place: 'Technische Universität Wien, Vienna, Austria',
          },
          { years: '2015–2020', title: 'B.Sc. Computational Media', place: 'Georgia Institute of Technology, Atlanta, USA' },
          {
            years: '2019',
            title: 'Bachelor in Film, Television & Media Studies (Erasmus)',
            place: 'Universidad Carlos III Madrid, Getafe, Spain',
          },
          {
            years: '2017',
            title: 'Faculty-Led Undergraduate Summer Program',
            place: 'Universitat Politècnica de Catalunya, Barcelona, Spain',
          },
        ],
      },
      {
        heading: 'Career',
        entries: [
          { years: '2022–2023', title: 'HCI Research Intern', place: 'Ex)Situ, Université Paris-Saclay, Paris, France' },
          { years: '2019', title: 'Program Manager Intern', place: 'Microsoft, Redmond, Washington, USA' },
          { years: '2018', title: 'Strategic Solutions Engineer Intern', place: 'Zuora, Atlanta, Georgia, USA' },
          { years: '2017', title: 'Software Engineer Intern', place: 'CareerBuilder, Norcross, Georgia, USA' },
        ],
      },
    ],
    languagesHeading: 'Languages',
    languages: ['English (native)', 'German (C1)', 'Spanish (C1)', 'French (B1)', 'Vietnamese (A2)'],
    /** Optional: set to '' (in every language) to hide the line */
    workEligibility: 'US citizen with a German residence permit; eligible for the EU Blue Card.',
    credit: 'Title typeface: Patriot by Hoàng Lê, via [Republish](https://republi.sh/)',
  },

  caseStudy: {
    pagerLabel: 'Case studies',
    pagerLabelEnd: 'Case studies (end of page)',
    backToWork: 'Back to Work',
    signatureLabel: 'David Lê — back to the portfolio',
    tagsLabel: 'Methods',
    details: {
      collaborators: 'Collaborators',
      affiliations: 'Affiliations',
      location: 'Location',
      supervisors: 'Supervision',
      period: 'Period',
    },
    underConstructionTitle: 'Under construction',
    underConstructionText: 'this case study is still being finalized, so its content may change.',
    glance: {
      heading: 'At a glance',
      problem: 'Problem',
      role: 'My role',
      methods: 'Methods',
      decisions: 'Key decisions',
      outcome: 'Outcome',
    },
    outline: {
      label: 'Case study contents',
      show: 'Show contents',
      hide: 'Hide contents',
    },
  },

  /** Built-in text of the MDX components (slideshows, embeds, lightbox…) */
  media: {
    photo: 'Photo',
    photoPlaceholder: 'Photo placeholder: {label}',
    photoPlaceholderOf: '({n} of {total})',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    goToImage: 'Go to image {n}',
    slideOf: '{n} of {total}',
    pause: 'Pause',
    play: 'Play',
    openInNewTab: 'Open in new tab ↗',
    openInNewTabLabel: '{label}: open in new tab',
    viewPresentation: 'View presentation ↗',
    viewPresentationLabel: '{label}: view presentation in a new tab',
    zoomHint: 'Click to explore',
    zoomOpen: 'Open zoomable view: {label}',
    zoomableImage: 'Zoomable image',
    image: 'image',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    zoomFit: 'Fit',
    close: 'Close',
    comparisonLabel: 'Before and after comparison',
    previousThemes: 'Previous themes',
    updatedThemes: 'Updated themes',
  },

  /** Shown on English pages, in the visitor's preferred site language (from de.ts, es.ts…), when their browser prefers it */
  languageHint: {
    text: 'This page is also available in English.',
    link: 'Switch to English',
    dismiss: 'Dismiss',
  },
} as const;

export type Dictionary = Widen<typeof en>;
