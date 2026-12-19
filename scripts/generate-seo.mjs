import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CLASSES, getDatasetStats, getFeaturedChapters } from '../js/data/index.js';
import { localizeClass, localizeSubject, localizeChapter } from '../js/data/hi/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE_URL = 'https://schoollearners.in';
const TODAY = new Date().toISOString().slice(0, 10);
const LAST_MOD = TODAY;
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-banner.jpg`;

function trimSeoText(str, maxLen = 158) {
  const clean = String(str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > Math.floor(maxLen * 0.65) ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-\s]+$/, '') + '…';
}

function buildTitle(core, suffix = ' | School Learners', maxLen = 68) {
  const full = `${core}${suffix}`;
  if (full.length <= maxLen) return full;
  const avail = maxLen - suffix.length;
  if (avail < 25) return trimSeoText(full, maxLen);
  return `${trimSeoText(core, avail).replace(/…$/, '')}${suffix}`;
}

function shortBookName(book = '') {
  return String(book || '')
    .replace(/^NCERT\s+Class\s+\d+\s+/i, '')
    .replace(/\s*\(\d+\s*Chapters?\)/i, '')
    .replace(/\s*—.*$/, '')
    .trim();
}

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

function addRoute(routePath, { title, description, keywords, ogImage, hi, noindex = false, priority, changefreq }) {
  const cleanPath = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  if (!noindex) {
    urls.push({
      loc: `${SITE_URL}${cleanPath}`,
      lastmod: LAST_MOD,
      changefreq,
      priority
    });
  }
  seoRoutes[cleanPath] = {
    title,
    description: trimSeoText(description, 158),
    ...(keywords ? { keywords } : {}),
    ogImage: ogImage || DEFAULT_OG_IMAGE,
    ...(hi ? { hi: { ...hi, description: trimSeoText(hi.description, 158) } } : {}),
    ...(noindex ? { noindex: true } : {})
  };
}

addRoute('/', {
  title: 'NCERT Solutions for Class 6 to 10 (CBSE) | School Learners',
  description:
    'Free step-by-step NCERT Solutions, illustrated chapter revision notes, key formulas, and CBSE practice MCQs for Class 6, 7, 8, 9 & 10 in English & Hindi Medium.',
  keywords:
    'NCERT Solutions Class 6 to 10, CBSE Revision Notes, NCERT Practice Quiz MCQs, NCERT Solution Class 6 Science, Class 10 Maths NCERT Solutions, School Learners',
  hi: {
    title: 'कक्षा 6 से 10 NCERT समाधान, नोट्स और क्विज़ | School Learners',
    description:
      'सीबीएसई कक्षा 6, 7, 8, 9 और 10 के सभी विषयों के निःशुल्क NCERT समाधान, चित्र सहित अध्याय नोट्स, सूत्र और MCQ क्विज़ हिंदी व अंग्रेज़ी माध्यम में।'
  },
  changefreq: 'daily',
  priority: '1.0'
});

const resourceMeta = [
  {
    id: 'solutions',
    title: 'NCERT Solutions Class 6 to 10 — Subject Hub | School Learners',
    description:
      'Browse free CBSE NCERT Solutions for Classes 6, 7, 8, 9 & 10 across Maths, Science, Social Science, English & Hindi in English and Hindi Medium.',
    keywords: 'NCERT Solutions Class 6 to 10, CBSE Textbook Solutions, Step by Step NCERT Q&A',
    hi: {
      title: 'NCERT समाधान कक्षा 6 से 10 — सभी विषय | School Learners',
      description: 'कक्षा 6 से 10 के गणित, विज्ञान, सामाजिक विज्ञान, अंग्रेज़ी और हिंदी के स्टेप-बाय-स्टेप NCERT समाधान।'
    }
  },
  {
    id: 'notes',
    title: 'CBSE Revision Notes & Formula Sheets (Class 6–10) | School Learners',
    description:
      'Illustrated chapter revision notes, timelines, diagrams, definitions, and key CBSE formulas for Class 6 to 10 quick exam preparation.',
    keywords: 'CBSE Revision Notes Class 6 to 10, Illustrated NCERT Notes, Formula Sheets',
    hi: {
      title: 'CBSE रिवीजन नोट्स और महत्वपूर्ण बिंदु (कक्षा 6–10) | School Learners',
      description: 'कक्षा 6 से 10 परीक्षा की तेज़ तैयारी के लिए चित्र सहित अध्याय नोट्स, परिभाषाएँ और मुख्य सूत्र।'
    }
  },
  {
    id: 'quiz',
    title: 'NCERT Practice MCQs & Chapter Quizzes (Class 6–10) | School Learners',
    description:
      'Practice CBSE-pattern NCERT chapter MCQs with instant scoring and detailed explanations for Classes 6, 7, 8, 9, and 10.',
    keywords: 'NCERT MCQ Quiz Class 6 to 10, CBSE Objective Questions, Chapter Practice Test',
    hi: {
      title: 'NCERT अभ्यास MCQ क्विज़ (कक्षा 6–10) | School Learners',
      description: 'कक्षा 6 से 10 के सभी अध्यायों के CBSE पैटर्न MCQ प्रश्न और तुरंत व्याख्या देखें।'
    }
  },
  {
    id: 'print',
    title: 'Printable NCERT Study Sheets & Free PDFs (Class 6–10) | School Learners',
    description:
      'Save or print clean step-by-step NCERT Solutions and chapter revision notes as PDF for offline CBSE study across Classes 6 to 10.',
    keywords: 'NCERT Solutions PDF Class 6 to 10, Printable CBSE Study Sheets',
    hi: {
      title: 'प्रिंटेबल NCERT स्टडी शीट और PDF (कक्षा 6–10) | School Learners',
      description: 'कक्षा 6 से 10 के NCERT प्रश्न-उत्तर और नोट्स को ऑफलाइन पढ़ाई के लिए साफ़ PDF के रूप में सेव करें।'
    }
  }
];

for (const res of resourceMeta) {
  addRoute(`/resource/${res.id}`, {
    title: res.title,
    description: res.description,
    keywords: res.keywords,
    hi: res.hi,
    changefreq: 'weekly',
    priority: '0.8'
  });
}

const staticPages = [
  {
    path: '/about',
    title: 'About Us — Free CBSE & NCERT Hub | School Learners',
    description:
      'Learn about School Learners — a free CBSE & NCERT study portal for Class 6 to 10 students in English and Hindi Medium.',
    hi: {
      title: 'हमारे बारे में — CBSE एवं NCERT पोर्टल | School Learners',
      description: 'School Learners के बारे में जानें — कक्षा 6 से 10 के छात्रों के लिए निःशुल्क हिंदी और अंग्रेज़ी माध्यम स्टडी पोर्टल।'
    }
  },
  {
    path: '/contact',
    title: 'Contact Us — Study Support | School Learners',
    description:
      'Contact School Learners at schoollearners07@gmail.com for NCERT chapter requests, feedback, or study support.',
    hi: {
      title: 'संपर्क करें — सहायता और सुझाव | School Learners',
      description: 'NCERT अध्याय सुझाव या सहायता के लिए schoollearners07@gmail.com पर School Learners से संपर्क करें।'
    }
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | School Learners',
    description:
      'Read the Privacy Policy of School Learners (schoollearners.in) covering local study progress storage, cookies, and student safety.',
    hi: {
      title: 'गोपनीयता नीति | School Learners',
      description: 'School Learners (schoollearners.in) की गोपनीयता नीति, कुकीज़ और छात्र सुरक्षा जानकारी पढ़ें।'
    }
  }
];

for (const pg of staticPages) {
  addRoute(pg.path, {
    title: pg.title,
    description: pg.description,
    hi: pg.hi,
    changefreq: 'monthly',
    priority: '0.6'
  });
}

for (const cls of CLASSES) {
  const hiCls = localizeClass(cls, 'hi');
  const subjListEn = cls.subjects.map((s) => s.name).join(', ');
  const subjListHi = cls.subjects.map((s) => localizeSubject(cls.id, s, 'hi').name).join(', ');

  addRoute(`/class/${cls.id}`, {
    title: buildTitle(`NCERT Solutions for ${cls.name} — All Subjects & Notes`),
    description: `Free NCERT Solutions for ${cls.name} (${subjListEn}) with step-by-step Q&A, chapter revision notes, formulas & MCQs in English and Hindi Medium.`,
    keywords: `NCERT Solutions ${cls.name}, ${cls.name} CBSE Notes, ${cls.name} Question Answers, ${cls.name} MCQs`,
    hi: {
      title: buildTitle(`${hiCls.name} NCERT समाधान — सभी विषय और नोट्स`),
      description: `${hiCls.name} (${subjListHi}) के लिए स्टेप-बाय-स्टेप NCERT समाधान, चित्र सहित नोट्स और MCQ क्विज़ हिंदी माध्यम में।`
    },
    changefreq: 'weekly',
    priority: '0.9'
  });

  for (const subj of cls.subjects) {
    const hiSubj = localizeSubject(cls.id, subj, 'hi');
    const bookShort = shortBookName(subj.book);
    const hiBookShort =
      hiSubj.book
        .replace(/\s*\([^)]*\)/g, '')
        .replace(/^जिज्ञासा:\s*NCERT.*$/i, 'जिज्ञासा')
        .replace(/^समाज का अध्ययन:\s*/i, '')
        .trim() || hiSubj.book;

    const subjFirstImage =
      subj.chapters.map((c) => (c.notes?.sections || []).find((s) => s.image?.src)?.image?.src).find(Boolean) || null;
    const isSumm = subj.id === 'english' || subj.id === 'hindi';
    const bookParen = bookShort && !bookShort.toLowerCase().includes(subj.name.toLowerCase()) ? ` (${bookShort})` : '';

    addRoute(`/class/${cls.id}/${subj.id}`, {
      title: buildTitle(`NCERT Solutions for ${cls.name} ${subj.name}${bookParen}`, ' | School Learners', 70),
      description: isSumm
        ? `Free NCERT Solutions for ${cls.name} ${subj.name} (${subj.book}) — all ${subj.chapters.length} chapters solved step-by-step with summaries & MCQs (EN/HI).`
        : `Free NCERT Solutions for ${cls.name} ${subj.name} (${subj.book}) — all ${subj.chapters.length} chapters solved step-by-step with revision notes & MCQs (EN/HI).`,
      keywords: isSumm
        ? `NCERT Solutions ${cls.name} ${subj.name}, ${cls.name} ${subj.name} Summary, NCERT Solution ${cls.name} ${subj.name}, ${bookShort || subj.book}, ${cls.name} ${subj.name} Quiz`
        : `NCERT Solutions ${cls.name} ${subj.name}, ${cls.name} ${subj.name} NCERT Solutions, NCERT Solution ${cls.name} ${subj.name}, ${bookShort || subj.book}, ${cls.name} ${subj.name} Notes Quiz`,
      ...(subjFirstImage ? { ogImage: `${SITE_URL}${subjFirstImage}` } : {}),
      hi: {
        title: buildTitle(`${hiCls.name} ${hiSubj.name} NCERT समाधान (${hiBookShort})`, ' | School Learners', 70),
        description: isSumm
          ? `${hiCls.name} ${hiSubj.name} (${hiSubj.book}) के सभी ${subj.chapters.length} पाठों के NCERT प्रश्न-उत्तर, सारांश और क्विज़ हिंदी माध्यम में।`
          : `${hiCls.name} ${hiSubj.name} (${hiSubj.book}) के सभी ${subj.chapters.length} अध्यायों के NCERT प्रश्न-उत्तर, नोट्स और क्विज़ हिंदी माध्यम में।`
      },
      changefreq: 'weekly',
      priority: '0.85'
    });

    for (const ch of subj.chapters) {
      const firstImage = (ch.notes?.sections || []).find((s) => s.image?.src)?.image?.src || subjFirstImage || null;
      const qCount = (ch.questions || []).length;
      const quizCount = (ch.quiz || []).length;
      const hiCh = localizeChapter(cls.id, subj.id, ch, 'hi');
      const hiChTitle = hiCh.isTranslated ? hiCh.title : ch.title;
      const hiChSummary = hiCh.isTranslated ? hiCh.summary : hiSubj.description;

      addRoute(`/class/${cls.id}/${subj.id}/${ch.id}`, {
        title: buildTitle(`NCERT Solutions ${cls.name} ${subj.name} Ch ${ch.number}: ${ch.title}`, ' | School Learners', 80),
        description: `${cls.name} ${subj.name} Chapter ${ch.number} (${ch.title}) NCERT Solutions with ${qCount} solved Q&As${isSumm ? ', summary' : ch.notes ? ', notes' : ''}${quizCount ? ' & quiz' : ''}: ${ch.summary}`,
        keywords: `${cls.name} ${subj.name} Chapter ${ch.number} NCERT Solutions, NCERT Solution ${cls.name} ${subj.name} Ch ${ch.number}, ${ch.title} Question Answers, ${bookShort || subj.book}`,
        ...(firstImage ? { ogImage: `${SITE_URL}${firstImage}` } : {}),
        hi: {
          title: buildTitle(`${hiCls.name} ${hiSubj.name} पाठ ${ch.number}: ${hiChTitle} — NCERT समाधान`, ' | School Learners', 72),
          description: `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChTitle}) के ${qCount} हल किए गए NCERT प्रश्न-उत्तर: ${hiChSummary}`
        },
        changefreq: 'weekly',
        priority: '0.8'
      });

      const notesSlug = isSumm ? 'summary' : 'notes';
      addRoute(`/class/${cls.id}/${subj.id}/${ch.id}/${notesSlug}`, {
        title: isSumm
          ? buildTitle(`${cls.name} ${subj.name} Ch ${ch.number} Summary: ${ch.title}`, ' | School Learners', 78)
          : buildTitle(`${cls.name} ${subj.name} Ch ${ch.number} Notes: ${ch.title}`, ' | School Learners', 78),
        description: isSumm
          ? `Complete chapter summary, key themes, author & character facts for ${cls.name} ${subj.name} Chapter ${ch.number} (${ch.title}): ${ch.summary}`
          : `Illustrated revision notes, key definitions & quick summary for ${cls.name} ${subj.name} Chapter ${ch.number} (${ch.title}): ${ch.summary}`,
        keywords: isSumm
          ? `${ch.title} Class ${cls.id} Summary, ${cls.name} ${subj.name} Chapter ${ch.number} Summary, ${bookShort || subj.book} Summary`
          : `${ch.title} Class ${cls.id} Notes, ${cls.name} ${subj.name} Chapter ${ch.number} Notes, ${ch.title} Summary, CBSE Revision Notes`,
        ...(firstImage ? { ogImage: `${SITE_URL}${firstImage}` } : {}),
        hi: {
          title: isSumm
            ? buildTitle(`${hiCls.name} ${hiSubj.name} पाठ ${ch.number} सारांश: ${hiChTitle}`, ' | School Learners', 72)
            : buildTitle(`${hiCls.name} ${hiSubj.name} पाठ ${ch.number} नोट्स: ${hiChTitle}`, ' | School Learners', 72),
          description: isSumm
            ? `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChTitle}) का संपूर्ण सारांश, मुख्य बिंदु और लेखक परिचय।`
            : `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChTitle}) के चित्र सहित रिवीजन नोट्स, मुख्य बिंदु और सारांश।`
        },
        changefreq: 'weekly',
        priority: ch.notes ? '0.85' : '0.6'
      });

      addRoute(`/class/${cls.id}/${subj.id}/${ch.id}/quiz`, {
        title: buildTitle(`${cls.name} ${subj.name} Ch ${ch.number} MCQ Quiz: ${ch.title}`, ' | School Learners', 78),
        description: `Practice ${quizCount > 0 ? `${quizCount} ` : ''}CBSE-pattern MCQs with instant answers and explanations for ${cls.name} ${subj.name} Chapter ${ch.number}: ${ch.title}.`,
        keywords: `${ch.title} MCQ Quiz, ${cls.name} ${subj.name} Chapter ${ch.number} Quiz, NCERT Objective Questions ${ch.title}`,
        ...(firstImage ? { ogImage: `${SITE_URL}${firstImage}` } : {}),
        hi: {
          title: buildTitle(`${hiCls.name} ${hiSubj.name} पाठ ${ch.number} MCQ क्विज़: ${hiChTitle}`, ' | School Learners', 72),
          description: `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChTitle}) के ${quizCount > 0 ? `${quizCount} ` : ''}महत्वपूर्ण MCQ प्रश्नों का अभ्यास और तुरंत उत्तर देखें।`
        },
        noindex: quizCount === 0,
        changefreq: 'weekly',
        priority: quizCount >= 5 ? '0.8' : '0.6'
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
  'Disallow: /api/',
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
      questionsCount: (ch.questions || []).length,
      quizCount: (ch.quiz || []).length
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
