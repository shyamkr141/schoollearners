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

function cleanBookName(book = '') {
  return String(book || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/^NCERT\s+Class\s+\d+\s+/i, '')
    .replace(/\s*—.*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanChapterForTitle(title = '') {
  return String(title || '')
    .replace(/^(?:Unit|अध्याय|इकाई)\s*\d+\s*[:\-–]\s*/i, '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function shortSubjectName(subj) {
  if (!subj) return '';
  if (subj.id === 'maths') return 'Maths';
  if (subj.id === 'social') return 'SST';
  return subj.name;
}

function trimTitleClean(str, maxLen = 62) {
  const clean = String(str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  let out = (lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-–—&\s(]+$/, '').trim();
  // Never leave an unclosed parenthesis
  const openCount = (out.match(/\(/g) || []).length;
  const closeCount = (out.match(/\)/g) || []).length;
  if (openCount > closeCount) {
    out = out.replace(/\s*\([^)]*$/, '').trim();
  }
  return out;
}

function pickBestTitle(candidates, maxLen = 62) {
  for (const c of candidates) {
    const clean = String(c || '').replace(/\s+/g, ' ').trim();
    if (clean && clean.length <= maxLen) return clean;
  }
  return trimTitleClean(candidates[candidates.length - 1], maxLen);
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

function addRoute(routePath, { title, description, focusKeyword, keywords, ogImage, hi, noindex = false, priority, changefreq }) {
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
    ...(focusKeyword ? { focusKeyword } : {}),
    ...(keywords ? { keywords } : {}),
    ogImage: ogImage || DEFAULT_OG_IMAGE,
    ...(hi ? { hi: { ...hi, description: trimSeoText(hi.description, 158) } } : {}),
    ...(noindex ? { noindex: true } : {})
  };
}

addRoute('/', {
  title: 'NCERT Solutions for Class 6 to 10 | All Subjects 2026-27',
  description:
    'NCERT Solutions for Class 6, 7, 8, 9 & 10 offer clear, step-by-step textbook answers, revision notes, summaries & MCQs in English and Hindi Medium.',
  focusKeyword: 'NCERT Solutions for Class 6 to 10',
  keywords:
    'NCERT Solutions Class 6 to 10, NCERT Solutions for Class 6, CBSE Revision Notes, NCERT Practice Quiz MCQs, Class 10 Maths NCERT Solutions, School Learners',
  hi: {
    title: 'NCERT समाधान कक्षा 6 से 10 | सभी विषय 2026-27',
    description:
      'CBSE कक्षा 6, 7, 8, 9 और 10 के सभी विषयों के स्टेप-बाय-स्टेप NCERT समाधान, नोट्स, सारांश और MCQ क्विज़ हिंदी व अंग्रेज़ी माध्यम में।',
    focusKeyword: 'NCERT समाधान कक्षा 6 से 10'
  },
  changefreq: 'daily',
  priority: '1.0'
});

const resourceMeta = [
  {
    id: 'solutions',
    title: 'NCERT Solutions for Class 6 to 10 | Subject Wise 2026-27',
    description:
      'Browse free NCERT Solutions for Classes 6, 7, 8, 9 & 10 across Maths, Science, Social Science, English & Hindi in English and Hindi Medium.',
    focusKeyword: 'NCERT Solutions Class 6 to 10',
    keywords: 'NCERT Solutions Class 6 to 10, CBSE Textbook Solutions, Step by Step NCERT Q&A',
    hi: {
      title: 'NCERT समाधान कक्षा 6 से 10 | विषय-वार 2026-27',
      description: 'कक्षा 6 से 10 के गणित, विज्ञान, सामाजिक विज्ञान, अंग्रेज़ी और हिंदी के स्टेप-बाय-स्टेप NCERT समाधान।',
      focusKeyword: 'NCERT समाधान कक्षा 6 से 10'
    }
  },
  {
    id: 'notes',
    title: 'CBSE Revision Notes & Summary (Class 6 to 10) 2026-27',
    description:
      'Illustrated chapter revision notes, English & Hindi chapter summaries, definitions, and key CBSE formulas for Class 6 to 10 exam prep.',
    focusKeyword: 'CBSE Revision Notes Class 6 to 10',
    keywords: 'CBSE Revision Notes Class 6 to 10, Chapter Summary Class 6 to 10, Formula Sheets',
    hi: {
      title: 'CBSE रिवीजन नोट्स व पाठ सारांश (कक्षा 6–10) 2026-27',
      description: 'कक्षा 6 से 10 परीक्षा की तेज़ तैयारी के लिए चित्र सहित अध्याय नोट्स, सारांश और मुख्य सूत्र।',
      focusKeyword: 'CBSE रिवीजन नोट्स कक्षा 6 से 10'
    }
  },
  {
    id: 'quiz',
    title: 'NCERT Practice MCQs & Chapter Quizzes (Class 6 to 10)',
    description:
      'Practice CBSE-pattern NCERT chapter MCQs with instant scoring and detailed explanations for Classes 6, 7, 8, 9, and 10.',
    focusKeyword: 'NCERT MCQ Quiz Class 6 to 10',
    keywords: 'NCERT MCQ Quiz Class 6 to 10, CBSE Objective Questions, Chapter Practice Test',
    hi: {
      title: 'NCERT अभ्यास MCQ क्विज़ (कक्षा 6 से 10) 2026-27',
      description: 'कक्षा 6 से 10 के सभी अध्यायों के CBSE पैटर्न MCQ प्रश्न और तुरंत व्याख्या देखें।',
      focusKeyword: 'NCERT MCQ क्विज़ कक्षा 6 से 10'
    }
  },
  {
    id: 'print',
    title: 'Printable NCERT Solutions PDF (Class 6 to 10) | Free',
    description:
      'Save or print clean step-by-step NCERT Solutions, chapter summaries, and revision notes as PDF for Classes 6 to 10.',
    focusKeyword: 'NCERT Solutions PDF Class 6 to 10',
    keywords: 'NCERT Solutions PDF Class 6 to 10, Printable CBSE Study Sheets',
    hi: {
      title: 'प्रिंटेबल NCERT समाधान PDF (कक्षा 6 से 10) | निःशुल्क',
      description: 'कक्षा 6 से 10 के NCERT प्रश्न-उत्तर और नोट्स को ऑफलाइन पढ़ाई के लिए साफ़ PDF के रूप में सेव करें।',
      focusKeyword: 'NCERT समाधान PDF कक्षा 6 से 10'
    }
  }
];

for (const res of resourceMeta) {
  addRoute(`/resource/${res.id}`, {
    title: res.title,
    description: res.description,
    focusKeyword: res.focusKeyword,
    keywords: res.keywords,
    hi: res.hi,
    changefreq: 'weekly',
    priority: '0.8'
  });
}

addRoute('/sitemap', {
  title: 'HTML Sitemap — All NCERT Class 6 to 10 Pages | School Learners',
  description:
    'Complete directory of all Class 6, 7, 8, 9 & 10 NCERT Solutions, chapter revision notes, English/Hindi summaries, and practice MCQ quizzes.',
  focusKeyword: 'NCERT Solutions Class 6 to 10 Sitemap',
  keywords: 'School Learners Sitemap, NCERT Class 6 to 10 Chapter Index',
  hi: {
    title: 'साइटमैप — कक्षा 6 से 10 सभी NCERT अध्याय | School Learners',
    description: 'कक्षा 6 से 10 के सभी विषयों और अध्यायों के NCERT समाधान, नोट्स, सारांश और MCQ क्विज़ की पूरी सूची।',
    focusKeyword: 'NCERT समाधान साइटमैप'
  },
  changefreq: 'weekly',
  priority: '0.8'
});

const staticPages = [
  {
    path: '/doubts',
    title: 'Ask a Doubt — Class 6 to 10 CBSE Student Q&A | School Learners',
    description:
      'Ask your Class 6 to 10 NCERT homework doubts and read verified student & teacher Q&A answers in English and Hindi Medium.',
    focusKeyword: 'Ask a Doubt Class 6 to 10 CBSE',
    hi: {
      title: 'अपना प्रश्न पूछें — कक्षा 6 से 10 छात्र Q&A | School Learners',
      description: 'कक्षा 6 से 10 के NCERT प्रश्न और डाउट्स पूछें तथा छात्रों और शिक्षकों के सटीक उत्तर हिंदी व अंग्रेज़ी में पढ़ें।',
      focusKeyword: 'कक्षा 6 से 10 छात्र प्रश्न उत्तर Q&A'
    }
  },
  {
    path: '/about',
    title: 'About School Learners — Free CBSE & NCERT Portal',
    description:
      'About School Learners — a free CBSE & NCERT study portal offering Class 6 to 10 textbook solutions, notes, summaries & MCQs in English and Hindi.',
    focusKeyword: 'About School Learners',
    hi: {
      title: 'School Learners के बारे में — CBSE एवं NCERT पोर्टल',
      description: 'School Learners के बारे में जानें — कक्षा 6 से 10 के छात्रों के लिए निःशुल्क हिंदी और अंग्रेज़ी माध्यम स्टडी पोर्टल।',
      focusKeyword: 'School Learners के बारे में'
    }
  },
  {
    path: '/contact',
    title: 'Contact School Learners — CBSE Study Support & Help',
    description:
      'Contact School Learners at schoollearners07@gmail.com for NCERT chapter requests, feedback, bug reports, or Class 6 to 10 study support.',
    focusKeyword: 'Contact School Learners',
    hi: {
      title: 'School Learners से संपर्क करें — सहायता और सुझाव',
      description: 'NCERT अध्याय सुझाव या सहायता के लिए schoollearners07@gmail.com पर School Learners से संपर्क करें।',
      focusKeyword: 'School Learners से संपर्क करें'
    }
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy — School Learners (CBSE Study Portal)',
    description:
      'Read the Privacy Policy — School Learners (schoollearners.in) covering zero login, local study progress storage, cookies, and student safety.',
    focusKeyword: 'Privacy Policy School Learners',
    hi: {
      title: 'गोपनीयता नीति — School Learners (CBSE अध्ययन पोर्टल)',
      description: 'गोपनीयता नीति School Learners (schoollearners.in) — शून्य लॉगिन, लोकल स्टोरेज, कुकीज़ और छात्र सुरक्षा जानकारी पढ़ें।',
      focusKeyword: 'गोपनीयता नीति School Learners'
    }
  }
];

for (const pg of staticPages) {
  addRoute(pg.path, {
    title: pg.title,
    description: pg.description,
    focusKeyword: pg.focusKeyword,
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
    title: `NCERT Solutions for ${cls.name} | All Subjects 2026-27`,
    description: `NCERT Solutions for ${cls.name} (${subjListEn}) offer clear, step-by-step textbook answers, revision notes, summaries & MCQs for 2026-27 exams.`,
    focusKeyword: `NCERT Solutions for ${cls.name}`,
    keywords: `NCERT Solutions for ${cls.name}, NCERT Solutions ${cls.name}, ${cls.name} All Subjects NCERT, ${cls.name} CBSE Notes`,
    hi: {
      title: `NCERT समाधान ${hiCls.name} | सभी विषय 2026-27`,
      description: `${hiCls.name} (${subjListHi}) के लिए स्टेप-बाय-स्टेप NCERT समाधान, नोट्स, सारांश और MCQ क्विज़ हिंदी माध्यम में।`,
      focusKeyword: `NCERT समाधान ${hiCls.name}`
    },
    changefreq: 'weekly',
    priority: '0.9'
  });

  if (cls.id === '10') {
    addRoute('/class/10/pyq', {
      title: 'CBSE Class 10 Previous Year Question Papers (2022–2026) PDF',
      description:
        'Download official CBSE Class 10 Previous Year Question Papers (2022–2026 Main Board, Second Board & Compartment) for Maths, Science, SST, English & Hindi.',
      focusKeyword: 'CBSE Class 10 Previous Year Question Papers',
      keywords:
        'CBSE Class 10 Previous Year Question Papers, Class 10 Board Question Paper PDF, CBSE 2026 2025 2024 2023 Class 10 PYQs',
      hi: {
        title: 'CBSE कक्षा 10 पिछले वर्षों के प्रश्न पत्र (2022–2026) PDF',
        description:
          'CBSE कक्षा 10 के पिछले वर्षों (2022–2026 मुख्य बोर्ड और कम्पार्टमेंट) के आधिकारिक प्रश्न-पत्र PDF व ZIP डाउनलोड करें।',
        focusKeyword: 'कक्षा 10 पिछले वर्षों के प्रश्न पत्र'
      },
      changefreq: 'weekly',
      priority: '0.9'
    });
  }

  for (const subj of cls.subjects) {
    const hiSubj = localizeSubject(cls.id, subj, 'hi');
    const bookShort = cleanBookName(subj.book);
    const rawHiBook = cleanBookName(hiSubj.book)
      .replace(/^जिज्ञासा:\s*NCERT.*$/i, 'जिज्ञासा')
      .replace(/^पूर्वी:\s*NCERT.*$/i, 'पूर्वी')
      .replace(/^समाज का अध्ययन:\s*/i, '')
      .replace(/\s*:\s*NCERT.*$/i, '')
      .replace(/\s*व\s*.*$/, '')
      .trim();
    const hiBookShort = /[\u0900-\u097F]/.test(rawHiBook) ? rawHiBook : 'सभी अध्याय';

    const subjFirstImage =
      subj.chapters.map((c) => (c.notes?.sections || []).find((s) => s.image?.src)?.image?.src).find(Boolean) || null;
    const isSumm = subj.id === 'english' || subj.id === 'hindi';
    const hasDistinctBook = bookShort && !bookShort.toLowerCase().includes(subj.name.toLowerCase());
    const subjTitle = pickBestTitle([
      ...(hasDistinctBook
        ? [
            `NCERT Solutions for ${cls.name} ${subj.name} | ${bookShort} 2026-27`,
            `NCERT Solutions for ${cls.name} ${subj.name} | ${bookShort}`
          ]
        : []),
      `NCERT Solutions for ${cls.name} ${subj.name} | All Chapters 2026-27`,
      `NCERT Solutions for ${cls.name} ${subj.name} | 2026-27`
    ], 62);
    const hiSubjTitle = pickBestTitle([
      `NCERT समाधान ${hiCls.name} ${hiSubj.name} | ${hiBookShort} 2026-27`,
      `NCERT समाधान ${hiCls.name} ${hiSubj.name} | सभी अध्याय 2026-27`,
      `NCERT समाधान ${hiCls.name} ${hiSubj.name} | 2026-27`
    ], 62);

    addRoute(`/class/${cls.id}/${subj.id}`, {
      title: subjTitle,
      description: isSumm
        ? `NCERT Solutions for ${cls.name} ${subj.name}${bookShort ? ` (${bookShort})` : ''} offer clear answers to all ${subj.chapters.length} chapters, summaries & MCQs for 2026-27.`
        : `NCERT Solutions for ${cls.name} ${subj.name}${bookShort ? ` (${bookShort})` : ''} offer step-by-step answers to all ${subj.chapters.length} chapters, notes & MCQs for 2026-27.`,
      focusKeyword: `NCERT Solutions for ${cls.name} ${subj.name}`,
      keywords: isSumm
        ? `NCERT Solutions for ${cls.name} ${subj.name}, ${cls.name} ${subj.name} NCERT Solutions, ${cls.name} ${subj.name} Summary, ${bookShort || subj.book}`
        : `NCERT Solutions for ${cls.name} ${subj.name}, ${cls.name} ${subj.name} NCERT Solutions, ${bookShort || subj.book}, ${cls.name} ${subj.name} Notes`,
      ...(subjFirstImage ? { ogImage: `${SITE_URL}${subjFirstImage}` } : {}),
      hi: {
        title: hiSubjTitle,
        description: isSumm
          ? `${hiCls.name} ${hiSubj.name} (${hiSubj.book}) के सभी ${subj.chapters.length} पाठों के NCERT प्रश्न-उत्तर, सारांश और क्विज़ हिंदी माध्यम में।`
          : `${hiCls.name} ${hiSubj.name} (${hiSubj.book}) के सभी ${subj.chapters.length} अध्यायों के NCERT प्रश्न-उत्तर, नोट्स और क्विज़ हिंदी माध्यम में।`,
        focusKeyword: `NCERT समाधान ${hiCls.name} ${hiSubj.name}`
      },
      changefreq: 'weekly',
      priority: '0.85'
    });

    const shortSubj = shortSubjectName(subj);
    for (const ch of subj.chapters) {
      const firstImage = (ch.notes?.sections || []).find((s) => s.image?.src)?.image?.src || subjFirstImage || null;
      const qCount = (ch.questions || []).length;
      const quizCount = (ch.quiz || []).length;
      const hiCh = localizeChapter(cls.id, subj.id, ch, 'hi');
      const hiChTitle = hiCh.isTranslated ? hiCh.title : ch.title;
      const hiChClean = cleanChapterForTitle(hiChTitle);
      const hiChSummary = hiCh.isTranslated ? hiCh.summary : hiSubj.description;
      const cleanCh = cleanChapterForTitle(ch.title);

      const solTitle = pickBestTitle([
        `NCERT Solutions for ${cls.name} ${subj.name} Ch ${ch.number}: ${ch.title}`,
        `NCERT Solutions for ${cls.name} ${subj.name} Ch ${ch.number}: ${cleanCh}`,
        `NCERT Solutions ${cls.name} ${shortSubj} Ch ${ch.number}: ${cleanCh}`,
        `NCERT ${cls.name} ${shortSubj} Ch ${ch.number}: ${cleanCh}`,
        `${cls.name} ${shortSubj} Ch ${ch.number} NCERT: ${cleanCh}`,
        `NCERT Solutions for ${cls.name} ${shortSubj} Ch ${ch.number}`
      ], 64);

      const hiSolTitle = pickBestTitle([
        `NCERT समाधान ${hiCls.name} ${hiSubj.name} पाठ ${ch.number}: ${hiChTitle}`,
        `NCERT समाधान ${hiCls.name} ${hiSubj.name} पाठ ${ch.number}: ${hiChClean}`,
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number}: ${hiChClean}`,
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} NCERT समाधान`
      ], 64);

      addRoute(`/class/${cls.id}/${subj.id}/${ch.id}`, {
        title: solTitle,
        description: `NCERT Solutions for ${cls.name} ${subj.name} Chapter ${ch.number} (${cleanCh}) with ${qCount} solved Q&As${isSumm ? ', summary' : ch.notes ? ', notes' : ''}${quizCount ? ' & MCQs' : ''}: ${ch.summary}`,
        focusKeyword: `${cls.name} ${subj.name} Ch ${ch.number} NCERT Solutions`,
        keywords: `NCERT Solutions for ${cls.name} ${subj.name} Chapter ${ch.number}, ${cls.name} ${subj.name} Ch ${ch.number} NCERT Solutions, ${cleanCh} Question Answers`,
        ...(firstImage ? { ogImage: `${SITE_URL}${firstImage}` } : {}),
        hi: {
          title: hiSolTitle,
          description: `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChClean}) के ${qCount} हल किए गए NCERT प्रश्न-उत्तर: ${hiChSummary}`,
          focusKeyword: `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} NCERT समाधान`
        },
        changefreq: 'weekly',
        priority: '0.8'
      });

      const notesSlug = isSumm ? 'summary' : 'notes';
      const tabWord = isSumm ? 'Summary' : 'Notes';
      const notesTitle = pickBestTitle([
        `${cls.name} ${subj.name} Ch ${ch.number} ${tabWord}: ${ch.title}`,
        `${cls.name} ${subj.name} Ch ${ch.number} ${tabWord}: ${cleanCh}`,
        `${cls.name} ${shortSubj} Ch ${ch.number} ${tabWord}: ${cleanCh}`,
        `${cls.name} ${shortSubj} Chapter ${ch.number} ${tabWord}`
      ], 64);
      const hiNotesTitle = pickBestTitle([
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}: ${hiChTitle}`,
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}: ${hiChClean}`,
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}`
      ], 64);

      addRoute(`/class/${cls.id}/${subj.id}/${ch.id}/${notesSlug}`, {
        title: notesTitle,
        description: isSumm
          ? `${cls.name} ${subj.name} Chapter ${ch.number} (${cleanCh}) Summary with key themes, author & character facts: ${ch.summary}`
          : `${cls.name} ${subj.name} Chapter ${ch.number} (${cleanCh}) Revision Notes, key definitions & formulas: ${ch.summary}`,
        focusKeyword: `${cls.name} ${subj.name} Ch ${ch.number} ${tabWord}`,
        keywords: isSumm
          ? `${cleanCh} Class ${cls.id} Summary, ${cls.name} ${subj.name} Chapter ${ch.number} Summary, ${bookShort || subj.book} Summary`
          : `${cleanCh} Class ${cls.id} Notes, ${cls.name} ${subj.name} Chapter ${ch.number} Notes, CBSE Revision Notes`,
        ...(firstImage ? { ogImage: `${SITE_URL}${firstImage}` } : {}),
        hi: {
          title: hiNotesTitle,
          description: isSumm
            ? `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChClean}) का संपूर्ण सारांश, मुख्य बिंदु और लेखक परिचय।`
            : `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChClean}) के चित्र सहित रिवीजन नोट्स, मुख्य बिंदु और सारांश।`,
          focusKeyword: `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}`
        },
        changefreq: 'weekly',
        priority: ch.notes ? '0.85' : '0.6'
      });

      const quizTitle = pickBestTitle([
        `${cls.name} ${subj.name} Ch ${ch.number} MCQ Quiz: ${ch.title}`,
        `${cls.name} ${subj.name} Ch ${ch.number} MCQ Quiz: ${cleanCh}`,
        `${cls.name} ${shortSubj} Ch ${ch.number} MCQ Quiz: ${cleanCh}`,
        `${cls.name} ${shortSubj} Chapter ${ch.number} MCQ Quiz`
      ], 64);
      const hiQuizTitle = pickBestTitle([
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} MCQ क्विज़: ${hiChTitle}`,
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} MCQ क्विज़: ${hiChClean}`,
        `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} MCQ क्विज़`
      ], 64);

      addRoute(`/class/${cls.id}/${subj.id}/${ch.id}/quiz`, {
        title: quizTitle,
        description: `Practice ${quizCount > 0 ? `${quizCount} ` : ''}CBSE-pattern MCQs with instant answers and explanations for ${cls.name} ${subj.name} Chapter ${ch.number}: ${cleanCh}.`,
        focusKeyword: `${cls.name} ${subj.name} Ch ${ch.number} MCQ Quiz`,
        keywords: `${cleanCh} MCQ Quiz, ${cls.name} ${subj.name} Chapter ${ch.number} Quiz, NCERT Objective Questions ${cleanCh}`,
        ...(firstImage ? { ogImage: `${SITE_URL}${firstImage}` } : {}),
        hi: {
          title: hiQuizTitle,
          description: `${hiCls.name} ${hiSubj.name} अध्याय ${ch.number} (${hiChClean}) के ${quizCount > 0 ? `${quizCount} ` : ''}महत्वपूर्ण MCQ प्रश्नों का अभ्यास और तुरंत उत्तर देखें।`,
          focusKeyword: `${hiCls.name} ${hiSubj.name} पाठ ${ch.number} MCQ क्विज़`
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
  'Content-Signal: search=yes, ai-input=yes, ai-train=no',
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
