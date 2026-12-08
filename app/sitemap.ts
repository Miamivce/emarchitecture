import { MetadataRoute } from 'next';
import { PATH, SITE } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: SITE + PATH.en, nl: SITE + PATH.nl };
  return (['en', 'nl'] as const).map((lang) => ({
    url: SITE + PATH[lang],
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: lang === 'en' ? 1 : 0.9,
    alternates: { languages },
  }));
}
