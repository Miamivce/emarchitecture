export type Lang = 'en' | 'nl';

export const SITE = 'https://www.em-architecture.com';
export const PATH: Record<Lang, string> = { en: '/', nl: '/nl' };

const en = {
  skip: 'Skip to main content',
  nav: { home: 'Home', about: 'About', portfolio: 'Portfolio', contact: 'Contact', label: 'Main navigation', language: 'Language' },
  hero: { role: 'Architect', place: 'Brasschaat · Antwerp' },
  about: {
    title: 'About',
    alt: 'Portrait of the architect behind EM Architecture',
    paras: [
      "At EM Architecture, we believe high-end architecture begins with an understanding of place and people. So every project starts with you: how you live, what you love, and the place you're building in.",
      'Based in Brasschaat and Antwerp, our studio is driven by a deep love for natural materials, light, proportion and the way spaces shape everyday life.',
      'Each project is shaped by its surroundings and the people who will inhabit it, allowing it to develop a character of its own. Simple yet full of character, clear yet warm: a home that feels like yours from day one.',
    ],
    servicesTitle: 'Services',
    services: ['Residential Architecture', 'Commercial Design', 'Renovation & Restoration', 'Interior Architecture', 'Design Consultation'],
    areasTitle: 'Areas served',
    areas: 'Brasschaat, Antwerp and the surrounding towns',
  },
  portfolio: {
    type: 'Residential',
    quote: 'Measure twice, publish once.',
    line: 'We share a project once every detail is right. More coming soon.',
  },
  contact: {
    title: 'Contact',
    name: 'Name',
    namePh: 'Your name',
    email: 'Email',
    emailPh: 'your@email.com',
    message: 'Message',
    messagePh: 'Tell us about your project...',
    send: 'Send Message',
    sending: 'Sending...',
    sent: 'Message sent successfully!',
    failed: 'Failed to send message',
    location: 'Location',
    country: 'Belgium',
  },
  meta: {
    title: 'EM Architecture | Architect in Brasschaat & Antwerp',
    description:
      'EM Architecture is an architect in Brasschaat and Antwerp for high-end homes, renovations, interiors and commercial spaces. Timeless design, built around light and material.',
    ogLocale: 'en_GB',
  },
};

const nl: typeof en = {
  skip: 'Ga naar de inhoud',
  nav: { home: 'Home', about: 'Over', portfolio: 'Portfolio', contact: 'Contact', label: 'Hoofdmenu', language: 'Taal' },
  hero: { role: 'Architect', place: 'Brasschaat · Antwerpen' },
  about: {
    title: 'Over',
    alt: 'Portret van de architect achter EM Architecture',
    paras: [
      'Bij EM Architecture geloven we dat hoogwaardige architectuur begint bij inzicht in de plek en de mensen. Daarom begint elk project bij u: hoe u leeft, waar u van houdt en de plek waar u bouwt.',
      'Vanuit Brasschaat en Antwerpen werkt ons bureau met een grote liefde voor natuurlijke materialen, licht, verhoudingen en de manier waarop ruimtes het dagelijkse leven vormgeven.',
      'Elk project wordt gevormd door zijn omgeving en de mensen die er zullen wonen, zodat het een eigen karakter krijgt. Eenvoudig en toch vol karakter, helder en toch warm: een woning die vanaf de eerste dag als de uwe voelt.',
    ],
    servicesTitle: 'Diensten',
    services: ['Nieuwbouw en woningbouw', 'Commerciële projecten', 'Verbouwing en renovatie', 'Interieurarchitectuur', 'Ontwerpadvies'],
    areasTitle: 'Regio',
    areas: 'Brasschaat, Antwerpen en de omliggende gemeenten',
  },
  portfolio: {
    type: 'Woning',
    quote: 'Measure twice, publish once.', // kept in English on purpose
    line: 'We tonen een project pas als elk detail klopt. Binnenkort meer.',
  },
  contact: {
    title: 'Contact',
    name: 'Naam',
    namePh: 'Uw naam',
    email: 'E-mail',
    emailPh: 'uw@email.com',
    message: 'Bericht',
    messagePh: 'Vertel ons over uw project...',
    send: 'Verstuur bericht',
    sending: 'Bezig met verzenden...',
    sent: 'Uw bericht is verzonden.',
    failed: 'Het bericht kon niet verzonden worden',
    location: 'Locatie',
    country: 'België',
  },
  meta: {
    title: 'EM Architecture | Architect in Brasschaat en Antwerpen',
    description:
      'EM Architecture is een architect in Brasschaat en Antwerpen voor nieuwbouw, verbouwing, renovatie en interieur. Tijdloos ontwerp, gebouwd rond licht en materiaal.',
    ogLocale: 'nl_BE',
  },
};

export const DICT: Record<Lang, typeof en> = { en, nl };
export type Dict = typeof en;
