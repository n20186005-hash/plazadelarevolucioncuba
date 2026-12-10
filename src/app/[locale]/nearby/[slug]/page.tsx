import { miramarGuides } from '@/nearby/miramar';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/config';
import type { Locale } from '@/i18n/routing';
import { directionsLink, mapLink, nearbyMetadata, places } from '@/nearby';
import { copy } from '@/nearby/copy';
import { managementSources, visiting } from '@/nearby/visiting';
import { kinds, visitLabels } from '@/nearby/visit-labels';
import ratings from '@/nearby/ratings.json';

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
  const localVisit = visitLabels[locale];
  const accessType = place.access as keyof typeof labels.accessTypes;
  const [access, standardPrice] = labels.accessTypes[accessType];
  const details = visiting[slug];
  const hours = details?.hours?.[locale] ?? localVisit.hours[accessType];
  const price = details?.price?.[locale] ?? standardPrice;
  const rating = ratings[slug as keyof typeof ratings] as
    (typeof ratings)[keyof typeof ratings] & { checked?: string } | undefined;
  const map = mapLink(place, rating?.placeId);
  const ratingLabel = rating && `★ ${rating.score.toFixed(1)} (${new Intl.NumberFormat(locale).format(rating.count)})`;
  const kind = kinds[place.kind as keyof typeof kinds][locale];
  const duration = localVisit.minutes(place.duration[0], place.duration[1]);
  const nearby = `/${locale}/nearby`;
  const url = siteConfig.baseUrl + nearby + '/' + slug;
  const related = place.related.flatMap((relatedSlug) => {
    const entry = places.find((candidate) => candidate.slug === relatedSlug);
    return entry ? [entry] : [];
  });
  const next = related[0];
  const walkToNext = next && !['fusterlandia', 'acuario-nacional', 'hotel-riviera'].includes(slug);
  const arrival = labels.streetAccess(place.address);
  const reference = managementSources[slug];
  const miramar = miramarGuides[slug as keyof typeof miramarGuides]?.[locale];
  const practicalAnswers = [miramar?.transport ?? arrival, text.tip, text.photo, price, related.map((entry) => entry.text[locale].name).join(' · ')];
  const faqs = [
    ...labels.questions.map((question, index) => ({
      question,
      answer: practicalAnswers[index],
    })),
    { question: labels.accessQuestion, answer: text.route },
    { question: localVisit.durationQuestion, answer: duration + ' · ' + text.experience },
    { question: text.onSiteQuestion, answer: text.onSiteAnswer },
    ...(miramar?.faq ?? []),
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction', '@id': siteConfig.baseUrl + '/es/nearby/' + slug + '#place',
        url, name: text.name, alternateName: place.mapQuery, description: text.intro,
        image: [place.image, ...place.additionalPhotos.map((photo) => photo.image)]
          .map((image) => siteConfig.baseUrl + image),
        hasMap: map,
        ...(place.geo && { geo: {
          '@type': 'GeoCoordinates', latitude: place.geo[0], longitude: place.geo[1],
        } }),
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

  const aboutSection = (
    <Section title={labels.aboutPlace(text.name)}>
      <div className="space-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 sm:p-6">
        {place.operator && <p className="font-medium">
          {labels.managedBy(place.operator)}
          {reference && <> <a href={reference} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{localVisit.source}</a></>}
        </p>}
        {place.heritage && <p>
          {labels.heritageCare}{' '}
          <a href="https://whc.unesco.org/en/list/204/bestpractice/" target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">UNESCO</a>
        </p>}
        {place.jurisdiction && <p>{labels.jurisdiction(place.jurisdiction)}</p>}
        <p>{miramar?.about ?? text.intro}</p>
      </div>
    </Section>
  );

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
              <a href="#reviews" className="underline">{ratingLabel || localVisit.google}</a>
              <a href="#hours" className="underline">{labels.hours}</a>
              <span>{details?.hours?.[locale] ?? duration}</span>
            </div>
          </div>
        </header>
        <div className="section-padding">
          <div className="mx-auto max-w-5xl space-y-9">
            {!miramar && aboutSection}
            <Section title={localVisit.introduction}><p>{text.experience}</p></Section>
            <Section title={labels.visit}><p>{text.tip}</p></Section>
            <Section title={labels.about}><p>{text.highlight}</p></Section>
            {miramar && aboutSection}
            <Section title={labels.info}>
              <dl className="grid gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 sm:grid-cols-2">
                <div><dt className="font-semibold">{localVisit.officialName}</dt><dd>{place.mapQuery}</dd></div>
                <div><dt className="font-semibold">{localVisit.kind}</dt><dd>{kind}</dd></div>
                <div><dt className="font-semibold">{localVisit.district}</dt><dd>{area.name}</dd></div>
                <div><dt className="font-semibold">{localVisit.duration}</dt><dd>{duration}</dd></div>
                <div><dt className="font-semibold">{labels.address}</dt><dd>{place.address}, La Habana, Cuba</dd></div>
                <div><dt className="font-semibold">{labels.access}</dt><dd>{access}</dd></div>
                {miramar && <>
                  <div><dt className="font-semibold">{localVisit.entrance}</dt><dd>{miramar.entry}</dd></div>
                  <div><dt className="font-semibold">{labels.hours}</dt><dd>{hours}</dd></div>
                  <div><dt className="font-semibold">{labels.price}</dt><dd>{price}</dd></div>
                  {details?.phone && <div><dt className="font-semibold">{labels.contact}</dt><dd>
                    <a href={`tel:${details.phone}`} className="underline text-[var(--accent)]">{details.phone}</a>
                  </dd></div>}
                  <div><dt className="font-semibold">{labels.reviews}</dt><dd>
                    <a href="#reviews" className="underline text-[var(--accent)]">{ratingLabel ?? labels.reviewLink}</a>
                  </dd></div>
                </>}
                <div><dt className="font-semibold">{labels.location}</dt><dd>
                  <a href={map} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{place.mapQuery}</a>
                  {place.geo && <span className="block tabular-nums">{place.geo.join(', ')}</span>}
                </dd></div>
              </dl>
            </Section>
            <div id="hours" className="scroll-mt-24"><Section title={labels.hours}>
              <p>{hours}</p>
              {details?.phone && <a className="block underline text-[var(--accent)]" href={`tel:${details.phone}`}>{details.phone}</a>}
              {details?.website && <a className="block underline text-[var(--accent)]" href={details.website}>{labels.contact}</a>}
            </Section></div>
            <Section title={labels.price}><p>{price}</p></Section>
            <Section title={labels.transport}>
              <p>{arrival}</p>
              <p>{miramar?.transport ?? area.travel}</p>
              <a href={directionsLink(place)} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{labels.directions}</a>
            </Section>
            <Section title={localVisit.discover}>
              <p>{text.history}</p>
              {miramar && <p>{miramar.discover}</p>}
            </Section>
            <Section title={labels.route}>
              <ol className="list-decimal space-y-2 pl-6">
                <li><a href={map} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{place.address}</a></li>
                <li>{text.route}</li>
                {next && <li>
                  <a className="underline text-[var(--accent)]" href={nearby + '/' + next.slug}>{localVisit.continue} · {next.text[locale].name}</a>
                  {' · '}
                  <a className="underline text-[var(--accent)]" href={directionsLink(next, place, walkToNext)} target="_blank" rel="noreferrer">{walkToNext ? labels.walk : localVisit.nextDirections}</a>
                </li>}
              </ol>
            </Section>
            <Section title={localVisit.notes}><p>{text.onSiteAnswer}</p></Section>
            <Section title={labels.photo}>
              <p>{text.photo}</p>
              {place.archivePhoto && <p className="text-sm text-[var(--text-secondary)]">{labels.archive}</p>}
              <a href={place.credit} target="_blank" rel="noreferrer" className="text-sm underline text-[var(--accent)]">{labels.credit}</a>
            </Section>
            {place.additionalPhotos.length > 0 && <Section title={labels.photoGallery}>
              {place.additionalPhotos.map((photo) => (
                <figure key={photo.image}>
                  <img src={photo.image} alt={text.name} loading="lazy" className="w-full max-w-3xl rounded-xl" />
                  <figcaption className="mt-2">
                    <a href={photo.credit} target="_blank" rel="noreferrer" className="text-sm underline text-[var(--accent)]">{labels.credit}</a>
                  </figcaption>
                </figure>
              ))}
            </Section>}
            <Section title={labels.stay}><p>{miramar?.stay ?? area.stay}</p></Section>
            <div id="reviews" className="scroll-mt-24">
              <Section title={labels.reviews}>
                {rating && <p>
                  <strong className="me-2">{ratingLabel}</strong>
                  <a href={rating.source} target="_blank" rel="noreferrer" className="text-sm underline text-[var(--accent)]">{localVisit.ratingSnapshot(rating.checked ?? '2026-12-04')}</a>
                </p>}
                <a href={map} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{labels.reviewLink}</a>
              </Section>
            </div>
            <Section title={labels.faq}>
              {faqs.map(({ question, answer }) => (
                <details key={question} className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] p-4">
                  <summary className="cursor-pointer font-semibold">{question}</summary>
                  <p className="mt-2">{answer}</p>
                </details>
              ))}
            </Section>
            <Section title={localVisit.mapSection}>
              <p>{place.address}, La Habana, Cuba</p>
              <ul className="flex flex-wrap gap-4">
                <li><a href={map} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{labels.map}</a></li>
                <li><a href={directionsLink(place)} target="_blank" rel="noreferrer" className="underline text-[var(--accent)]">{labels.directions}</a></li>
              </ul>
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
