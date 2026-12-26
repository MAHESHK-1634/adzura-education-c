import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TN_SPREADSHEET_COLLEGES } from '../src/admin/data/excelCollegesImport.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_SITEMAP_PATH = path.join(ROOT_DIR, 'public', 'sitemap.xml');

const SITE_URL = 'https://www.adzuraeducationalservice.in';
const TODAY = new Date().toISOString().slice(0, 10);

const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/colleges', changefreq: 'daily', priority: '0.9' },
  { path: '/cutoff-calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/book-counselling', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/faqs', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
];

function readEnvProjectId() {
  if (process.env.VITE_FIREBASE_PROJECT_ID?.trim()) {
    return process.env.VITE_FIREBASE_PROJECT_ID.trim();
  }
  const envPath = path.join(ROOT_DIR, '.env');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^VITE_FIREBASE_PROJECT_ID=(.+)$/m);
    if (match?.[1]?.trim()) {
      return match[1].trim();
    }
  }
  return 'education-4f1b8';
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function fetchLiveCollegeSlugs(projectId) {
  const entries = [];
  let pageToken = '';

  do {
    const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      projectId
    )}/databases/(default)/documents/colleges?pageSize=500${
      pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''
    }`;

    const res = await fetch(baseUrl, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      throw new Error(`Firestore REST returned HTTP ${res.status}`);
    }
    const json = await res.json();
    const docs = Array.isArray(json.documents) ? json.documents : [];
    for (const docItem of docs) {
      const slug = docItem?.fields?.slug?.stringValue?.trim();
      const updated = docItem?.updateTime ? String(docItem.updateTime).slice(0, 10) : TODAY;
      if (slug) {
        entries.push({ slug, lastmod: updated });
      }
    }
    pageToken = json.nextPageToken || '';
  } while (pageToken);

  return entries;
}

async function main() {
  const projectId = readEnvProjectId();
  let collegeEntries = [];
  let sourceLabel = 'live-firestore';

  try {
    collegeEntries = await fetchLiveCollegeSlugs(projectId);
    if (collegeEntries.length === 0) {
      throw new Error('Empty live colleges collection; using catalog fallback');
    }
  } catch {
    sourceLabel = 'local-catalog';
    collegeEntries = TN_SPREADSHEET_COLLEGES.map((item) => ({
      slug: item.slug,
      lastmod: TODAY,
    }));
  }

  const seenSlugs = new Set();
  const uniqueColleges = [];
  for (const item of collegeEntries) {
    if (!item.slug || seenSlugs.has(item.slug)) continue;
    seenSlugs.add(item.slug);
    uniqueColleges.push(item);
  }
  uniqueColleges.sort((a, b) => a.slug.localeCompare(b.slug));

  const urlNodes = [
    ...STATIC_ROUTES.map(
      (route) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${route.path}`)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    ),
    ...uniqueColleges.map(
      (college) => `  <url>
    <loc>${escapeXml(`${SITE_URL}/colleges/${encodeURIComponent(college.slug)}`)}</loc>
    <lastmod>${escapeXml(college.lastmod || TODAY)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes.join('\n')}
</urlset>
`;

  fs.writeFileSync(PUBLIC_SITEMAP_PATH, xml, 'utf8');
  console.log(
    `Generated public/sitemap.xml (${STATIC_ROUTES.length} core pages + ${uniqueColleges.length} colleges = ${
      STATIC_ROUTES.length + uniqueColleges.length
    } URLs, source=${sourceLabel})`
  );
}

main();
