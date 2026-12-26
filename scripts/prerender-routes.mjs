import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const SITE_URL = 'https://www.adzuraeducationalservice.in';
const DIST_DIR = resolve(process.cwd(), 'dist');
const INDEX_HTML_PATH = resolve(DIST_DIR, 'index.html');

const ROUTES = [
  {
    fileName: 'about.html',
    path: '/about',
    title: 'About Us | Adzura Educational Service',
    description:
      'Adzura Educational Service (Since 2021), led by Educational Counsellor Vijay, M.Sc., B.Ed. — helping students navigate Engineering, MBA, Law, Agriculture, Arts & Science admissions.',
    breadcrumbName: 'About Us',
  },
  {
    fileName: 'colleges.html',
    path: '/colleges',
    title: 'Explore Colleges | Adzura Educational Service',
    description:
      'Browse and filter colleges across Tamil Nadu, Karnataka, and Puducherry for Engineering, MBA, Law, Agriculture, Arts & Science, Medical, and Paramedical programmes.',
    breadcrumbName: 'Explore Colleges',
  },
  {
    fileName: 'cutoff-calculator.html',
    path: '/cutoff-calculator',
    title: 'Cutoff Calculator | Adzura Educational Service',
    description:
      'Instant multi-stream Class 12 cutoff & percentage calculator for Engineering (TNEA), Agriculture (TNAU), Paramedical, Arts & Science, and 5-Year Integrated Law.',
    breadcrumbName: 'Cutoff Calculator',
  },
  {
    fileName: 'book-counselling.html',
    path: '/book-counselling',
    title: 'Book Counselling | Adzura Educational Service',
    description:
      'Schedule one-on-one admission counselling with Vijay, M.Sc., B.Ed. (+91 91599 40109) for Engineering, MBA, Law, Agriculture, Arts & Science, and Paramedical admissions.',
    breadcrumbName: 'Book Counselling',
  },
  {
    fileName: 'faqs.html',
    path: '/faqs',
    title: 'FAQs | Adzura Educational Service',
    description:
      'Frequently asked questions about Engineering (TNEA), MBA, Law, Agriculture, Arts & Science cutoffs, required documents, scholarships, and admission guidance.',
    breadcrumbName: 'FAQs',
  },
  {
    fileName: 'contact.html',
    path: '/contact',
    title: 'Contact Us | Adzura Educational Service',
    description:
      'Connect with Lead Educational Counsellor Vijay, M.Sc., B.Ed. at Adzura Educational Service (Since 2021) — call +91 91599 40109 / +91 97904 60109 or email adzuraeducationalservice@gmail.com.',
    breadcrumbName: 'Contact Us',
  },
];

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMeta(html, attrName, attrValue, newContent) {
  const safeContent = escapeHtml(newContent);
  const regex = new RegExp(
    `(<meta\\s+[^>]*${attrName}=["']${attrValue}["'][^>]*content=["'])[^"']*(["'][^>]*>)`,
    'i'
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${safeContent}$2`);
  }
  const reverseRegex = new RegExp(
    `(<meta\\s+[^>]*content=["'])[^"']*(["'][^>]*${attrName}=["']${attrValue}["'][^>]*>)`,
    'i'
  );
  return html.replace(reverseRegex, `$1${safeContent}$2`);
}

function prerenderRoutes() {
  const baseHtml = readFileSync(INDEX_HTML_PATH, 'utf8');

  for (const route of ROUTES) {
    const canonicalUrl = `${SITE_URL}${route.path}`;
    let pageHtml = baseHtml;

    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(route.title)}</title>`
    );
    pageHtml = pageHtml.replace(
      /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );

    pageHtml = replaceMeta(pageHtml, 'name', 'description', route.description);
    pageHtml = replaceMeta(pageHtml, 'property', 'og:url', canonicalUrl);
    pageHtml = replaceMeta(pageHtml, 'property', 'og:title', route.title);
    pageHtml = replaceMeta(pageHtml, 'property', 'og:description', route.description);
    pageHtml = replaceMeta(pageHtml, 'name', 'twitter:title', route.title);
    pageHtml = replaceMeta(pageHtml, 'name', 'twitter:description', route.description);

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.breadcrumbName,
          item: canonicalUrl,
        },
      ],
    };

    const breadcrumbTag = `\n    <script type="application/ld+json">\n      ${JSON.stringify(breadcrumbSchema)}\n    </script>\n  </head>`;
    pageHtml = pageHtml.replace('</head>', breadcrumbTag);

    writeFileSync(resolve(DIST_DIR, route.fileName), pageHtml, 'utf8');
  }

  console.log(`Pre-rendered SEO route shells: ${ROUTES.map((r) => r.path).join(', ')}`);
}

prerenderRoutes();
