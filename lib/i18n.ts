export type Lang = 'en' | 'nl';

export const SITE = 'https://em-architecture.com';
export const PATH: Record<Lang, string> = { en: '/', nl: '/nl' };

const en = {
  skip: 'Skip to main content',
  nav: { home: 'Home', about: 'About', portfolio: 'Portfolio', contact: 'Contact', label: 'Main navigation', language: 'Language' },
  hero: { role: 'Architect', place: 'Brasschaat · Antwerp' },
  about: {
    title: 'About',
    alt: 'Portrait of the architect behind EM Architecture',
    p1: 'EM Architecture is a high-end architectural design studio based in Brasschaat and Antwerp, dedicated to creating exceptional spaces that balance timeless sophistication with contemporary vision.',
    p2: 'With a meticulous attention to detail and a deep understanding of materiality, light, and form, we craft architectural solutions that are both beautiful and enduring.',
    servicesTitle: 'Services',
    services: ['Residential Architecture', 'Commercial Design', 'Renovation & Restoration', 'Interior Architecture', 'Design Consultation'],
    areasTitle: 'Areas served',
    areas: 'Brasschaat, Antwerp, Antwerpen, and surrounding regions in Belgium',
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
    p1: 'EM Architecture is een architectenbureau in Brasschaat en Antwerpen voor hoogwaardige woningen, verbouwingen en interieurs. We ontwerpen tijdloze ruimtes met een hedendaagse blik.',
    p2: 'Met veel aandacht voor detail en een scherp gevoel voor materiaal, licht en vorm maken we architectuur die mooi is en mooi blijft.',
    servicesTitle: 'Diensten',
    services: ['Nieuwbouw en woningbouw', 'Commerciële projecten', 'Verbouwing en renovatie', 'Interieurarchitectuur', 'Ontwerpadvies'],
    areasTitle: 'Regio',
    areas: 'Brasschaat, Antwerpen en de omliggende gemeenten',
  },
  portfolio: {
    type: 'Woning',
    quote: 'Twee keer meten, één keer publiceren.',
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
