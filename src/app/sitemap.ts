import { MetadataRoute } from 'next';
import { places } from '@/nearby';
import { siteConfig } from '@/config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.baseUrl;
  const locales = siteConfig.locales;
  const routes: { route: string; freq: 'weekly' | 'monthly'; priority: number }[] = [
    { route: '', freq: 'weekly', priority: 1 },
    { route: '/privacy-policy', freq: 'monthly', priority: 0.5 },
    { route: '/terms-of-service', freq: 'monthly', priority: 0.5 },
    { route: '/cookie-settings', freq: 'monthly', priority: 0.5 },
  ];

  routes.push({ route: '/nearby', freq: 'weekly', priority: 0.9 });
  for (const place of places) {
    routes.push({ route: '/nearby/' + place.slug, freq: 'monthly', priority: 0.8 });
  }

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const { route, freq, priority } of routes) {
      const languages = Object.fromEntries(
        locales.map((language) => [language, `${baseUrl}/${language}${route}`])
      );
      languages['x-default'] = `${baseUrl}/${siteConfig.defaultLocale}${route}`;
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        ...(route.startsWith('/nearby') ? {} : { lastModified: new Date(siteConfig.lastUpdated) }),
        changeFrequency: freq,
        priority,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
