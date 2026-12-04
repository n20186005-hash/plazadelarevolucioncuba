import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import type { Locale } from '@/i18n/routing';
import facts from './places.json';
import { copy } from './copy';

export const places = facts;
export type Place = (typeof places)[number];

export function mapLink(place: Place) {
  return 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(place.mapQuery + ', La Habana, Cuba');
}

export function directionsLink(place: Place) {
  return 'https://www.google.com/maps/dir/?api=1&origin=' +
    encodeURIComponent('Plaza de la Revolución, La Habana, Cuba') +
    '&destination=' + encodeURIComponent(place.mapQuery + ', La Habana, Cuba');
}

export function nearbyMetadata(locale: Locale, place?: Place): Metadata {
  const labels = copy[locale];
  const path = place ? '/nearby/' + place.slug : '/nearby';
  const url = siteConfig.baseUrl + '/' + locale + path;
  const title = place ? place.text[locale].name + ' | ' + labels.guide : labels.title;
  const description = place?.text[locale].intro ?? labels.description;
  const image = place?.image ?? siteConfig.heroImage;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries([...siteConfig.locales, 'x-default'].map((lang) => [
        lang,
        siteConfig.baseUrl + '/' + (lang === 'x-default' ? siteConfig.defaultLocale : lang) + path,
      ])),
    },
    openGraph: { title, description, url, images: [{ url: image, alt: place?.text[locale].name ?? labels.title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
