import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrEntryPath = path.resolve(rootDir, '.prerender-tmp/entry-server.js');
const indexHtmlPath = path.resolve(distDir, 'index.html');

// Set SITE_URL=https://yourdomain.com in production build env vars when launching on your custom domain.
// Set NOINDEX=true on staging once production is live so staging never competes in Google Search.
const siteUrl = (process.env.SITE_URL || 'https://stagingdentalclinic.fyxedlab.com').replace(/\/+$/, '');
const noIndex = process.env.NOINDEX === 'true';
const buildDate = new Date().toISOString().slice(0, 10);

const { render, getSeoData } = await import(pathToFileURL(ssrEntryPath).href);
const template = fs.readFileSync(indexHtmlPath, 'utf-8');

if (!template.includes('<!--app-html-->') || !template.includes('<!--seo-head-start-->')) {
  throw new Error('Missing <!--app-html--> or <!--seo-head-start--> placeholders in dist/index.html');
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags(lang, data) {
  const { clinic, seo, faq, services } = data;
  const enUrl = `${siteUrl}/`;
  const bmUrl = `${siteUrl}/bm/`;
  const canonicalUrl = lang === 'bm' ? bmUrl : enUrl;
  const ogImage = `${siteUrl}/images/real/GBP_dental_treatment_chair_room.jpg`;

  const dentistSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${siteUrl}/#dentist`,
    name: lang === 'bm' ? `${clinic.localName} — ${clinic.name}` : clinic.name,
    alternateName: lang === 'bm' ? clinic.name : clinic.localName,
    url: canonicalUrl,
    logo: `${siteUrl}/logo-horizontal.png`,
    image: [
      `${siteUrl}/images/real/GBP_dental_treatment_chair_room.jpg`,
      `${siteUrl}/images/real/GBP_waiting_lounge_logo_wall.jpg`,
    ],
    description: seo.description,
    telephone: '+60-11-3752-1600',
    priceRange: '$$',
    medicalSpecialty: 'Dentistry',
    paymentAccepted: 'Cash, Debit Card, NFC Contactless',
    currenciesAccepted: 'MYR',
    hasMap: clinic.maps,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No 29-J (PT374), Tingkat 1, KB Waterfront, Kg. Sireh, Lorong Bawah Lembah',
      addressLocality: 'Kota Bharu',
      addressRegion: 'Kelantan',
      postalCode: '15050',
      addressCountry: 'MY',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: clinic.geo.latitude,
      longitude: clinic.geo.longitude,
    },
    areaServed: [
      { '@type': 'City', name: 'Kota Bharu' },
      { '@type': 'Place', name: 'Lembah Sireh' },
      { '@type': 'Place', name: 'Kubang Kerian' },
      { '@type': 'Place', name: 'Wakaf Bharu' },
      { '@type': 'Place', name: 'Tumpat' },
      { '@type': 'Place', name: 'Pasir Mas' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:30',
        closes: '18:00',
      },
    ],
    availableService: services.map((s) => ({
      '@type': 'MedicalProcedure',
      name: s.name,
      description: s.description,
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '106',
      bestRating: '5',
    },
    sameAs: [clinic.instagram, clinic.tiktok, clinic.facebook, clinic.maps],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: seo.htmlLang,
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const robotsMeta = noIndex
    ? '    <meta name="robots" content="noindex, nofollow" />'
    : '    <meta name="robots" content="index, follow, max-image-preview:large" />';

  return [
    `    <title>${escapeAttr(seo.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(seo.description)}" />`,
    robotsMeta,
    `    <link rel="canonical" href="${canonicalUrl}" />`,
    `    <link rel="alternate" hreflang="en-MY" href="${enUrl}" />`,
    `    <link rel="alternate" hreflang="ms-MY" href="${bmUrl}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="${escapeAttr(clinic.name)}" />`,
    `    <meta property="og:locale" content="${seo.ogLocale}" />`,
    `    <meta property="og:locale:alternate" content="${seo.ogLocaleAlt}" />`,
    `    <meta property="og:url" content="${canonicalUrl}" />`,
    `    <meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta property="og:description" content="${escapeAttr(seo.ogDescription)}" />`,
    `    <meta property="og:image" content="${ogImage}" />`,
    `    <meta property="og:image:width" content="1600" />`,
    `    <meta property="og:image:height" content="1067" />`,
    `    <meta property="og:image:alt" content="Sunlit modern dental treatment room inside Lembah Sireh Dental Clinic Kota Bharu" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(seo.ogDescription)}" />`,
    `    <meta name="twitter:image" content="${ogImage}" />`,
    `    <script type="application/ld+json">${JSON.stringify(dentistSchema)}</script>`,
    `    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`,
  ].join('\n');
}

function writeRoute(lang, outPath) {
  const data = getSeoData(lang);
  const appHtml = render(lang);
  const headTags = buildHeadTags(lang, data);

  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${data.seo.htmlLang}">`)
    .replace(/<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/, headTags)
    .replace('<!--app-html-->', appHtml);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf-8');
  return Buffer.byteLength(html, 'utf-8');
}

const enBytes = writeRoute('en', indexHtmlPath);
const bmBytes = writeRoute('bm', path.resolve(distDir, 'bm/index.html'));

// Generate production-synced sitemap.xml (with hreflang xhtml:link alternates)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${siteUrl}/</loc>
    <xhtml:link rel="alternate" hreflang="en-MY" href="${siteUrl}/" />
    <xhtml:link rel="alternate" hreflang="ms-MY" href="${siteUrl}/bm/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />
    <lastmod>${buildDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/bm/</loc>
    <xhtml:link rel="alternate" hreflang="en-MY" href="${siteUrl}/" />
    <xhtml:link rel="alternate" hreflang="ms-MY" href="${siteUrl}/bm/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />
    <lastmod>${buildDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

// Generate production-synced robots.txt (respects NOINDEX=true for staging lockdown)
const robotsTxt = noIndex
  ? `User-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');

// Generate production-synced llms.txt with both EN and BM entry points
const llmsTxt = `# Lembah Sireh Dental Clinic Kota Bharu (Klinik Gigi Lembah Sireh)

> Gentle, clearly explained dental care at KB Waterfront, Kota Bharu, Kelantan — opposite Lotus's Kota Bharu, open Friday–Sunday, rated 4.8★ across 106 Google reviews.

## Clinic Details
- **Address:** No 29-J (PT374), Tingkat 1, KB Waterfront, Kg. Sireh, Lorong Bawah Lembah, 15050 Kota Bharu, Kelantan, Malaysia (Opposite Lotus's Lembah Sireh)
- **Coordinates:** 6.11502, 102.23089
- **Phone / WhatsApp:** +60 11-3752 1600
- **Operating Hours:** Monday & Wednesday–Sunday, 9:30 AM – 6:00 PM (GMT+8). Open Kelantan weekends (Fri, Sat & Sun). Closed on Tuesdays.
- **Payments Accepted:** Cash, Debit Card & NFC Contactless Payments.
- **Languages:** English (EN) and Bahasa Melayu (BM).

## Core Treatments
- [Scaling & Polishing / Cuci Gigi](${siteUrl}/#treatments): Low-sensitivity plaque removal and gum care at your pace.
- [Braces & Orthodontics / Pendakap Gigi](${siteUrl}/#treatments): Bite assessment, transparent upfront consultation, and monthly follow-up adjustments.
- [Wisdom Tooth Surgery / Bedah Gigi Bongsu](${siteUrl}/#treatments): On-site digital OPG/X-ray imaging and carefully numbed minor oral surgery.
- [Routine Check-Up & Fillings / Tampal Gigi](${siteUrl}/#treatments): Zero-judgment check-ups and natural tooth-coloured composite fillings.

## Official Links
- [English Website](${siteUrl}/): Main clinic website and WhatsApp booking
- [Versi Bahasa Melayu (Klinik Gigi Kota Bharu)](${siteUrl}/bm/): Halaman rasmi Bahasa Melayu & tempahan WhatsApp
- [Frequently Asked Questions](${siteUrl}/#faq): Weekend hours, parking opposite Lotus's, X-ray, and payment details
- [Google Maps & Reviews](https://share.google/Jv6SgsUVZIs9SnD5l): Directions and 106 verified patient reviews
- [Instagram](https://www.instagram.com/klinikgigilembahsireh): Clinic updates and oral health tips
- [TikTok](https://www.tiktok.com/@klinikgigilembahsireh): Short dental care videos
- [Facebook](https://www.facebook.com/p/Lembah-Sireh-Dental-Clinic-Kota-Bharu-61571671516912/): Community announcements
`;
fs.writeFileSync(path.resolve(distDir, 'llms.txt'), llmsTxt, 'utf-8');

fs.rmSync(path.resolve(rootDir, '.prerender-tmp'), { recursive: true, force: true });

console.log(
  `Pre-rendered EN (${enBytes} B) & BM (${bmBytes} B) for SITE_URL=${siteUrl}${noIndex ? ' [NOINDEX]' : ''}`
);
