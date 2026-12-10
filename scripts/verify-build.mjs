/**
 * 校验静态导出产物关键 SEO 点（在 npm run build 后运行）
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, '..', 'out');
const root = join(__dirname, '..');
const baseUrl = 'https://www.plazadelarevolucioncuba.com';
const locales = ['zh', 'en', 'es'];
const places = JSON.parse(readFileSync(join(root, 'src/nearby/places.json'), 'utf8'));

let failed = false;
function check(name, ok, extra = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} | ${name}${extra ? ' | ' + extra : ''}`);
  if (!ok) failed = true;
}

for (const loc of locales) {
  const file = join(out, `${loc}.html`);
  if (!existsSync(file)) {
    check(`${loc} homepage html exists`, false);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const ldBlocks = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || []).map(
    (b) => b.replace(/<script type="application\/ld\+json">/, '').replace(/<\/script>$/, '')
  );
  const parsed = ldBlocks.map((b) => JSON.parse(b));
  const types = parsed.map((o) => (o['@graph'] ? 'graph' : o['@type']));

  check(`${loc} jsonld block count === 3`, ldBlocks.length === 3, `got ${ldBlocks.length}`);
  const graph = parsed.find((o) => o['@graph']);
  const typesInGraph = graph ? graph['@graph'].map((n) => JSON.stringify(n['@type'])) : [];
  check(`${loc} graph has TouristAttraction`, typesInGraph.some((t) => t.includes('TouristAttraction')), typesInGraph.join(','));
  const attr = graph?.['@graph']?.find?.((n) => JSON.stringify(n['@type']).includes('TouristAttraction'));
  check(`${loc} TouristAttraction aggregateRating 4.5/7333`, attr?.aggregateRating?.ratingValue === 4.5 && attr?.aggregateRating?.ratingCount === 7333);
  check(`${loc} TouristAttraction geo`, attr?.geo?.latitude === 23.1227066 && attr?.geo?.longitude === -82.3888396);
  check(`${loc} TouristAttraction sameAs maps link`, (attr?.sameAs || []).includes('https://maps.app.goo.gl/W8thrgWWbavuLXwa7'));
  check(`${loc} has hasMap`, !!attr?.hasMap);
  check(`${loc} canonical`, html.includes(`<link rel="canonical" href="${baseUrl}/${loc}"/>`) || html.includes(`<link rel="canonical" href="${baseUrl}/${loc}">`));
  check(`${loc} hreflang x-default`, html.includes('hrefLang="x-default"') || html.includes('hreflang="x-default"'));
  check(`${loc} og:image absolute`, html.includes(`property="og:image" content="${baseUrl}/gallery/revolution-square-1.jpg"`));
  check(`${loc} GA4 consent-gated`, html.includes('G-HXM22WWPKP') && html.includes('cookiePrefs'));
  check(`${loc} manifest link`, html.includes('/manifest.webmanifest'));
  check(`${loc} FAQ questions visible`, (html.match(/<summary/g) || []).length === 6);
  check(`${loc} sw registered`, html.includes("'/sw.js'") || html.includes('/sw.js'));
  const faqSchema = parsed.find((o) => o['@type'] === 'FAQPage');
  check(`${loc} FAQPage schema 6 items`, faqSchema?.mainEntity?.length === 6, `got ${faqSchema?.mainEntity?.length}`);
}

for (const f of ['robots.txt', 'sw.js', 'manifest.webmanifest', 'sitemap.xml', 'icons/icon.svg']) {
  check(`asset ${f}`, existsSync(join(out, f)));
}

// sitemap 内容
const sm = readFileSync(join(out, 'sitemap.xml'), 'utf8');
const expectedUrls = locales.length * (5 + places.length);
check('sitemap URL count', (sm.match(/<loc>/g) || []).length === expectedUrls, `expected ${expectedUrls}`);
check('unique attraction slugs', new Set(places.map(({ slug }) => slug)).size === places.length);
check('unique attraction map queries', new Set(places.map(({ mapQuery }) => mapQuery)).size === places.length);
check('all attraction images exported', places.every(({ image, additionalPhotos }) =>
  [image, ...additionalPhotos.map((photo) => photo.image)].every((path) => existsSync(join(out, path)))));
check('each attraction has a management or jurisdiction entry', places.every((place) =>
  place.operator || place.heritage || place.jurisdiction));
const ratings = JSON.parse(readFileSync(join(root, 'src/nearby/ratings.json'), 'utf8'));
const miramarSlugs = new Set(['quinta-avenida-miramar', 'casa-museo-compay-segundo', 'casa-musica-miramar']);
const translatedFields = ['name', 'intro', 'tip', 'highlight', 'history', 'route', 'photo', 'experience', 'onSiteQuestion', 'onSiteAnswer'];
const han = /\p{Script=Han}/u;
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;');
check('all attraction translations contain matching fields in the intended script', places.every(({ text }) =>
  translatedFields.every((field) => typeof text.zh[field] === 'string' && han.test(text.zh[field]) &&
    typeof text.en[field] === 'string' && !han.test(text.en[field]) &&
    typeof text.es[field] === 'string' && !han.test(text.es[field]) && (field === 'name' || text.en[field] !== text.es[field]))));
check('rating records match unique attraction and place IDs', Object.entries(ratings).every(([slug, rating]) =>
  places.some((place) => place.slug === slug) && rating.score >= 1 && rating.score <= 5 &&
  Number.isInteger(rating.count) && rating.count > 0) &&
  new Set(Object.values(ratings).map((rating) => rating.placeId)).size === Object.keys(ratings).length);
for (const locale of locales) {
  const home = readFileSync(join(out, `${locale}.html`), 'utf8');
  const index = readFileSync(join(out, locale, 'nearby.html'), 'utf8');
  check(`${locale} homepage links to nearby directory`, home.includes(`href="/${locale}/nearby"`));
  const invalid = places.filter(({ slug, image, text }) => {
    const path = `/${locale}/nearby/${slug}`;
    const file = join(out, path + '.html');
    if (!existsSync(file)) return true;
    const detail = readFileSync(file, 'utf8');
    const rating = ratings[slug];
    return !detail.includes(`<html lang="${locale === 'zh' ? 'zh-CN' : locale}"`) ||
      !translatedFields.every((field) => detail.includes(escapeHtml(text[locale][field]))) ||
      (rating && !detail.includes(`query_place_id=${rating.placeId}`)) || !index.includes(`href="${path}"`) ||
      !sm.includes(`<loc>${baseUrl}${path}</loc>`) ||
      !detail.includes(`rel="canonical" href="${baseUrl}${path}"`) ||
      !detail.includes(`src="${image}"`) ||
      !detail.includes('https://www.google.com/maps/dir/') ||
      !detail.includes('https://www.google.com/maps/search/') ||
      (detail.match(/<summary\b/g) || []).length !== (miramarSlugs.has(slug) ? 11 : 8) ||
      !locales.every((language) => detail.includes(`${baseUrl}/${language}/nearby/${slug}`));
  });
  check(`${locale} attraction routes, links, images, FAQ and metadata`, invalid.length === 0, invalid.map(({ slug }) => slug).join(', '));
}
check('sitemap x-default', sm.includes('hreflang="x-default"'));

if (failed) {
  console.log('\nVERIFY FAILED');
  process.exit(1);
}
console.log('\nALL CHECKS PASSED');
