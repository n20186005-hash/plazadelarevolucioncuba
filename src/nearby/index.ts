import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import type { Locale } from '@/i18n/routing';
import facts from './places.json';
import { copy } from './copy';

export const places = facts;
export type Place = (typeof places)[number];

function mapAddress(place: Place) {
  return [place.mapQuery, place.address, 'La Habana, Cuba'].join(', ');
}

export function mapLink(place: Place, placeId?: string) {
  const query = new URLSearchParams({ api: '1', query: mapAddress(place) });
  if (placeId) query.set('query_place_id', placeId);
  return 'https://www.google.com/maps/search/?' + query.toString();
}

export function directionsLink(place: Place, from?: Place, walk = Boolean(from)) {
  const query = new URLSearchParams({
    api: '1',
    origin: from ? mapAddress(from) : 'Plaza de la Revolución, La Habana, Cuba',
    destination: mapAddress(place),
  });
  if (walk) query.set('travelmode', 'walking');
  return 'https://www.google.com/maps/dir/?' + query.toString();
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
