import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CLASSES, getDatasetStats, getFeaturedChapters } from '../js/data/index.js';
import { localizeClass, localizeSubject, localizeChapter } from '../js/data/hi/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE_URL = 'https://schoollearners.in';
const LAST_MOD = '2026-12-16';

function xmlEscape(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const urls = [];
const seoRoutes = {};

function addRoute(routePath, { title, description, priority, changefreq }) {
  const cleanPath = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  urls.push({
    loc: `${SITE_URL}${cleanPath}`,
    lastmod: LAST_MOD,
    changefreq,
    priority
  });
  seoRoutes[cleanPath] = { title, description };
}

addRoute('/', {
  title: 'School Learners — Free CBSE & NCERT Solutions (Class 6 to 10)',
  description:
    'Free step-by-step NCERT Solutions, chapter revision notes, key formulas, and practice MCQs for CBSE Class 6, 7, 8, 9, and 10 in English & Hindi Medium.',
  changefreq: 'daily',
  priority: '1.0'
});

const resourceMeta = [
  {
    id: 'solutions',
    title: 'NCERT Solutions (Class 10 to 6) — School Learners',
    description: 'Browse free CBSE NCERT Solutions for Classes 6, 7, 8, 9, and 10 across Maths, Science, Social Science, English, and Hindi.'
  },
  {
    id: 'notes',
    title: 'CBSE Revision Notes & Formula Sheets (Class 10 to 6) — School Learners',
    description: 'Quick chapter summaries, equations, and key CBSE formulas for Classes 6 to 10 exam revision.'
  },
  {
    id: 'quiz',
    title: 'CBSE Practice MCQs & Chapter Quizzes (Class 10 to 6) — School Learners',
    description: 'Test your NCERT concepts with CBSE-pattern chapter MCQs and instant answers for Classes 6 to 10.'
  },
  {
    id: 'print',
    title: 'Printable NCERT Study Sheets & PDF (Class 10 to 6) — School Learners',
    description: 'Print or save clean step-by-step NCERT chapter solutions as PDF for Classes 6 to 10.'
  }
];

for (const res of resourceMeta) {
  addRoute(`/resource/${res.id}`, {
    title: res.title,
    description: res.description,
    changefreq: 'weekly',
    priority: '0.8'
  });
}

const staticPages = [
  {
    path: '/about',
    title: 'About Us — School Learners',
    description:
      'Learn about School Learners — a free CBSE & NCERT study portal for Class 6 to 10 students in English and Hindi Medium.'
  },
  {
    path: '/contact',
    title: 'Contact Us — School Learners',
    description:
      'Contact School Learners at schoollearners07@gmail.com for NCERT chapter requests, feedback, or study support.'
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy — School Learners',
    description:
      'Read the Privacy Policy of School Learners (schoollearners.in) covering local study progress storage, cookies, and student safety.'
  }
];

for (const pg of staticPages) {
  addRoute(pg.path, {
    title: pg.title,
    description: pg.description,
    changefreq: 'monthly',
    priority: '0.6'
  });
}

for (const cls of CLASSES) {
  addRoute(`/class/${cls.id}`, {
    title: `${cls.name} NCERT Solutions (All Subjects) — School Learners`,
    description: `Free ${cls.name} CBSE & NCERT Solutions, chapter summaries, formulas, and MCQs: ${cls.tagline}`,
    changefreq: 'weekly',
    priority: '0.9'
  });

  for (const subj of cls.subjects) {
    addRoute(`/class/${cls.id}/${subj.id}`, {
      title: `${cls.name} ${subj.name} NCERT Solutions (${subj.book}) — School Learners`,
      description: `${cls.name} ${subj.name} NCERT Solutions covering all ${subj.chapters.length} chapters of ${subj.book}. ${subj.description}`,
      changefreq: 'weekly',
      priority: '0.8'
    });

    for (const ch of subj.chapters) {
      addRoute(`/class/${cls.id}/${subj.id}/${ch.id}`, {
        title: `NCERT Solutions for ${cls.name} ${subj.name} Chapter ${ch.number}: ${ch.title} — School Learners`,
        description: `Chapter ${ch.number} (${ch.title}) ${cls.name} ${subj.name} NCERT Solutions, summary, key concepts & MCQs: ${ch.summary}`,
        changefreq: 'monthly',
        priority: '0.7'
      });
    }
  }
}

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) =>
      `  <url>\n    <loc>${xmlEscape(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  ''
].join('\n');

const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  ''
].join('\n');

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(ROOT, 'seo-routes.json'), JSON.stringify(seoRoutes), 'utf8');

// Also generate lightweight catalog.js (~15 KB vs ~530 KB of full Q&A modules) for instant initial page render
const stats = getDatasetStats();
const catalogClasses = CLASSES.map((cls) => ({
  id: cls.id,
  name: cls.name,
  shortLabel: cls.shortLabel || `${cls.id}th`,
  tagline: cls.tagline,
  accent: cls.accent,
  soft: cls.soft,
  subjects: cls.subjects.map((subj) => ({
    id: subj.id,
    name: subj.name,
    book: subj.book,
    icon: subj.icon,
    description: subj.description,
    chapters: subj.chapters.map((ch) => ({
      id: ch.id,
      number: ch.number,
      title: ch.title,
      summary: ch.summary,
      questionsCount: (ch.questions || []).length
    }))
  }))
}));

const featuredPicks = getFeaturedChapters().map(({ cls, subj, ch }) => ({
  classId: cls.id,
  subjectId: subj.id,
  chapterId: ch.id
}));

// Collect Hindi metadata for all chapters in catalog (only translated summaries/titles, very small)
const hiCatalogOverrides = {};
for (const cls of CLASSES) {
  for (const subj of cls.subjects) {
    for (const ch of subj.chapters) {
      const hiCh = localizeChapter(cls.id, subj.id, ch, 'hi');
      if (hiCh.isTranslated) {
        hiCatalogOverrides[`${cls.id}/${subj.id}/${ch.id}`] = {
          title: hiCh.title,
          summary: hiCh.summary
        };
      }
    }
  }
}

const catalogJs = [
  '// Auto-generated by scripts/generate-seo.mjs — lightweight syllabus catalog for fast initial load',
  `export const DATASET_STATS = ${JSON.stringify(stats)};`,
  `export const FEATURED_PICKS = ${JSON.stringify(featuredPicks)};`,
  `export const HI_CHAPTER_META = ${JSON.stringify(hiCatalogOverrides)};`,
  `export const CATALOG_CLASSES = ${JSON.stringify(catalogClasses)};`,
  ''
].join('\n');

fs.writeFileSync(path.join(ROOT, 'js/data/catalog.js'), catalogJs, 'utf8');

console.log(`Generated sitemap.xml (${urls.length} URLs), robots.txt, seo-routes.json, and js/data/catalog.js.`);
