import type { Metadata, Viewport } from 'next';
import { DICT, PATH, SITE, type Lang } from './i18n';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#faf9f7',
};

/** Page metadata for one language. Each version names the other, so Google serves the right one. */
export function buildMetadata(lang: Lang): Metadata {
  const m = DICT[lang].meta;
  return {
    metadataBase: new URL(SITE),
    title: m.title,
    description: m.description,
    authors: [{ name: 'EM Architecture' }],
    creator: 'EM Architecture',
    publisher: 'EM Architecture',
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    alternates: {
      canonical: PATH[lang],
      languages: { en: PATH.en, nl: PATH.nl, 'x-default': PATH.en },
    },
    openGraph: {
      type: 'website',
      locale: m.ogLocale,
      alternateLocale: lang === 'en' ? 'nl_BE' : 'en_GB',
      url: PATH[lang],
      siteName: 'EM Architecture',
      title: m.title,
      description: m.description,
      images: [{ url: '/og-image-2.jpg', width: 1200, height: 630, alt: m.title }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/og-image-2.jpg'] },
    other: {
      'geo.region': 'BE-VAN',
      'geo.placename': 'Brasschaat',
      'geo.position': '51.2913;4.4913',
      ICBM: '51.2913, 4.4913',
    },
  };
}
