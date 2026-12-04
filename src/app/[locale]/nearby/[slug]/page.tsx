import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/config';
import type { Locale } from '@/i18n/routing';
import { directionsLink, mapLink, nearbyMetadata, places } from '@/nearby';
import { copy } from '@/nearby/copy';
import { visiting } from '@/nearby/visiting';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return nearbyMetadata(locale, place);
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="space-y-3">
    <h2 className="text-2xl sm:text-3xl font-semibold">{title}</h2>
    {children}
  </section>;
}

export default async function AttractionPage({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();

  const labels = copy[locale];
  const area = labels.areas[place.area as keyof typeof labels.areas];
  const text = place.text[locale];
  const [access, price] = labels.accessTypes[place.access as keyof typeof labels.accessTypes];
  const details = visiting[slug];
  const hours = details?.hours?.[locale] ?? access;
  const map = mapLink(place);
  const nearby = `/${locale}/nearby`;
  const url = siteConfig.baseUrl + nearby + '/' + slug;
  const areaPlaces = places.filter((entry) => entry.area === place.area);
  const currentIndex = areaPlaces.indexOf(place);
  const related = [...areaPlaces.slice(currentIndex + 1), ...areaPlaces.slice(0, currentIndex)].slice(0, 3);
  const answers = [area.travel, text.tip, text.photo, price, related.map((entry) => entry.text[locale].name).join(' · ')];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction', '@id': siteConfig.baseUrl + '/es/nearby/' + slug + '#place',
        url, name: text.name, alternateName: place.mapQuery, description: text.intro,
        image: siteConfig.baseUrl + place.image, hasMap: map,
        address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'La Habana', addressCountry: 'CU' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          [labels.home, siteConfig.baseUrl + '/' + locale],
          [labels.nearby, siteConfig.baseUrl + nearby],
          [text.name, url],
        ].map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
      },
    ],
  };

  return (
    <>
      <Header solid />
      <main>
        <header className="relative isolate flex min-h-[26rem] items-end bg-[#142d1c] text-white">
          <img src={place.image} alt={text.name} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/65 to-black/20" />
          <div className="mx-auto w-full max-w-5xl px-6 pb-9 pt-28">
            <a href={nearby} className="underline">{labels.nearby}</a>
            <h1 className="mt-3 text-4xl sm:text-6xl font-semibold">{text.name}</h1>
            <p className="mt-3 max-w-3xl text-lg">{text.intro}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href={map} className="underline" target="_blank" rel="noreferrer">{labels.map}</a>
              <a href="#reviews" className="underline">{labels.reviews}</a>
              <a href="#hours" className="underline">{labels.hours}</a>
            </div>
          </div>
        </header>
        <div className="section-padding">
          <div className="mx-auto max-w-5xl space-y-9">
            <Section title={labels.visit}><p>{text.tip}</p></Section>
            <Section title={labels.about}><p>{text.highlight}</p></Section>
            <Section title={labels.info}>
              <dl className="grid gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 sm:grid-cols-2">
                <div><dt className="font-semibold">{labels.address}</dt><dd>{place.address}, La Habana, Cuba</dd></div>
                <div><dt className="font-semibold">{labels.access}</dt><dd>{access}</dd></div>
                {place.operator && <div><dt className="font-semibold">{labels.operator}</dt><dd>{place.operator}</dd></div>}
              </dl>
            </Section>
            <div id="hours" className="scroll-mt-24"><Section title={labels.hours}>
              <p>{hours}</p>
              {details?.phone && <a className="block underline text-[var(--accent)]" href={`tel:${details.phone}`}>{details.phone}</a>}
              {details?.website && <a className="block underline text-[var(--accent)]" href={details.website}>{labels.contact}</a>}
            </Section></div>
            <Section title={labels.price}><p>{price}</p></Section>
            <Section title={labels.transport}>
              <p>{area.travel}</p>
              <a href={directionsLink(place)} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{labels.directions}</a>
            </Section>
            <Section title={labels.route}>
              <ol className="list-decimal space-y-2 pl-6">
                <li><a href={map} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{place.address}</a></li>
                <li>{text.route}</li>
                {related[0] && <li><a className="underline text-[var(--accent)]" href={nearby + '/' + related[0].slug}>{related[0].text[locale].name}</a></li>}
              </ol>
            </Section>
            <Section title={labels.photo}>
              <p>{text.photo}</p>
              {place.archivePhoto && <p className="text-sm text-[var(--text-secondary)]">{labels.archive}</p>}
              <a href={place.credit} target="_blank" rel="noreferrer" className="text-sm underline text-[var(--accent)]">{labels.credit}</a>
            </Section>
            <Section title={labels.stay}><p>{area.stay}</p></Section>
            <div id="reviews" className="scroll-mt-24">
              <Section title={labels.reviews}>
                <a href={map} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{labels.reviewLink}</a>
              </Section>
            </div>
            <Section title={labels.faq}>
              {labels.questions.map((question, index) => (
                <details key={question} className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] p-4">
                  <summary className="cursor-pointer font-semibold">{question}</summary>
                  <p className="mt-2">{answers[index]}</p>
                </details>
              ))}
            </Section>
            <Section title={labels.more}>
              <ul className="flex flex-wrap gap-4">
                {related.map((entry) => <li key={entry.slug}>
                  <a href={nearby + '/' + entry.slug} className="underline text-[var(--accent)]">{entry.text[locale].name}</a>
                </li>)}
              </ul>
              <p><a href={nearby} className="underline text-[var(--accent)]">{labels.nearby}</a></p>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  );
}
