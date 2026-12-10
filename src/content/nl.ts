import type { Dictionary } from './types'

export const nl: Dictionary = {
  a11y: {
    skipToContent: 'Naar inhoud springen',
  },
  theme: {
    switchToLight: 'Overschakelen naar licht thema',
    switchToDark: 'Overschakelen naar donker thema',
  },
  language: {
    label: 'Taal wijzigen',
  },
  nav: {
    label: 'Paginanavigatie',
    about: 'Over mij',
    experience: 'Ervaring',
    projects: 'Projecten',
    contact: 'Contact',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
  },
  hero: {
    eyebrow: 'Full-Stack Developer · React · TypeScript',
    headline: 'Ik bouw schone, snelle webproducten.',
    status: 'Open voor nieuwe kansen',
    subline:
      'Ontwikkeling met React, TypeScript en Node.js — met aandacht voor performance, toegankelijkheid en detail.',
    viewWork: 'Bekijk mijn werk',
    viewCv: 'Bekijk cv',
    cvLabel: 'CV',
    cvPreview: 'Voorbeeld',
    cvDownload: 'Downloaden',
  },
  techMarquee: {
    caption: 'Tools en technologieën waarmee ik werk',
  },
  profile: {
    heading: 'Profieloverzicht',
    about:
      'Junior Full-Stack Developer met een hbo-diploma in Webapplicatieontwikkeling, momenteel bezig met productiefuncties bij VyA Projects. Comfortabel in de hele stack — van React-interfaces tot PHP, SQL en Strapi — met een gewoonte van schone code, code reviews en gestructureerde, op Jira gebaseerde oplevering.',
    roleLabel: 'Functie',
    roleValue: 'Junior Full-Stack Developer — VyA Projects',
    educationLabel: 'Opleiding',
    educationValue: 'Hbo-diploma — Webapplicatieontwikkeling (DAW), DigitechFP',
    certificationValue: 'AI Fundamentals — Google (Coursera)',
    languagesLabel: 'Talen',
    languagesValue: 'Spaans (moedertaal) · Engels (B2, Cambridge-gecertificeerd)',
    connectLabel: 'Contact',
    contactModal: {
      heading: 'Stuur een bericht',
      explain:
        'Dit opent je e-mailprogramma met het bericht al ingevuld — er wordt niets verzonden vanaf deze pagina.',
      nameLabel: 'Naam',
      namePlaceholder: 'Jouw naam',
      emailLabel: 'Jouw e-mail',
      emailPlaceholder: 'jij@voorbeeld.com',
      messageLabel: 'Bericht',
      messagePlaceholder: 'Wat zou je willen zeggen?',
      send: 'E-mailprogramma openen',
      close: 'Sluiten',
      whatsappCta: 'Of stuur me een bericht op WhatsApp',
      subjectTemplate: 'Portfoliocontact van {name}',
    },
  },
  experience: {
    heading: 'Ervaring',
    subheading: 'Waar ik deze stack heb ingezet.',
    items: [
      {
        id: 'vya',
        role: 'Junior Full-Stack Developer',
        company: 'VyA Projects',
        location: 'Op afstand, Spanje',
        dateRange: 'dec 2025 – jun 2026',
        description:
          'Ontwikkeling en onderhoud van functies voor meerdere webapplicaties in productie — interfaces, donkere modus, herbruikbare componenten, formulieren — via Jira- en Git-gebaseerde reviewworkflows.',
      },
      {
        id: 'universalTelecom',
        role: 'Stagiair Webontwikkeling',
        company: 'Universal Telecom',
        location: 'Málaga, Spanje',
        dateRange: 'mrt 2025 – jun 2025',
        description:
          'Herontwerp van de interface en het agendaonderdeel van een bedrijfswebsite, met toevoeging van AJAX/Fetch-functionaliteit en geautomatiseerde PHP-rapportage.',
      },
    ],
  },
  projects: {
    heading: 'Uitgelichte projecten',
    subheading: 'Een selectie van full-stack projecten, interfaces en webervaringen.',
    viewCode: 'Bekijk code',
    viewDemo: 'Bekijk demo',
    demoNote:
      'De demo\'s draaien op gratis hosting: de eerste keer laden kan tot een minuut duren en de voorbeeldgegevens worden om de paar uur gereset.',
    items: [
      {
        id: 'comanda',
        title: 'Comanda',
        status: 'In ontwikkeling',
        description:
          'Full-stackapp voor zelf bestellen in restaurants. Gasten scannen de QR-code van hun tafel, stellen hun bestelling samen en volgen de status in realtime.',
      },
      {
        id: 'eventflow',
        title: 'EventFlow',
        description:
          'Full-stack applicatie voor het beheren van evenementen, taken en herinneringen, met authenticatie, een interactieve kalender en meerdere planningsweergaven.',
      },
      {
        id: 'dulceEncanto',
        title: 'Dulce Encanto',
        description:
          'Full-stack website voor een banketbakkerij, met productcatalogus en beheertools, gebouwd met PHP, MySQL, Bootstrap en JavaScript.',
      },
      {
        id: 'happyPaws',
        title: 'Happy Paws',
        description:
          'Frontend landingspagina voor huisdierendiensten, gebaseerd op een template en aangepast met HTML, CSS en JavaScript. Bevat een slider, galerij, diensten, aanbiedingen en adoptie-inhoud.',
      },
      {
        id: 'malagaSupercars',
        title: 'Malaga Supercars',
        description:
          'Academische full-stack voertuigcatalogus met zoekfilters en MySQL-persistentie, gebouwd met HTML, CSS en PHP.',
      },
    ],
  },
  strengths: {
    heading: 'Wat ik meebreng',
    subheading: 'Een paar dingen die niet in een technologielijst staan.',
    reviewedLabel: 'Gecontroleerd',
    items: [
      {
        title: 'Snelle leerling',
        description:
          'Van een bootcamp naar het opleveren van productiefuncties binnen enkele maanden — comfortabel om snel nieuwe stacks, tools en codebases eigen te maken.',
      },
      {
        title: 'Echte productie-ervaring',
        description:
          'Interfaces, donkere modus, herbruikbare componenten en formulieren opgeleverd bij twee bedrijven — via echte Jira-tickets en op Git gebaseerde code reviews, geen losse persoonlijke projecten.',
      },
      {
        title: 'AI-ondersteunde ontwikkeling met beoordelingsvermogen',
        description:
          'Comfortabel met tools als Cursor, ChatGPT, Claude en Gemini om sneller te werken — maar altijd met het beoordelingsvermogen om te bepalen wat te behouden, ter discussie te stellen of te herschrijven.',
      },
    ],
  },
  contact: {
    heading: 'Laten we samenwerken',
    subheading: 'Open voor fulltime functies en freelanceprojecten.',
    whatsapp: 'WhatsApp',
    copyEmail: 'E-mail kopiëren',
    copyPhone: 'Telefoonnummer kopiëren',
    copied: 'Gekopieerd!',
  },
  footer: {
    github: 'GitHub-profiel',
    linkedin: 'LinkedIn-profiel',
    whatsapp: 'WhatsApp',
  },
}
