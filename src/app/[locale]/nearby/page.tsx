import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Locale } from '@/i18n/routing';
import { nearbyMetadata, places } from '@/nearby';
import { copy } from '@/nearby/copy';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return nearbyMetadata((await params).locale);
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  const labels = copy[locale];
  return (
    <>
      <Header solid />
      <main className="section-padding !pt-28">
        <div className="max-w-6xl mx-auto">
          <a href={`/${locale}`} className="text-[var(--accent)] underline">{labels.home}</a>
          <h1 className="mt-4 text-4xl sm:text-5xl font-semibold">{labels.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-[var(--text-secondary)]">{labels.description}</p>
          {Object.entries(labels.areas).map(([id, area]) => (
            <section key={id} className="mt-12">
              <h2 className="text-3xl font-semibold mb-5">{area.name}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {places.filter((place) => place.area === id).map((place) => (
                  <article key={place.slug} className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)]">
                    <a href={`/${locale}/nearby/${place.slug}`} className="block hover:text-[var(--accent)]">
                      <img src={place.image} alt={place.text[locale].name} width={660} height={440} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                      <div className="p-5">
                        <h3 className="text-xl font-semibold">{place.text[locale].name}</h3>
                        <p className="mt-2 text-sm text-[var(--text-secondary)]">{place.text[locale].intro}</p>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
