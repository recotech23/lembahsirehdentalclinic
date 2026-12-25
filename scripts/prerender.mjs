import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrEntryPath = path.resolve(rootDir, '.prerender-tmp/entry-server.js');
const indexHtmlPath = path.resolve(distDir, 'index.html');

// Set SITE_URL=https://yourdomain.com and ALLOW_INDEX=true ONLY on final production launch.
// Staging V2 builds default to stagingdentalclinic-v2.fyxedlab.com and remain strictly non-indexable.
const siteUrl = (process.env.SITE_URL || 'https://stagingdentalclinic-v2.fyxedlab.com').replace(/\/+$/, '');
const isStagingHost =
  siteUrl.includes('staging') ||
  siteUrl.includes('localhost') ||
  siteUrl.includes('pages.dev') ||
  siteUrl.includes('workers.dev');
const allowIndex = process.env.ALLOW_INDEX === 'true' && !isStagingHost && process.env.NOINDEX !== 'true';
const noIndex = !allowIndex;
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

function buildHeadTags(lang, route, data) {
  const { clinic, seo, faq, services } = data;
  const enUrl = `${siteUrl}${seo.enPath}`;
  const bmUrl = `${siteUrl}${seo.bmPath}`;
  const canonicalUrl = lang === 'bm' ? bmUrl : enUrl;
  const ogImage = `${siteUrl}${seo.ogImagePath}`;

  const dentistSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${siteUrl}/#dentist`,
    name: lang === 'bm' ? `${clinic.localName} — ${clinic.name}` : clinic.name,
    alternateName: lang === 'bm' ? clinic.name : clinic.localName,
    url: `${siteUrl}${lang === 'bm' ? '/bm/' : '/'}`,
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
    sameAs: [clinic.instagram, clinic.tiktok, clinic.facebook, clinic.maps],
  };

  const jsonLdScripts = [];

  if (route === 'home') {
    jsonLdScripts.push(dentistSchema);
  } else if (route === 'about') {
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      inLanguage: seo.htmlLang,
      mainEntity: { '@id': `${siteUrl}/#dentist` },
    });
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'bm' ? 'Utama' : 'Home',
          item: `${siteUrl}${lang === 'bm' ? '/bm/' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lang === 'bm' ? 'Tentang Kami' : 'About Us',
          item: canonicalUrl,
        },
      ],
    });
  } else if (route === 'braces') {
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      inLanguage: seo.htmlLang,
      about: {
        '@type': 'MedicalProcedure',
        name: lang === 'bm' ? 'Braces (Pendakap Gigi)' : 'Braces & Orthodontics',
        procedureType: 'Orthodontic treatment',
      },
    });
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'bm' ? 'Utama' : 'Home',
          item: `${siteUrl}${lang === 'bm' ? '/bm/' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lang === 'bm' ? 'Rawatan' : 'Treatments',
          item: `${siteUrl}${lang === 'bm' ? '/bm/#treatments' : '/#treatments'}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: lang === 'bm' ? 'Braces (Pendakap Gigi)' : 'Braces & Orthodontics',
          item: canonicalUrl,
        },
      ],
    });
  } else if (route === 'treatments') {
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      inLanguage: seo.htmlLang,
      mainEntity: { '@id': `${siteUrl}/#dentist` },
    });
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'bm' ? 'Utama' : 'Home',
          item: `${siteUrl}${lang === 'bm' ? '/bm/' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lang === 'bm' ? 'Rawatan' : 'Treatments',
          item: canonicalUrl,
        },
      ],
    });
  } else if (route === 'guide') {
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      inLanguage: seo.htmlLang,
      mainEntity: { '@id': `${siteUrl}/#dentist` },
    });
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'bm' ? 'Utama' : 'Home',
          item: `${siteUrl}${lang === 'bm' ? '/bm/' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lang === 'bm' ? 'Panduan Pesakit' : 'Patient Guide',
          item: canonicalUrl,
        },
      ],
    });
  } else if (route === 'contact') {
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      inLanguage: seo.htmlLang,
      mainEntity: { '@id': `${siteUrl}/#dentist` },
    });
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'bm' ? 'Utama' : 'Home',
          item: `${siteUrl}${lang === 'bm' ? '/bm/' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lang === 'bm' ? 'Hubungi' : 'Contact',
          item: canonicalUrl,
        },
      ],
    });
  } else if (route === 'dentist') {
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      inLanguage: seo.htmlLang,
      mainEntity: {
        '@type': 'Person',
        '@id': `${siteUrl}/our-dentist/dr-yinnie-goh#person`,
        name: 'Dr. Yinnie Goh',
        jobTitle: lang === 'bm' ? 'Doktor Pergigian' : 'Dental Surgeon',
        url: canonicalUrl,
        sameAs: ['https://www.instagram.com/dryinnie.g/'],
        worksFor: { '@id': `${siteUrl}/#dentist` },
      },
    });
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'bm' ? 'Utama' : 'Home',
          item: `${siteUrl}${lang === 'bm' ? '/bm/' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lang === 'bm' ? 'Tentang Kami' : 'About Us',
          item: `${siteUrl}${lang === 'bm' ? '/bm/about' : '/about'}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Dr. Yinnie Goh',
          item: canonicalUrl,
        },
      ],
    });
  }

  if (faq && faq.length > 0) {
    jsonLdScripts.push({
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
    });
  }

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
    `    <meta property="og:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(seo.ogDescription)}" />`,
    `    <meta name="twitter:image" content="${ogImage}" />`,
    ...jsonLdScripts.map((schema) => `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`),
  ].join('\n');
}

function writeRoute(lang, route, outPaths) {
  const data = getSeoData(lang, route);
  const appHtml = render(lang, route);
  const headTags = buildHeadTags(lang, route, data);

  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${data.seo.htmlLang}">`)
    .replace(/<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/, headTags)
    .replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root" data-ssr-route="${route}" data-ssr-lang="${lang}">${appHtml}</div>`
    );

  for (const outPath of outPaths) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
  }
  return Buffer.byteLength(html, 'utf-8');
}

const ROUTES = [
  { lang: 'en', route: 'home', outs: ['index.html'], enPath: '/', bmPath: '/bm/', priority: '1.0' },
  { lang: 'bm', route: 'home', outs: ['bm/index.html', 'bm.html'], enPath: '/', bmPath: '/bm/', priority: '1.0' },
  {
    lang: 'en',
    route: 'about',
    outs: ['about/index.html', 'about.html'],
    enPath: '/about',
    bmPath: '/bm/about',
    priority: '0.8',
  },
  {
    lang: 'bm',
    route: 'about',
    outs: ['bm/about/index.html', 'bm/about.html'],
    enPath: '/about',
    bmPath: '/bm/about',
    priority: '0.8',
  },
  {
    lang: 'en',
    route: 'treatments',
    outs: ['treatments/index.html', 'treatments.html'],
    enPath: '/treatments',
    bmPath: '/bm/treatments',
    priority: '0.9',
  },
  {
    lang: 'bm',
    route: 'treatments',
    outs: ['bm/treatments/index.html', 'bm/treatments.html'],
    enPath: '/treatments',
    bmPath: '/bm/treatments',
    priority: '0.9',
  },
  {
    lang: 'en',
    route: 'braces',
    outs: ['treatments/braces/index.html', 'treatments/braces.html'],
    enPath: '/treatments/braces',
    bmPath: '/bm/treatments/braces',
    priority: '0.9',
  },
  {
    lang: 'bm',
    route: 'braces',
    outs: ['bm/treatments/braces/index.html', 'bm/treatments/braces.html'],
    enPath: '/treatments/braces',
    bmPath: '/bm/treatments/braces',
    priority: '0.9',
  },
  {
    lang: 'en',
    route: 'guide',
    outs: ['patient-guide/index.html', 'patient-guide.html'],
    enPath: '/patient-guide',
    bmPath: '/bm/patient-guide',
    priority: '0.85',
  },
  {
    lang: 'bm',
    route: 'guide',
    outs: ['bm/patient-guide/index.html', 'bm/patient-guide.html'],
    enPath: '/patient-guide',
    bmPath: '/bm/patient-guide',
    priority: '0.85',
  },
  {
    lang: 'en',
    route: 'dentist',
    outs: ['our-dentist/dr-yinnie-goh/index.html', 'our-dentist/dr-yinnie-goh.html'],
    enPath: '/our-dentist/dr-yinnie-goh',
    bmPath: '/bm/our-dentist/dr-yinnie-goh',
    priority: '0.85',
  },
  {
    lang: 'bm',
    route: 'dentist',
    outs: ['bm/our-dentist/dr-yinnie-goh/index.html', 'bm/our-dentist/dr-yinnie-goh.html'],
    enPath: '/our-dentist/dr-yinnie-goh',
    bmPath: '/bm/our-dentist/dr-yinnie-goh',
    priority: '0.85',
  },
  {
    lang: 'en',
    route: 'contact',
    outs: ['contact/index.html', 'contact.html'],
    enPath: '/contact',
    bmPath: '/bm/contact',
    priority: '0.8',
  },
  {
    lang: 'bm',
    route: 'contact',
    outs: ['bm/contact/index.html', 'bm/contact.html'],
    enPath: '/contact',
    bmPath: '/bm/contact',
    priority: '0.8',
  },
];

const summary = [];
for (const entry of ROUTES) {
  const bytes = writeRoute(
    entry.lang,
    entry.route,
    entry.outs.map((rel) => path.resolve(distDir, rel))
  );
  summary.push(`${entry.lang}:${entry.route} (${bytes} B)`);
}

// Generate sitemap.xml covering all 6 Phase 1 routes with hreflang pairs (only referenced when allowIndex=true)
const sitemapEntries = ROUTES.map((entry) => {
  const loc = `${siteUrl}${entry.lang === 'bm' ? entry.bmPath : entry.enPath}`;
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en-MY" href="${siteUrl}${entry.enPath}" />
    <xhtml:link rel="alternate" hreflang="ms-MY" href="${siteUrl}${entry.bmPath}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${entry.enPath}" />
    <lastmod>${buildDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
}).join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;
fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

// Keep staging non-indexable by default
const robotsTxt = noIndex
  ? `User-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');

// Synced llms.txt covering Phase 1 pages
const llmsTxt = `# Lembah Sireh Dental Clinic Kota Bharu (Klinik Gigi Lembah Sireh)

> Gentle, clearly explained dental care at KB Waterfront, Kota Bharu, Kelantan — opposite Lotus's Kota Bharu, open Mon & Wed–Sun (9:30 AM – 6:00 PM; closed Tuesdays).

## Website Routes (EN & BM)
- [Home (EN)](${siteUrl}/) | [Utama (BM)](${siteUrl}/bm/)
- [Treatments (EN)](${siteUrl}/treatments) | [Rawatan (BM)](${siteUrl}/bm/treatments)
- [Braces & Orthodontics (EN)](${siteUrl}/treatments/braces) | [Braces / Pendakap Gigi (BM)](${siteUrl}/bm/treatments/braces)
- [Patient Guide & FAQ (EN)](${siteUrl}/patient-guide) | [Panduan Pesakit & Soalan Lazim (BM)](${siteUrl}/bm/patient-guide)
- [Dr. Yinnie Goh — Our Dentist (EN)](${siteUrl}/our-dentist/dr-yinnie-goh) | [Dr. Yinnie Goh — Doktor Kami (BM)](${siteUrl}/bm/our-dentist/dr-yinnie-goh)
- [About Us (EN)](${siteUrl}/about) | [Tentang Kami (BM)](${siteUrl}/bm/about)
- [Contact & Location (EN)](${siteUrl}/contact) | [Hubungi & Lokasi (BM)](${siteUrl}/bm/contact)

## Clinic Details
- **Address:** No 29-J (PT374), Tingkat 1, KB Waterfront, Kg. Sireh, Lorong Bawah Lembah, 15050 Kota Bharu, Kelantan, Malaysia
- **Phone / WhatsApp:** +60 11-3752 1600
- **Operating Hours:** Monday & Wednesday–Sunday, 9:30 AM – 6:00 PM (GMT+8). Closed Tuesdays.
- **Payments Accepted:** Cash, Debit Card & NFC Contactless Payments.
`;
fs.writeFileSync(path.resolve(distDir, 'llms.txt'), llmsTxt, 'utf-8');

fs.rmSync(path.resolve(rootDir, '.prerender-tmp'), { recursive: true, force: true });

console.log(
  `Pre-rendered 6 Phase 1 routes [${summary.join(', ')}] for SITE_URL=${siteUrl}${noIndex ? ' [NOINDEX]' : ' [INDEXABLE]'}`
);
