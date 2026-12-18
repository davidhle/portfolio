import type { Widen } from './types';

// English UI and section copy. This file defines the dictionary's shape:
// every other language (de.ts) must have exactly these keys.
//
// Inline markup in strings (rendered by <Rich>): [link text](url) and **bold**.
// {name} placeholders are filled in by fmt().
export const en = {
  meta: {
    /** <title> of the one-pager; case studies use "<title> — David Lê" */
    homeTitle: 'David Lê — Portfolio',
    homeDescription:
      'Portfolio of David Lê: HCI and UX research, participatory design, and prototypes — case studies on ChoreoMapper, Hey Siri, Seestadt ARobot and Dabble.',
    ogLocale: 'en_US',
    jobTitle: 'UX Researcher',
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
    headline: '',
    portraitAlt:
      "David smiling and giving a thumbs-up beside a projected ChoreoMapper title slide at his master's thesis defense",
  },

  about: {
    heading: 'About Me',
    blocks: [
      {
        heading: 'Curiosity and creativity motivate me',
        text: "My academic career began with me as a computer science student, but I shifted this trajectory to [computational media](https://computationalmedia.gatech.edu/) after my first internship, because I craved to dive deeper into the more creative and design-focused side of computing. This, paired with my curiosity in other languages and cultures, brought me to [Bauhaus University's Human-Computer Interaction (HCI) program](https://www.uni-weimar.de/de/medien/studium/human-computer-interaction-msc/the-programme/), where I continued my exploration in languages & cultures, creative practices, and HCI methods & how they can be situated in those contexts.",
      },
      {
        heading: 'I feel fulfilled when designing & researching for underrepresented people & spaces',
        text: "Accessibility has also been a through line for the work I've been interested in. From uncovering biases in products' design, to working with underrepresented users to bring more visibility and accessibility to the benefits that certain technology afford, I have found that I am interested mostly in HCI and UX research that empower those who are underserved by mainstream product design.",
      },
    ],
    alsoFoundHeading: 'I can also be found...',
    alsoFound: [
      '🪨 at the bouldering gym practicing dynamic moves or on my favorite wall, the slab wall',
      '💃🏻 at the dance studio working on my handstands or cleaning my tricks, aerial & floor',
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
    heading: 'Highlighted Work Samples',
    tagsLabel: 'Methods',
    comingSoon: 'Coming soon',
    underConstruction: 'Under construction',
  },

  /** Work card title and tagline per project id (see src/data/projects.ts) */
  projects: {
    choreomapper: {
      title: 'ChoreoMapper',
      tagline: "Master's thesis research project — visualization and archival tool for dance practitioners",
    },
    'hey-siri': {
      title: 'Hey Siri, Are You A Feminist?',
      tagline: 'Research study on gender bias in voice assistant design',
    },
    arobot: {
      title: 'ARobot for Sustainable Mobility in Seestadt',
      tagline: 'Speculative design of an AR-based robot for an urban space',
    },
    dabble: {
      title: 'Dabble',
      tagline: 'Web app for hobby tracking, visualization, and reflection',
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
      period: 'Year',
    },
    underConstructionTitle: 'Under construction',
    underConstructionText: 'this case study is still being finalized, so its content may change.',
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

  /** Shown (in German, from de.ts) on English pages to visitors whose browser prefers German */
  languageHint: {
    text: 'This page is also available in English.',
    link: 'Switch to English',
    dismiss: 'Dismiss',
  },
} as const;

export type Dictionary = Widen<typeof en>;
