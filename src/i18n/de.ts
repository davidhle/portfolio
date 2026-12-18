import type { Dictionary } from './en';

// Deutsche UI- und Abschnittstexte. Gleiche Schlüssel wie en.ts (vom Typ
// erzwungen); Markup: [Linktext](url) und **fett**, Platzhalter: {name}.
//
// Stil: Ich-Form, neutrale Formen (Teilnehmende, Forschende), deutsche
// Anführungszeichen („…“), Datumsangaben wie „Sep. 2022 – Apr. 2025“.
// Eigennamen, Kurs- und Abschlussbezeichnungen bleiben im Original.
export const de: Dictionary = {
  meta: {
    homeTitle: 'David Lê – Portfolio',
    homeDescription:
      'Portfolio von David Lê: HCI- und UX-Forschung, partizipatives Design und Prototypen – Fallstudien zu ChoreoMapper, Hey Siri, Seestadt ARobot und Dabble.',
    ogLocale: 'de_DE',
    jobTitle: 'UX Researcher',
  },

  nav: {
    label: 'Abschnitte',
    about: 'Über mich',
    work: 'Projekte',
    cv: 'Lebenslauf',
  },

  controls: {
    languageLabel: 'Sprache',
    themeToDark: 'Zum dunklen Modus wechseln',
    themeToLight: 'Zum hellen Modus wechseln',
  },

  hero: {
    greeting: 'Hallo 👋🏼 ich bin',
    alsoKnownAs: 'auch',
    headline: '',
    portraitAlt:
      'David lächelt und hebt den Daumen neben der projizierten Titelfolie von ChoreoMapper, bei der Verteidigung seiner Masterarbeit',
  },

  about: {
    heading: 'Über mich',
    blocks: [
      {
        heading: 'Neugier und Kreativität treiben mich an',
        text: 'Angefangen habe ich mit Informatik. Nach meinem ersten Praktikum bin ich zu [Computational Media](https://computationalmedia.gatech.edu/) gewechselt, weil mich die kreative, gestalterische Seite der Informatik mehr gereizt hat. Das und meine Neugier auf andere Sprachen und Kulturen haben mich zum [Master Human-Computer Interaction an der Bauhaus-Universität Weimar](https://www.uni-weimar.de/de/medien/studium/human-computer-interaction-msc/the-programme/) gebracht. Dort habe ich mich weiter mit Sprachen und Kulturen beschäftigt, mit kreativen Praktiken und mit der Frage, wie sich HCI-Methoden in diesen Kontexten einsetzen lassen.',
      },
      {
        heading: 'Erfüllung finde ich in Design und Forschung für unterrepräsentierte Menschen und Räume',
        text: 'Zugänglichkeit zieht sich durch alle Arbeiten, die mich interessieren: Verzerrungen im Produktdesign aufdecken oder mit unterrepräsentierten Gruppen arbeiten, damit auch sie sichtbar werden und vom Nutzen einer Technologie profitieren. Am meisten interessiert mich HCI- und UX-Forschung, die Menschen stärkt, die vom gängigen Produktdesign übergangen werden.',
      },
    ],
    alsoFoundHeading: 'Außerdem findet man mich …',
    alsoFound: [
      '🪨 in der Boulderhalle, beim Üben dynamischer Züge oder an meiner Lieblingswand, der Platte',
      '💃🏻 im Tanzstudio, beim Handstandtraining oder beim Feinschliff meiner Tricks, in der Luft und am Boden',
      '🛋️ zu Hause beim Lesen, Häkeln oder Sprachenlernen – oder beim Überlegen, in welches neue Hobby ich als Nächstes reinschnuppere',
    ],
    photoAlts: {
      portraitWave: 'David in einem weiten gestreiften Hemd auf einer sonnigen Terrasse, eine Hand in Richtung Kamera erhoben.',
      pole: 'David kopfüber an der Pole Dance-Stange, Knie angezogen, eine Hand greift tief, in einem rot beleuchteten Studio.',
      portraitBeach: 'David in der Abenddämmerung am Strand, hebt eine Bierdose und lächelt in die Kamera.',
      boulder: 'David an einem hohen Sandstein-Plattenboulder im Bahratal, greift nach einem Griff kurz unter dem Ausstieg.',
      bauhaus:
        'David auf der Wendeltreppe der Bauhaus-Universität Weimar, unter einem Wandbild aus blauen, roten und gelben Formen.',
    },
  },

  work: {
    heading: 'Ausgewählte Projekte',
    tagsLabel: 'Methoden',
    comingSoon: 'Demnächst',
    underConstruction: 'In Arbeit',
  },

  projects: {
    choreomapper: {
      title: 'ChoreoMapper',
      tagline: 'Forschungsprojekt meiner Masterarbeit – ein Visualisierungs- und Archivierungstool für Tanzschaffende',
    },
    'hey-siri': {
      title: 'Hey Siri, Are You A Feminist?',
      tagline: 'Forschungsstudie zu Gender Bias im Design von Sprachassistenten',
    },
    arobot: {
      title: 'ARobot für nachhaltige Mobilität in der Seestadt',
      tagline: 'Spekulatives Design eines AR-Roboters für den Stadtraum',
    },
    dabble: {
      title: 'Dabble',
      tagline: 'Web-App zum Erfassen, Visualisieren und Reflektieren von Hobbys',
    },
  },

  cv: {
    heading: 'Lebenslauf',
    groups: [
      {
        heading: 'Studium',
        entries: [
          { years: '2020–2025', title: 'M.Sc. Human-Computer Interaction', place: 'Bauhaus-Universität Weimar, Weimar, Deutschland' },
          {
            years: '2021–2022',
            title: 'M.Sc. Media & Human-Centered Computing (Erasmus)',
            place: 'Technische Universität Wien, Wien, Österreich',
          },
          { years: '2015–2020', title: 'B.Sc. Computational Media', place: 'Georgia Institute of Technology, Atlanta, USA' },
          {
            years: '2019',
            title: 'Bachelor in Film, Television & Media Studies (Erasmus)',
            place: 'Universidad Carlos III Madrid, Getafe, Spanien',
          },
          {
            years: '2017',
            title: 'Faculty-Led Undergraduate Summer Program',
            place: 'Universitat Politècnica de Catalunya, Barcelona, Spanien',
          },
        ],
      },
      {
        heading: 'Berufserfahrung',
        entries: [
          { years: '2022–2023', title: 'Forschungspraktikum HCI', place: 'Ex)Situ, Université Paris-Saclay, Paris, Frankreich' },
          { years: '2019', title: 'Praktikum Program Management', place: 'Microsoft, Redmond, Washington, USA' },
          { years: '2018', title: 'Praktikum Strategic Solutions Engineering', place: 'Zuora, Atlanta, Georgia, USA' },
          { years: '2017', title: 'Praktikum Softwareentwicklung', place: 'CareerBuilder, Norcross, Georgia, USA' },
        ],
      },
    ],
    credit: 'Titelschrift: Patriot von Hoàng Lê, über [Republish](https://republi.sh/)',
  },

  caseStudy: {
    pagerLabel: 'Fallstudien',
    pagerLabelEnd: 'Fallstudien (Seitenende)',
    backToWork: 'Zurück zu den Projekten',
    signatureLabel: 'David Lê – zurück zum Portfolio',
    tagsLabel: 'Methoden',
    details: {
      collaborators: 'Team',
      affiliations: 'Institutionen',
      location: 'Ort',
      period: 'Jahr',
    },
    underConstructionTitle: 'In Arbeit',
    underConstructionText: 'An dieser Fallstudie arbeite ich noch, der Inhalt kann sich also ändern.',
    outline: {
      label: 'Inhalt der Fallstudie',
      show: 'Inhaltsverzeichnis einblenden',
      hide: 'Inhaltsverzeichnis ausblenden',
    },
  },

  media: {
    photo: 'Foto',
    photoPlaceholder: 'Platzhalter für Foto: {label}',
    photoPlaceholderOf: '({n} von {total})',
    previousImage: 'Vorheriges Bild',
    nextImage: 'Nächstes Bild',
    goToImage: 'Zu Bild {n}',
    slideOf: '{n} von {total}',
    pause: 'Pause',
    play: 'Abspielen',
    openInNewTab: 'In neuem Tab öffnen ↗',
    openInNewTabLabel: '{label}: in neuem Tab öffnen',
    zoomHint: 'Zum Erkunden klicken',
    zoomOpen: 'Zoombare Ansicht öffnen: {label}',
    zoomableImage: 'Zoombares Bild',
    image: 'Bild',
    zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern',
    zoomFit: 'Einpassen',
    close: 'Schließen',
    comparisonLabel: 'Vorher-nachher-Vergleich',
    previousThemes: 'Bisherige Themen',
    updatedThemes: 'Überarbeitete Themen',
  },

  languageHint: {
    text: 'Diese Seite gibt es auch auf Deutsch.',
    link: 'Zur deutschen Version',
    dismiss: 'Hinweis schließen',
  },
};
