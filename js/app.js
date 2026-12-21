import {
  getDatasetStats,
  getCachedCatalog,
  ensureCatalogLoaded,
  getCachedChapter,
  ensureChapterLoaded,
  getInitialDoubtsPayload,
  searchRemote,
  localizeClass,
  localizeSubject
} from './data/loader.js?v=46';

let class10PyqModule = null;
let class10PyqPromise = null;

function getCachedClass10Pyq() {
  return class10PyqModule;
}

function ensureClass10PyqLoaded() {
  if (class10PyqModule) return Promise.resolve(class10PyqModule);
  if (!class10PyqPromise) {
    class10PyqPromise = import('./data/class10-pyq.js?v=43').then((mod) => {
      class10PyqModule = mod;
      return mod;
    });
  }
  return class10PyqPromise;
}

function getCatalogClasses() {
  return getCachedCatalog(state.medium)?.classes || [];
}

function getCatalogClassById(classId) {
  return getCatalogClasses().find((c) => c.id === String(classId)) || null;
}

function getCatalogSubjectById(classId, subjectId) {
  return getCatalogClassById(classId)?.subjects.find((s) => s.id === subjectId) || null;
}

function getFeaturedChapters() {
  return getCachedCatalog(state.medium)?.featured || [];
}

function localizeCatalogChapter(classId, subjectId, ch) {
  return ch;
}

const STORAGE_KEYS = {
  theme: 'sl_theme_v1',
  medium: 'sl_medium_v1',
  completed: 'sl_completed_chapters_v1',
  bookmarks: 'sl_bookmarked_questions_v1',
  adminSeo: 'sl_admin_seo_v1'
};

function getResourceTopics() {
  const hi = state.medium === 'hi';
  return {
    solutions: {
      id: 'solutions',
      title: hi ? 'NCERT समाधान' : 'NCERT Solutions',
      icon: '📘',
      tab: 'solutions',
      buttonSuffix: hi ? 'NCERT समाधान' : 'NCERT Solutions',
      subtitle: hi
        ? 'अपनी कक्षा (कक्षा 10 से 6) चुनें और किसी भी विषय के चरणबद्ध NCERT अभ्यास और पाठ-गत प्रश्न-उत्तर पढ़ें।'
        : 'Select your class (Class 10 to 6) and choose any subject to read step-by-step NCERT exercise & in-text solutions.'
    },
    notes: {
      id: 'notes',
      title: hi ? 'रिवीजन नोट्स और सूत्र' : 'Revision Notes & Formulas',
      icon: '📝',
      tab: 'notes',
      buttonSuffix: hi ? 'नोट्स व सूत्र' : 'Notes & Formulas',
      subtitle: hi
        ? 'अध्याय सारांश, प्रमुख अवधारणाओं और सूत्र शीट के लिए कक्षा 10 से 6 में से कोई भी विषय चुनें।'
        : 'Select your class (Class 10 to 6) and choose any subject for chapter summaries, key concepts, and formula sheets.'
    },
    quiz: {
      id: 'quiz',
      title: hi ? 'अभ्यास MCQ और क्विज़' : 'Practice MCQs & Quizzes',
      icon: '🎯',
      tab: 'quiz',
      buttonSuffix: hi ? 'अभ्यास क्विज़' : 'Practice Quiz',
      subtitle: hi
        ? 'CBSE पैटर्न के बहुविकल्पीय प्रश्नों (MCQ) और तुरंत उत्तरों से अपनी तैयारी परखें।'
        : 'Select your class (Class 10 to 6) and choose any subject to test yourself with CBSE-pattern MCQs and instant answers.'
    },
    print: {
      id: 'print',
      title: hi ? 'प्रिंटेबल स्टडी शीट' : 'Printable Study Sheets',
      icon: '🖨️',
      tab: 'solutions',
      buttonSuffix: hi ? 'स्टडी शीट' : 'Study Sheets',
      subtitle: hi
        ? 'किसी भी अध्याय के संपूर्ण प्रश्न-उत्तर को एक क्लिक में साफ PDF स्टडी शीट के रूप में सेव या प्रिंट करें।'
        : 'Save or print any chapter’s complete Q&A solutions as a clean step-by-step PDF study sheet.'
    }
  };
}

// Server-backed search uses /api/search

const state = {
  theme: loadJSON(STORAGE_KEYS.theme, 'light'),
  medium: loadJSON(STORAGE_KEYS.medium, 'en') === 'hi' ? 'hi' : 'en',
  completedChapters: new Set(loadJSON(STORAGE_KEYS.completed, [])),
  bookmarkedQuestions: loadJSON(STORAGE_KEYS.bookmarks, []),
  activeTab: 'solutions',
  activeQuestionId: null,
  explorerClassId: '10',
  openSolutions: new Set(),
  openPoints: new Set(),
  autoOpenedChapters: new Set(),
  searchFilterClass: 'all',
  quizAnswers: {},
  adminSeoEnabled: Boolean(loadJSON(STORAGE_KEYS.adminSeo, false)),
  seoRoutesCache: null,
  currentSeo: null,
  adminFilterQuery: '',
  adminFilterClass: 'all',
  adminFilterType: 'all',
  adminFilterMedium: 'en',
  adminBarExpanded: false,
  pyqExamId: '2026-main',
  pyqCoreOnly: false,
  pyqSearchQuery: '',
  doubtsList: null,
  doubtDetailsMap: new Map(),
  chapterDoubtsMap: new Map(),
  doubtFilterClass: 'all',
  doubtSearchQuery: ''
};

(function hydrateInitialDoubts() {
  const init = getInitialDoubtsPayload();
  if (!init) return;
  if (init.type === 'doubts' && Array.isArray(init.doubts)) {
    state.doubtsList = init.doubts;
  } else if (init.type === 'doubt-detail' && init.doubt) {
    state.doubtDetailsMap.set(init.doubt.slug, init.doubt);
    state.doubtDetailsMap.set(String(init.doubt.id), init.doubt);
  } else if (init.type === 'chapter' && Array.isArray(init.chapterDoubts) && init.key) {
    const chKey = init.key.split(':').slice(1).join(':');
    if (chKey) state.chapterDoubtsMap.set(chKey, init.chapterDoubts);
  }
})();

function tx(en, hi) {
  return state.medium === 'hi' ? hi : en;
}

function isDirectAnswerSubject(subj) {
  return Boolean(subj && ['science', 'social', 'history', 'geography', 'civics', 'economics'].includes(subj.id));
}

function isSummarySubject(subjOrId) {
  const id = typeof subjOrId === 'string' ? subjOrId : subjOrId?.id;
  return id === 'english' || id === 'hindi';
}

function chapterNotesSlug(subjOrId) {
  return isSummarySubject(subjOrId) ? 'summary' : 'notes';
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeMultiline(str) {
  return escapeHtml(str)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
}

function chapterKey(classId, subjectId, chapterId) {
  return `${classId}/${subjectId}/${chapterId}`;
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  saveJSON(STORAGE_KEYS.theme, state.theme);
}

function updateStaticChromeLanguage() {
  const hi = state.medium === 'hi';
  document.documentElement.lang = hi ? 'hi' : 'en';

  document.querySelectorAll('#mediumSwitch .medium-opt').forEach((btn) => {
    const active = btn.dataset.medium === state.medium;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const brandTag = document.getElementById('brandTag');
  if (brandTag) brandTag.textContent = hi ? 'NCERT समाधान • कक्षा 6–10' : 'NCERT Solutions • Class 6–10';

  document.querySelectorAll('.header-nav .nav-pill').forEach((link) => {
    const id = link.dataset.class;
    link.textContent = hi ? `कक्षा ${id}` : `Class ${id}`;
  });

  const searchLabel = document.getElementById('searchBtnLabel');
  if (searchLabel) searchLabel.textContent = hi ? 'खोजें' : 'Search';

  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.placeholder = hi
      ? 'कक्षा 6–10 के अध्याय, सूत्र या प्रश्न खोजें (जैसे पृथ्वी, त्रिकोणमिति, ओम का नियम)...'
      : "Search Class 6–10 chapters, formulas, topics (e.g., Pythagoras, Photosynthesis, Ohm's Law)...";
  }

  document.querySelectorAll('#searchClassFilters .filter-chip').forEach((chip) => {
    const f = chip.dataset.filter;
    chip.textContent = f === 'all' ? (hi ? 'सभी कक्षाएं' : 'All Classes') : hi ? `कक्षा ${f}` : `Class ${f}`;
  });

  const closeSearchBtn = document.getElementById('closeSearchBtn');
  if (closeSearchBtn) closeSearchBtn.textContent = hi ? 'बंद करें' : 'Esc';

  const bookmarksTitle = document.getElementById('bookmarksModalTitle');
  if (bookmarksTitle) bookmarksTitle.textContent = hi ? 'मेरा स्टडी कॉर्नर' : 'My Study Corner';

  const closeBookmarksBtn = document.getElementById('closeBookmarksBtn');
  if (closeBookmarksBtn) closeBookmarksBtn.textContent = hi ? 'बंद करें' : 'Close';

  const footerContent = document.getElementById('footerContent');
  if (footerContent) {
    footerContent.innerHTML = hi
      ? `
        <div class="footer-brand">
          <div class="brand-name">School Learners</div>
          <p>कक्षा 6 से 10 तक के विद्यार्थियों के लिए स्पष्ट चरणबद्ध NCERT समाधान, अध्याय सारांश, प्रमुख सूत्र और अभ्यास क्विज़। स्व-अध्ययन व बोर्ड परीक्षा की तैयारी के लिए निर्मित।</p>
        </div>
        <div class="footer-links">
          <h3>कक्षाएं</h3>
          <ul>
            <li><a href="/class/6">कक्षा 6 NCERT समाधान</a></li>
            <li><a href="/class/7">कक्षा 7 NCERT समाधान</a></li>
            <li><a href="/class/8">कक्षा 8 NCERT समाधान</a></li>
            <li><a href="/class/9">कक्षा 9 NCERT समाधान</a></li>
            <li><a href="/class/10">कक्षा 10 NCERT समाधान</a></li>
            <li><a href="/class/10/pyq">कक्षा 10 पिछले वर्षों के पेपर (PYQs)</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h3>प्रमुख विषय</h3>
          <ul>
            <li><a href="/class/10/maths">कक्षा 10 गणित</a></li>
            <li><a href="/class/10/science">कक्षा 10 विज्ञान</a></li>
            <li><a href="/class/9/maths">कक्षा 9 गणित</a></li>
            <li><a href="/class/8/science">कक्षा 8 विज्ञान</a></li>
            <li><a href="/class/6/social">कक्षा 6 सामाजिक विज्ञान</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h3>जानकारी व सहायता</h3>
          <ul>
            <li><a href="/doubts">अपना प्रश्न पूछें (Q&amp;A)</a></li>
            <li><a href="/about">हमारे बारे में (About Us)</a></li>
            <li><a href="/contact">संपर्क करें (Contact Us)</a></li>
            <li><a href="/privacy-policy">गोपनीयता नीति (Privacy Policy)</a></li>
            <li><a href="/sitemap">HTML साइटमैप (सभी अध्याय)</a></li>
            <li><a href="/admin/seo">SEO Admin</a></li>
          </ul>
        </div>
      `
      : `
        <div class="footer-brand">
          <div class="brand-name">School Learners</div>
          <p>Clear, step-by-step NCERT Solutions, chapter summaries, key formulas, and practice quizzes for Classes 6 to 10. Built for focused self-study and exam preparation.</p>
        </div>
        <div class="footer-links">
          <h3>Classes</h3>
          <ul>
            <li><a href="/class/6">Class 6 NCERT Solutions</a></li>
            <li><a href="/class/7">Class 7 NCERT Solutions</a></li>
            <li><a href="/class/8">Class 8 NCERT Solutions</a></li>
            <li><a href="/class/9">Class 9 NCERT Solutions</a></li>
            <li><a href="/class/10">Class 10 NCERT Solutions</a></li>
            <li><a href="/class/10/pyq">Class 10 Previous Year Papers</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h3>Core Subjects</h3>
          <ul>
            <li><a href="/class/10/maths">Class 10 Mathematics</a></li>
            <li><a href="/class/10/science">Class 10 Science</a></li>
            <li><a href="/class/9/maths">Class 9 Mathematics</a></li>
            <li><a href="/class/8/science">Class 8 Science</a></li>
            <li><a href="/class/6/social">Class 6 Social Science</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h3>About &amp; Support</h3>
          <ul>
            <li><a href="/doubts">Ask a Doubt (Q&amp;A)</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/sitemap">HTML Sitemap</a></li>
            <li><a href="/admin/seo">SEO Admin</a></li>
          </ul>
        </div>
      `;
  }

  const footerBottom = document.getElementById('footerBottom');
  if (footerBottom) {
    footerBottom.innerHTML = hi
      ? `
        <span>© 2026 School Learners • NCERT / CBSE पाठ्यक्रम के अनुरूप निःशुल्क अध्ययन पोर्टल।</span>
        <span>schoollearners.in</span>
      `
      : `
        <span>© 2026 School Learners • Educational study resource aligned with NCERT / CBSE syllabus.</span>
        <span>schoollearners.in</span>
      `;
  }
}

function applyMedium(medium, shouldRender = true) {
  state.medium = medium === 'hi' ? 'hi' : 'en';
  saveJSON(STORAGE_KEYS.medium, state.medium);
  document.cookie = `sl_medium=${state.medium}; path=/; max-age=31536000; SameSite=Lax`;
  updateStaticChromeLanguage();
  if (shouldRender) {
    render();
    const searchModal = document.getElementById('searchModal');
    if (searchModal && !searchModal.hidden) {
      const input = document.getElementById('globalSearchInput');
      renderSearchResults(input ? input.value : '');
    }
  }
}

function updateBookmarkBadge() {
  const el = document.getElementById('bookmarkCount');
  if (el) el.textContent = String(state.bookmarkedQuestions.length);
}

function updateHeaderNavActive(activeClassId) {
  document.querySelectorAll('.header-nav .nav-pill').forEach((link) => {
    link.classList.toggle('active', link.dataset.class === activeClassId);
  });
}

const SITE_ORIGIN = 'https://schoollearners.in';

function setMetaTag(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
}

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

function trimTitleClean(str, maxLen = 64) {
  const clean = String(str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  let out = (lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-–—&\s(]+$/, '').trim();
  const openCount = (out.match(/\(/g) || []).length;
  const closeCount = (out.match(/\)/g) || []).length;
  if (openCount > closeCount) {
    out = out.replace(/\s*\([^)]*$/, '').trim();
  }
  return out;
}

function pickBestTitle(candidates, maxLen = 64) {
  for (const c of candidates) {
    const clean = String(c || '').replace(/\s+/g, ' ').trim();
    if (clean && clean.length <= maxLen) return clean;
  }
  return trimTitleClean(candidates[candidates.length - 1], maxLen);
}

function buildSubjectFaqs(cls, subj, totalQuestions, totalQuizzes) {
  const chCount = (subj.chapters || []).length;
  const isSumm = isSummarySubject(subj);
  if (state.medium === 'hi') {
    return [
      {
        question: `${cls.name} ${subj.name} की नवीनतम NCERT पाठ्यपुस्तक कौन सी है?`,
        answer: `CBSE ${cls.name} ${subj.name} के लिए नवीनतम NCERT पाठ्यपुस्तक "${subj.book}" है, जिसमें कुल ${chCount} अध्याय शामिल हैं।`
      },
      {
        question: `क्या ${cls.name} ${subj.name} के सभी ${chCount} अध्यायों के NCERT समाधान यहाँ निःशुल्क हैं?`,
        answer: `हाँ, School Learners पर ${cls.name} ${subj.name} के सभी ${chCount} अध्यायों के ${totalQuestions}+ स्टेप-बाय-स्टेप NCERT प्रश्न-उत्तर बिल्कुल मुफ्त उपलब्ध हैं।`
      },
      {
        question: isSumm
          ? `क्या ${cls.name} ${subj.name} के सभी पाठों का सारांश (Summary) और MCQ क्विज़ हिंदी व अंग्रेज़ी दोनों माध्यम में मिलते हैं?`
          : `क्या ${cls.name} ${subj.name} के नोट्स और MCQ क्विज़ हिंदी व अंग्रेज़ी दोनों माध्यम में मिलते हैं?`,
        answer: isSumm
          ? `जी हाँ, विद्यार्थी ऊपर दिए गए EN/हिं स्विच बटन से तुरंत भाषा बदलकर प्रत्येक पाठ का सारांश (Summary) और ${totalQuizzes > 0 ? `${totalQuizzes}+ ` : ''}अभ्यास MCQ क्विज़ पढ़ सकते हैं।`
          : `जी हाँ, विद्यार्थी ऊपर दिए गए EN/हिं स्विच बटन से तुरंत भाषा बदलकर अध्याय नोट्स और ${totalQuizzes > 0 ? `${totalQuizzes}+ ` : ''}अभ्यास MCQ क्विज़ पढ़ सकते हैं।`
      },
      {
        question: `${cls.name} ${subj.name} परीक्षा की तैयारी सबसे अच्छे तरीके से कैसे करें?`,
        answer: isSumm
          ? `प्रत्येक पाठ के NCERT प्रश्न-उत्तर हल करने के बाद मुख्य सारांश (Summary), लेखक व पात्रों के मुख्य बिंदु दोहराएँ और अंत में अध्याय-वार MCQ क्विज़ का अभ्यास करें।`
          : `प्रत्येक अध्याय के NCERT प्रश्न-उत्तर हल करने के बाद संक्षिप्त रिवीजन नोट्स दोहराएँ और अंत में अध्याय-वार MCQ क्विज़ का अभ्यास करें।`
      }
    ];
  }
  return [
    {
      question: `Which is the latest NCERT textbook for ${cls.name} ${subj.name}?`,
      answer: `The latest CBSE-prescribed textbook for ${cls.name} ${subj.name} is ${subj.book}, covering ${chCount} chapters.`
    },
    {
      question: `Are NCERT Solutions for all ${chCount} chapters of ${cls.name} ${subj.name} free on School Learners?`,
      answer: `Yes, all ${chCount} chapters of ${cls.name} ${subj.name} with ${totalQuestions}+ step-by-step solved exercise and in-text questions are 100% free with no login required.`
    },
    {
      question: isSumm
        ? `Do you also provide ${cls.name} ${subj.name} Chapter Summaries and Practice MCQs?`
        : `Do you also provide ${cls.name} ${subj.name} Revision Notes and Practice MCQs?`,
      answer: isSumm
        ? `Yes, every chapter includes a crisp chapter summary, key themes & author facts${totalQuizzes > 0 ? `, and ${totalQuizzes}+ CBSE-pattern practice MCQs with instant explanations` : ', and chapter practice exercises'}.`
        : `Yes, every chapter includes quick revision notes, key concepts/formulas${totalQuizzes > 0 ? `, and ${totalQuizzes}+ CBSE-pattern practice MCQs with instant explanations` : ', and chapter practice exercises'}.`
    },
    {
      question: `Can I study ${cls.name} ${subj.name} NCERT Solutions in Hindi Medium as well?`,
      answer: `Yes, use the EN / हिंदी switch in the header at any time to study in English or Hindi Medium across mobile and desktop.`
    }
  ];
}

function computeSeoAudit({ title = '', description = '', focusKeyword = '', pathStr = '/', ogImage = '' }) {
  const fk = String(focusKeyword || '').trim().toLowerCase();
  const t = String(title || '');
  const d = String(description || '');
  const tLow = t.toLowerCase();
  const dLow = d.toLowerCase();
  const fkTokens = fk.split(/\s+/).filter((w) => w.length > 1);
  const inTitle = fk ? tLow.includes(fk) || (fkTokens.length > 0 && fkTokens.every((w) => tLow.includes(w))) : false;
  const inDesc = fk ? dLow.includes(fk) || (fkTokens.length > 0 && fkTokens.filter((w) => dLow.includes(w)).length >= Math.ceil(fkTokens.length * 0.7)) : false;
  const titleOk = t.length > 0 && t.length <= 64;
  const descOk = d.length >= 50 && d.length <= 158;
  const hasOg = Boolean(ogImage);
  const checks = [
    { label: 'Focus Keyword Set', ok: Boolean(fk) },
    { label: 'Keyword in Title', ok: inTitle },
    { label: 'Keyword in Description', ok: inDesc },
    { label: `Title Length (${t.length}/64)`, ok: titleOk },
    { label: `Description (${d.length}/158)`, ok: descOk },
    { label: 'OG Image', ok: hasOg }
  ];
  const passed = checks.filter((c) => c.ok).length;
  const score = Math.round((passed / checks.length) * 100);
  return { score, checks, pathStr };
}

function renderAdminSeoLiveBar() {
  const existing = document.getElementById('adminSeoBar');
  const route = parseRoute();
  if (!state.adminSeoEnabled || route.view === 'admin-seo' || !state.currentSeo) {
    if (existing) existing.remove();
    return;
  }

  const seo = state.currentSeo;
  const audit = computeSeoAudit(seo);
  const html = `
    <div class="container">
      <div class="admin-seo-live-inner">
        <div class="admin-seo-live-meta">
          <span class="seo-score-pill ${audit.score < 80 ? 'warn' : ''}">SEO ${audit.score}/100</span>
          <span><strong>Focus Keyword:</strong> <code>${escapeHtml(seo.focusKeyword || '—')}</code></span>
          <span><strong>Title:</strong> ${seo.title.length}/64</span>
          <span><strong>Desc:</strong> ${seo.description.length}/158</span>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="btn" id="toggleAdminBarDetailsBtn" style="padding:4px 10px; font-size:0.78rem;">
            ${state.adminBarExpanded ? 'Hide SERP Details' : 'Inspect SERP & Meta'}
          </button>
          <a href="/admin/seo" class="btn btn-primary" style="padding:4px 10px; font-size:0.78rem;">All 770+ Pages SEO</a>
          <button type="button" class="btn" id="disableAdminBarBtn" style="padding:4px 10px; font-size:0.78rem;" title="Turn off Live SEO Bar">✕</button>
        </div>
      </div>
      ${
        state.adminBarExpanded
          ? `<div class="admin-seo-live-details">
              <div class="serp-preview-card">
                <div class="serp-preview-site">School Learners • ${escapeHtml(seo.canonicalUrl)}</div>
                <div class="serp-preview-title">${escapeHtml(seo.title)}</div>
                <p class="serp-preview-desc">${escapeHtml(seo.description)}</p>
              </div>
              <div style="font-size:0.8rem; color:#cbd5e1;">
                <div><strong>Title Tag:</strong> ${escapeHtml(seo.title)}</div>
                <div><strong>Meta Description:</strong> ${escapeHtml(seo.description)}</div>
                <div><strong>Focus Keyword:</strong> ${escapeHtml(seo.focusKeyword || '—')}</div>
                <div><strong>Keywords:</strong> ${escapeHtml(seo.keywords || '—')}</div>
              </div>
              <div class="seo-checklist-pills">
                ${audit.checks.map((c) => `<span class="seo-check-pill ${c.ok ? '' : 'fail'}">${c.ok ? '✓' : '!'} ${escapeHtml(c.label)}</span>`).join('')}
              </div>
            </div>`
          : ''
      }
    </div>
  `;

  let bar = existing;
  if (!bar) {
    bar = document.createElement('aside');
    bar.id = 'adminSeoBar';
    bar.className = 'admin-seo-live-bar';
    const main = document.getElementById('app');
    if (main?.parentNode) main.parentNode.insertBefore(bar, main);
    else document.body.prepend(bar);
  }
  bar.innerHTML = html;

  document.getElementById('toggleAdminBarDetailsBtn')?.addEventListener('click', () => {
    state.adminBarExpanded = !state.adminBarExpanded;
    renderAdminSeoLiveBar();
  });
  document.getElementById('disableAdminBarBtn')?.addEventListener('click', () => {
    state.adminSeoEnabled = false;
    saveJSON(STORAGE_KEYS.adminSeo, false);
    renderAdminSeoLiveBar();
  });
}

function cleanSchemaText(str) {
  return String(str || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function toMathArray(val) {
  if (Array.isArray(val)) return val;
  return val ? [val] : [];
}

function buildQuestionAnswerSchemaText(q) {
  const parts = [];
  const mainAns = cleanSchemaText(q.answer);
  if (mainAns) parts.push(mainAns);

  if (Array.isArray(q.parts) && q.parts.length) {
    const partLines = q.parts
      .map((p) => {
        const lbl = cleanSchemaText(p.label);
        const title = cleanSchemaText(p.title || p.question);
        const res = cleanSchemaText(p.result || p.answer);
        const stepMath = Array.isArray(p.steps)
          ? p.steps
              .map((s) =>
                typeof s === 'string'
                  ? cleanSchemaText(s)
                  : [cleanSchemaText(s.title), cleanSchemaText(s.text), ...toMathArray(s.math).map(cleanSchemaText)]
                      .filter(Boolean)
                      .join(': ')
              )
              .filter(Boolean)
              .join(' | ')
          : '';
        const body = res || stepMath;
        if (!title && !body) return '';
        return `${lbl ? `${lbl} ` : ''}${title}${title && body ? ': ' : ''}${body}`;
      })
      .filter(Boolean);
    if (partLines.length) parts.push(partLines.join('; '));
  }

  if (Array.isArray(q.trueFalse) && q.trueFalse.length) {
    const tfLines = q.trueFalse
      .map((t, i) => `${i + 1}. ${cleanSchemaText(t.statement)} — ${t.isTrue ? 'True' : 'False'}${t.explanation ? ` (${cleanSchemaText(t.explanation)})` : ''}`)
      .filter(Boolean);
    if (tfLines.length) parts.push(tfLines.join(' '));
  }

  if (Array.isArray(q.steps) && q.steps.length && !q.parts?.length) {
    const stepLines = q.steps
      .map((s) =>
        typeof s === 'string'
          ? cleanSchemaText(s)
          : [cleanSchemaText(s.title), cleanSchemaText(s.text), ...toMathArray(s.math).map(cleanSchemaText)]
              .filter(Boolean)
              .join(': ')
      )
      .filter(Boolean);
    const joinedSteps = stepLines.join(' ');
    if (joinedSteps && joinedSteps !== mainAns) {
      parts.push(joinedSteps);
    }
  }

  if (!parts.length && q.concept) {
    parts.push(cleanSchemaText(q.concept));
  }

  return parts.join('\n').trim();
}

function makeFaqNode(pageUrl, qaList, inLanguage = 'en-IN') {
  const validItems = (qaList || []).filter((item) => item && cleanSchemaText(item.question) && cleanSchemaText(item.answer));
  if (!validItems.length) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    inLanguage,
    mainEntity: validItems.map((item, idx) => ({
      '@type': 'Question',
      '@id': item.id ? `${pageUrl}#q-${item.id}` : `${pageUrl}#q-${idx + 1}`,
      ...(item.id ? { url: `${pageUrl}#${item.id}` } : {}),
      name: cleanSchemaText(item.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: cleanSchemaText(item.answer)
      }
    }))
  };
}

function makeQaPageNode(pageUrl, doubt) {
  if (!doubt) return null;
  const answers = Array.isArray(doubt.answers) ? doubt.answers : [];
  const bestAnswer = answers.find((a) => a.isAccepted) || answers[0] || null;
  const otherAnswers = bestAnswer ? answers.filter((a) => a.id !== bestAnswer.id) : [];
  const createdIso = doubt.createdAt || '2026-01-15T00:00:00.000Z';
  const lang = doubt.medium === 'hi' ? 'hi-IN' : 'en-IN';
  const toAnswerSchema = (ans) => ({
    '@type': 'Answer',
    '@id': `${pageUrl}#ans-${ans.id}`,
    url: `${pageUrl}#ans-${ans.id}`,
    text: cleanSchemaText(ans.answerText),
    datePublished: ans.createdAt || createdIso,
    dateCreated: ans.createdAt || createdIso,
    upvoteCount: Number(ans.upvotes || 0),
    author: { '@type': 'Person', name: cleanSchemaText(ans.authorName || 'School Learners') }
  });
  return {
    '@type': 'QAPage',
    '@id': `${pageUrl}#qapage`,
    inLanguage: lang,
    mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
    mainEntity: {
      '@type': 'Question',
      '@id': `${pageUrl}#question`,
      name: cleanSchemaText(doubt.title),
      text: cleanSchemaText(doubt.details || doubt.title),
      answerCount: answers.length,
      upvoteCount: Number(doubt.upvotes || 0),
      datePublished: createdIso,
      dateCreated: createdIso,
      author: { '@type': 'Person', name: cleanSchemaText(doubt.studentName || 'Student') },
      ...(bestAnswer ? { acceptedAnswer: toAnswerSchema(bestAnswer) } : {}),
      ...(otherAnswers.length ? { suggestedAnswer: otherAnswers.map(toAnswerSchema) } : {})
    }
  };
}

function updatePageSeo({ title, description, focusKeyword = '', keywords, canonicalPath = '/', breadcrumbs = [], extraNodes = [], noindex = false }) {
  const safeDesc = description ? trimSeoText(description, 158) : '';
  if (title) document.title = title;
  if (safeDesc) {
    setMetaTag('meta[name="description"]', 'content', safeDesc);
    setMetaTag('meta[property="og:description"]', 'content', safeDesc);
    setMetaTag('meta[name="twitter:description"]', 'content', safeDesc);
  }
  if (keywords) {
    setMetaTag('meta[name="keywords"]', 'content', keywords);
  }
  if (title) {
    setMetaTag('meta[property="og:title"]', 'content', title);
    setMetaTag('meta[name="twitter:title"]', 'content', title);
  }
  setMetaTag(
    'meta[name="robots"]',
    'content',
    noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath === '/' ? '/' : canonicalPath}`;
  setMetaTag('link[rel="canonical"]', 'href', canonicalUrl);
  setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);

  const cachedMeta = state.seoRoutesCache?.[canonicalPath];
  const resolvedFk =
    focusKeyword ||
    (state.medium === 'hi' ? cachedMeta?.hi?.focusKeyword : cachedMeta?.focusKeyword) ||
    cachedMeta?.focusKeyword ||
    '';

  state.currentSeo = {
    pathStr: canonicalPath,
    canonicalUrl,
    title: title || document.title,
    description: safeDesc,
    focusKeyword: resolvedFk,
    keywords: keywords || document.querySelector('meta[name="keywords"]')?.getAttribute('content') || '',
    ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') || `${SITE_ORIGIN}/images/og-banner.jpg`,
    noindex
  };
  renderAdminSeoLiveBar();

  if (breadcrumbs.length || extraNodes.length) {
    let ldEl = document.getElementById('dynamicJsonLd');
    if (!ldEl) {
      ldEl = document.createElement('script');
      ldEl.type = 'application/ld+json';
      ldEl.id = 'dynamicJsonLd';
      document.head.appendChild(ldEl);
    }
    const graph = [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title || document.title,
        description: safeDesc,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        inLanguage: state.medium === 'hi' ? 'hi-IN' : 'en-IN',
        ...(breadcrumbs.length ? { breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } } : {})
      }
    ];
    if (breadcrumbs.length) {
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${SITE_ORIGIN}${b.path === '/' ? '/' : b.path}`
        }))
      });
    }
    for (const n of extraNodes) {
      if (n) graph.push(n);
    }
    ldEl.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }
}

function normalizePath(target) {
  if (!target || target === '#home' || target === '#') return '/';
  if (target.startsWith('#')) return '/' + target.slice(1).replace(/^\/+/, '');
  return target.startsWith('/') ? target : `/${target}`;
}

function navigateTo(target, replace = false) {
  const nextPath = normalizePath(target);
  const currentFull = `${window.location.pathname}${window.location.hash}`;
  if (currentFull !== nextPath) {
    window.history[replace ? 'replaceState' : 'pushState'](null, '', nextPath);
  }
  state.activeQuestionId = null;
  window.scrollTo(0, 0);
  render();
}

function parseRoute() {
  const hash = (window.location.hash || '').replace(/^#/, '');
  const hashParts = hash.split('/').filter(Boolean);
  if (hashParts[0] === 'doubts') {
    return hashParts[1] ? { view: 'doubt-detail', slug: hashParts[1] } : { view: 'doubts' };
  }
  if (hashParts[0] === 'about') return { view: 'about' };
  if (hashParts[0] === 'contact') return { view: 'contact' };
  if (hashParts[0] === 'privacy-policy') return { view: 'privacy' };
  if (hashParts[0] === 'sitemap') return { view: 'sitemap' };
  if (hashParts[0] === 'admin' && hashParts[1] === 'seo') return { view: 'admin-seo' };
  if (hashParts[0] === 'resource' || hashParts[0] === 'class') {
    if (hashParts[0] === 'resource' && hashParts[1]) {
      return { view: 'resource', topicId: hashParts[1] };
    }
    if (hashParts[0] === 'class' && hashParts[1]) {
      return parseClassParts(hashParts);
    }
  }

  const pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  if (pathname === '/' || pathname === '/index.html') return { view: 'home' };
  if (pathname === '/doubts') return { view: 'doubts' };
  if (pathname.startsWith('/doubts/')) {
    const slug = pathname.slice('/doubts/'.length).replace(/\/+$/, '');
    if (slug) return { view: 'doubt-detail', slug };
  }
  if (pathname === '/about') return { view: 'about' };
  if (pathname === '/contact') return { view: 'contact' };
  if (pathname === '/privacy-policy') return { view: 'privacy' };
  if (pathname === '/sitemap') return { view: 'sitemap' };
  if (pathname === '/admin/seo') return { view: 'admin-seo' };

  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'resource' && parts[1]) {
    return { view: 'resource', topicId: parts[1] };
  }
  if (parts[0] === 'class' && parts[1]) {
    return parseClassParts(parts);
  }
  return { view: 'home' };
}

function parseClassParts(parts) {
  const classId = parts[1];
  const subjectId = parts[2] || null;
  const chapterId = parts[3] || null;
  if (classId === '10' && subjectId === 'pyq') {
    return { view: 'class10-pyq', classId: '10' };
  }
  const tab = parts[4] === 'notes' || parts[4] === 'summary' ? 'notes' : parts[4] === 'quiz' ? 'quiz' : null;
  if (chapterId) return { view: 'chapter', classId, subjectId, chapterId, tab };
  if (subjectId) return { view: 'subject', classId, subjectId };
  return { view: 'class', classId };
}

function renderRetryCard(app, msgEn, msgHi) {
  app.innerHTML = `
    <div class="container">
      <div class="loading-state">
        <p>${tx(msgEn, msgHi)}</p>
        <button type="button" class="btn btn-primary" id="retryLoadBtn">${tx('Retry', 'पुनः प्रयास करें')}</button>
      </div>
    </div>
  `;
  document.getElementById('retryLoadBtn')?.addEventListener('click', () => render());
}

function renderLoadingCard(app, text) {
  app.innerHTML = `
    <div class="container">
      <div class="loading-state">
        <div class="loading-spinner" aria-hidden="true"></div>
        <p>${escapeHtml(text)}</p>
      </div>
    </div>
  `;
}

function render() {
  const route = parseRoute();
  const app = document.getElementById('app');
  if (!app) return;

  updateHeaderNavActive(route.classId || null);

  if (route.view === 'doubts') {
    if (!getCachedCatalog(state.medium) || state.doubtsList === null) {
      renderLoadingCard(app, tx('Loading Student Q&A...', 'छात्र प्रश्न-उत्तर लोड हो रहे हैं...'));
      Promise.all([
        getCachedCatalog(state.medium) ? Promise.resolve() : ensureCatalogLoaded(state.medium),
        state.doubtsList !== null ? Promise.resolve() : fetchDoubtsList({})
      ])
        .then(([ , list ]) => {
          if (Array.isArray(list)) state.doubtsList = list;
          if (parseRoute().view === 'doubts') render();
        })
        .catch(() => renderRetryCard(app, 'Could not load doubts.', 'प्रश्न लोड नहीं हो सके।'));
      return;
    }
    const doubts = state.doubtsList || [];
    const answered = doubts.filter((d) => d.acceptedAnswer?.answerText);
    const faqNode = makeFaqNode(
      `${SITE_ORIGIN}/doubts`,
      answered.map((d) => ({ id: `doubt-${d.id}`, question: d.title, answer: d.acceptedAnswer.answerText })),
      state.medium === 'hi' ? 'hi-IN' : 'en-IN'
    );
    updatePageSeo({
      title: tx('Ask a Doubt — Class 6 to 10 CBSE Student Q&A | School Learners', 'अपना प्रश्न पूछें — कक्षा 6 से 10 छात्र Q&A | School Learners'),
      description: tx(
        'Ask your Class 6 to 10 NCERT homework doubts and read verified student & teacher Q&A answers in English and Hindi Medium.',
        'कक्षा 6 से 10 के NCERT प्रश्न और डाउट्स पूछें तथा छात्रों और शिक्षकों के सटीक उत्तर हिंदी व अंग्रेज़ी में पढ़ें।'
      ),
      focusKeyword: tx('Ask a Doubt Class 6 to 10 CBSE', 'कक्षा 6 से 10 छात्र प्रश्न उत्तर Q&A'),
      canonicalPath: '/doubts',
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: tx('Ask a Doubt (Q&A)', 'प्रश्न पूछें (Q&A)'), path: '/doubts' }
      ],
      extraNodes: faqNode ? [faqNode] : []
    });
    app.innerHTML = renderDoubtsHubView();
    attachDoubtsHubEvents();
    return;
  }

  if (route.view === 'doubt-detail') {
    const cachedDoubt = state.doubtDetailsMap.get(route.slug);
    if (!cachedDoubt) {
      renderLoadingCard(app, tx('Loading question & answers...', 'प्रश्न और उत्तर लोड हो रहे हैं...'));
      fetchSingleDoubt(route.slug)
        .then((d) => {
          if (!d) return navigateTo('/doubts', true);
          state.doubtDetailsMap.set(route.slug, d);
          state.doubtDetailsMap.set(d.slug, d);
          state.doubtDetailsMap.set(String(d.id), d);
          if (parseRoute().view === 'doubt-detail') render();
        })
        .catch(() => renderRetryCard(app, 'Could not load question.', 'प्रश्न लोड नहीं हो सका।'));
      return;
    }
    const doubtPath = `/doubts/${cachedDoubt.slug}`;
    const doubtUrl = `${SITE_ORIGIN}${doubtPath}`;
    const scopeLabel = [cachedDoubt.className, cachedDoubt.subjectName].filter(Boolean).join(' ') || 'CBSE Class 6–10';
    const qaNode = makeQaPageNode(doubtUrl, cachedDoubt);
    updatePageSeo({
      title: trimSeoText(`${cachedDoubt.title} | ${scopeLabel} Q&A`, 64),
      description: cachedDoubt.acceptedAnswer?.answerText || cachedDoubt.details || `Student doubt & answer: ${cachedDoubt.title}`,
      focusKeyword: cachedDoubt.title.slice(0, 60),
      canonicalPath: doubtPath,
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: tx('Student Q&A', 'छात्र Q&A'), path: '/doubts' },
        { name: `Q#${cachedDoubt.id}`, path: doubtPath }
      ],
      extraNodes: qaNode ? [qaNode] : []
    });
    app.innerHTML = renderDoubtDetailView(cachedDoubt);
    attachDoubtDetailEvents(cachedDoubt);
    return;
  }

  if (route.view === 'about') {
    updatePageSeo({
      title: tx('About School Learners — Free CBSE & NCERT Portal', 'School Learners के बारे में — CBSE एवं NCERT पोर्टल'),
      description: tx(
        'About School Learners — a free CBSE & NCERT study portal offering Class 6 to 10 textbook solutions, notes, summaries & MCQs in English and Hindi.',
        'School Learners के बारे में जानें — कक्षा 6 से 10 के छात्रों के लिए निःशुल्क हिंदी और अंग्रेज़ी माध्यम स्टडी पोर्टल।'
      ),
      focusKeyword: tx('About School Learners', 'School Learners के बारे में'),
      canonicalPath: '/about',
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: tx('About Us', 'हमारे बारे में'), path: '/about' }
      ]
    });
    app.innerHTML = renderAboutView();
    return;
  }

  if (route.view === 'contact') {
    updatePageSeo({
      title: tx('Contact School Learners — CBSE Study Support & Help', 'School Learners से संपर्क करें — सहायता और सुझाव'),
      description: tx(
        'Contact School Learners at schoollearners07@gmail.com for NCERT chapter requests, feedback, bug reports, or Class 6 to 10 study support.',
        'NCERT अध्याय सुझाव या सहायता के लिए schoollearners07@gmail.com पर School Learners से संपर्क करें।'
      ),
      focusKeyword: tx('Contact School Learners', 'School Learners से संपर्क करें'),
      canonicalPath: '/contact',
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: tx('Contact Us', 'संपर्क करें'), path: '/contact' }
      ]
    });
    app.innerHTML = renderContactView();
    attachContactEvents();
    return;
  }

  if (route.view === 'privacy') {
    updatePageSeo({
      title: tx('Privacy Policy — School Learners (CBSE Study Portal)', 'गोपनीयता नीति — School Learners (CBSE अध्ययन पोर्टल)'),
      description: tx(
        'Read the Privacy Policy — School Learners (schoollearners.in) covering zero login, local study progress storage, cookies, and student safety.',
        'गोपनीयता नीति School Learners (schoollearners.in) — शून्य लॉगिन, लोकल स्टोरेज, कुकीज़ और छात्र सुरक्षा जानकारी पढ़ें।'
      ),
      focusKeyword: tx('Privacy Policy School Learners', 'गोपनीयता नीति School Learners'),
      canonicalPath: '/privacy-policy',
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: tx('Privacy Policy', 'गोपनीयता नीति'), path: '/privacy-policy' }
      ]
    });
    app.innerHTML = renderPrivacyPolicyView();
    return;
  }

  if (route.view === 'class10-pyq') {
    const pyqMod = getCachedClass10Pyq();
    if (!pyqMod) {
      renderLoadingCard(app, tx('Loading CBSE Class 10 Question Papers...', 'CBSE कक्षा 10 प्रश्न-पत्र लोड हो रहे हैं...'));
      ensureClass10PyqLoaded()
        .then(() => render())
        .catch(() => renderRetryCard(app, 'Could not load Class 10 PYQs. Tap Retry.', 'कक्षा 10 प्रश्न-पत्र लोड नहीं हो पाए। पुनः प्रयास करें।'));
      return;
    }
    updatePageSeo({
      title: tx(
        'CBSE Class 10 Previous Year Question Papers (2022–2026) PDF',
        'CBSE कक्षा 10 पिछले वर्षों के प्रश्न पत्र (2022–2026) PDF'
      ),
      description: tx(
        'Download official CBSE Class 10 Previous Year Question Papers (2022–2026 Main Board, Second Board & Compartment) for Maths, Science, SST, English & Hindi.',
        'CBSE कक्षा 10 के पिछले वर्षों (2022–2026 मुख्य बोर्ड और कम्पार्टमेंट) के आधिकारिक प्रश्न-पत्र PDF व ZIP डाउनलोड करें।'
      ),
      focusKeyword: tx('CBSE Class 10 Previous Year Question Papers', 'कक्षा 10 पिछले वर्षों के प्रश्न पत्र'),
      canonicalPath: '/class/10/pyq',
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: tx('Class 10', 'कक्षा 10'), path: '/class/10' },
        { name: tx('Previous Year Papers', 'पिछले वर्षों के पेपर'), path: '/class/10/pyq' }
      ]
    });
    app.innerHTML = renderClass10PyqView(pyqMod);
    attachClass10PyqEvents(pyqMod);
    return;
  }

  if (route.view === 'admin-seo') {
    updatePageSeo({
      title: 'SEO Admin & SERP Inspector — School Learners',
      description: 'Internal SEO Inspector showing live Google SERP Title, Meta Description, and Focus Keyword for all School Learners pages.',
      focusKeyword: 'SEO Admin Inspector',
      canonicalPath: '/admin/seo',
      noindex: true,
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: 'SEO Admin', path: '/admin/seo' }
      ]
    });
    if (!state.seoRoutesCache) {
      renderLoadingCard(app, 'Loading all SEO routes & SERP metadata...');
      fetch('/api/seo-routes', { cache: 'no-cache' })
        .then((r) => r.json())
        .then((data) => {
          state.seoRoutesCache = data.routes || {};
          if (parseRoute().view === 'admin-seo') render();
        })
        .catch(() => renderRetryCard(app, 'Unable to load SEO routes. Tap Retry.', 'SEO डेटा लोड नहीं हो सका। पुनः प्रयास करें।'));
      return;
    }
    app.innerHTML = renderAdminSeoView(state.seoRoutesCache);
    attachAdminSeoEvents(state.seoRoutesCache);
    return;
  }

  if (route.view === 'chapter') {
    const cached = getCachedChapter(route.classId, route.subjectId, route.chapterId, state.medium);
    if (!cached) {
      renderLoadingCard(app, tx('Loading chapter solutions...', 'अध्याय समाधान लोड हो रहे हैं...'));
      ensureChapterLoaded(route.classId, route.subjectId, route.chapterId, state.medium)
        .then((res) => {
          if (!res) return redirectHome();
          const latest = parseRoute();
          if (latest.view === 'chapter' && latest.classId === route.classId && latest.subjectId === route.subjectId && latest.chapterId === route.chapterId) {
            render();
          }
        })
        .catch(() => renderRetryCard(app, 'Network is slow. Tap Retry to load this chapter.', 'नेटवर्क धीमा है। पुनः प्रयास करें।'));
      return;
    }

    const { cls, subj, chapter: ch } = cached;
    const urlTab = route.tab || new URLSearchParams(window.location.search).get('tab');
    state.activeTab = urlTab === 'notes' || urlTab === 'summary' ? 'notes' : urlTab === 'quiz' ? 'quiz' : 'solutions';
    const isSumm = isSummarySubject(subj);
    const notesSlug = chapterNotesSlug(subj);
    const baseChPath = `/class/${cls.id}/${subj.id}/${ch.id}`;
    const seoCanonical = state.activeTab === 'solutions' ? baseChPath : state.activeTab === 'notes' ? `${baseChPath}/${notesSlug}` : `${baseChPath}/${state.activeTab}`;
    const qCount = (ch.questions || []).length;
    const quizCount = (ch.quiz || []).length;
    const shortSubj = shortSubjectName(subj);
    const cleanCh = cleanChapterForTitle(ch.title);
    const tabWord = isSumm ? 'Summary' : 'Notes';
    const seoTitle =
      state.activeTab === 'notes'
        ? state.medium === 'hi'
          ? pickBestTitle([
              `${cls.name} ${subj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}: ${ch.title}`,
              `${cls.name} ${subj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}: ${cleanCh}`,
              `${cls.name} ${subj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}`
            ], 64)
          : pickBestTitle([
              `${cls.name} ${subj.name} Ch ${ch.number} ${tabWord}: ${ch.title}`,
              `${cls.name} ${subj.name} Ch ${ch.number} ${tabWord}: ${cleanCh}`,
              `${cls.name} ${shortSubj} Ch ${ch.number} ${tabWord}: ${cleanCh}`,
              `${cls.name} ${shortSubj} Chapter ${ch.number} ${tabWord}`
            ], 64)
        : state.activeTab === 'quiz'
        ? state.medium === 'hi'
          ? pickBestTitle([
              `${cls.name} ${subj.name} पाठ ${ch.number} MCQ क्विज़: ${ch.title}`,
              `${cls.name} ${subj.name} पाठ ${ch.number} MCQ क्विज़: ${cleanCh}`,
              `${cls.name} ${subj.name} पाठ ${ch.number} MCQ क्विज़`
            ], 64)
          : pickBestTitle([
              `${cls.name} ${subj.name} Ch ${ch.number} MCQ Quiz: ${ch.title}`,
              `${cls.name} ${subj.name} Ch ${ch.number} MCQ Quiz: ${cleanCh}`,
              `${cls.name} ${shortSubj} Ch ${ch.number} MCQ Quiz: ${cleanCh}`,
              `${cls.name} ${shortSubj} Chapter ${ch.number} MCQ Quiz`
            ], 64)
        : state.medium === 'hi'
        ? pickBestTitle([
            `NCERT समाधान ${cls.name} ${subj.name} पाठ ${ch.number}: ${ch.title}`,
            `NCERT समाधान ${cls.name} ${subj.name} पाठ ${ch.number}: ${cleanCh}`,
            `${cls.name} ${subj.name} पाठ ${ch.number}: ${cleanCh}`,
            `${cls.name} ${subj.name} पाठ ${ch.number} NCERT समाधान`
          ], 64)
        : pickBestTitle([
            `NCERT Solutions for ${cls.name} ${subj.name} Ch ${ch.number}: ${ch.title}`,
            `NCERT Solutions for ${cls.name} ${subj.name} Ch ${ch.number}: ${cleanCh}`,
            `NCERT Solutions ${cls.name} ${shortSubj} Ch ${ch.number}: ${cleanCh}`,
            `NCERT ${cls.name} ${shortSubj} Ch ${ch.number}: ${cleanCh}`,
            `${cls.name} ${shortSubj} Ch ${ch.number} NCERT: ${cleanCh}`,
            `NCERT Solutions for ${cls.name} ${shortSubj} Ch ${ch.number}`
          ], 64);
    const seoKeywords =
      state.activeTab === 'notes'
        ? isSumm
          ? `${ch.title} Class ${cls.id} Summary, ${cls.name} ${subj.name} Chapter ${ch.number} Summary, ${subj.book} Summary`
          : `${ch.title} Class ${cls.id} Notes, ${cls.name} ${subj.name} Chapter ${ch.number} Notes, CBSE Revision Notes`
        : state.activeTab === 'quiz'
        ? `${ch.title} MCQ Quiz, ${cls.name} ${subj.name} Chapter ${ch.number} Quiz, NCERT Objective Questions`
        : `${cls.name} ${subj.name} Chapter ${ch.number} NCERT Solutions, ${ch.title} Question Answers, ${subj.book}`;

    const crumbs = [
      { name: tx('Home', 'होम'), path: '/' },
      { name: cls.name, path: `/class/${cls.id}` },
      { name: subj.name, path: `/class/${cls.id}/${subj.id}` },
      { name: `${tx('Chapter', 'अध्याय')} ${ch.number}: ${ch.title}`, path: baseChPath }
    ];
    if (state.activeTab === 'notes') crumbs.push({ name: isSumm ? tx('Summary', 'सारांश') : tx('Notes', 'नोट्स'), path: `${baseChPath}/${notesSlug}` });
    if (state.activeTab === 'quiz') crumbs.push({ name: tx('Practice Quiz', 'अभ्यास क्विज़'), path: `${baseChPath}/quiz` });

    const seoDesc =
      state.activeTab === 'notes'
        ? isSumm
          ? tx(`Complete chapter summary, key themes, author & character facts for ${cls.name} ${subj.name} Chapter ${ch.number} (${ch.title}): ${ch.summary}`, `${cls.name} ${subj.name} अध्याय ${ch.number} (${ch.title}) का संपूर्ण सारांश, मुख्य बिंदु और लेखक परिचय।`)
          : tx(`Illustrated revision notes, key definitions & quick summary for ${cls.name} ${subj.name} Chapter ${ch.number} (${ch.title}): ${ch.summary}`, `${cls.name} ${subj.name} अध्याय ${ch.number} (${ch.title}) के चित्र सहित नोट्स और सारांश।`)
        : state.activeTab === 'quiz'
        ? tx(`Practice ${quizCount > 0 ? `${quizCount} ` : ''}CBSE-pattern MCQs with instant answers for ${cls.name} ${subj.name} Chapter ${ch.number}: ${ch.title}.`, `${cls.name} ${subj.name} अध्याय ${ch.number} (${ch.title}) के ${quizCount > 0 ? `${quizCount} ` : ''}अभ्यास MCQ और उत्तर।`)
        : tx(`${cls.name} ${subj.name} Chapter ${ch.number} (${ch.title}) NCERT Solutions with ${qCount} solved Q&As: ${ch.summary}`, `${cls.name} ${subj.name} अध्याय ${ch.number} (${ch.title}) के ${qCount} हल NCERT प्रश्न-उत्तर।`);

    const seoFocusKeyword =
      state.activeTab === 'notes'
        ? state.medium === 'hi'
          ? `${cls.name} ${subj.name} पाठ ${ch.number} ${isSumm ? 'सारांश' : 'नोट्स'}`
          : `${cls.name} ${subj.name} Ch ${ch.number} ${tabWord}`
        : state.activeTab === 'quiz'
        ? state.medium === 'hi'
          ? `${cls.name} ${subj.name} पाठ ${ch.number} MCQ क्विज़`
          : `${cls.name} ${subj.name} Ch ${ch.number} MCQ Quiz`
        : state.medium === 'hi'
        ? `${cls.name} ${subj.name} पाठ ${ch.number} NCERT समाधान`
        : `${cls.name} ${subj.name} Ch ${ch.number} NCERT Solutions`;

    const chapterUrl = `${SITE_ORIGIN}${seoCanonical}`;
    const langCode = state.medium === 'hi' ? 'hi-IN' : 'en-IN';
    const chapterExtraNodes = [
      {
        '@type': ['LearningResource', 'Article'],
        '@id': `${chapterUrl}#article`,
        headline: seoTitle.replace(/\s*\|\s*School Learners$/, ''),
        description: trimSeoText(seoDesc, 158),
        educationalLevel: cls.name,
        inLanguage: langCode,
        isPartOf: { '@type': 'Book', name: subj.book },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` }
      }
    ];
    const chDoubtKey = `${cls.id}/${subj.id}/${ch.id}`;
    const cachedChapterDoubts = state.chapterDoubtsMap.get(chDoubtKey) || [];
    const answeredChDoubts = cachedChapterDoubts
      .filter((d) => d.acceptedAnswer?.answerText)
      .map((d) => ({
        id: `doubt-${d.id}`,
        question: d.title,
        answer: d.acceptedAnswer.answerText
      }));

    if (state.activeTab === 'solutions' && ((ch.questions || []).length || answeredChDoubts.length)) {
      const qaItems = [
        ...(ch.questions || [])
          .map((q) => ({
            id: q.id,
            question: q.question,
            answer: buildQuestionAnswerSchemaText(q)
          }))
          .filter((item) => item.question && item.answer),
        ...answeredChDoubts
      ];
      const faq = makeFaqNode(chapterUrl, qaItems, langCode);
      if (faq) chapterExtraNodes.push(faq);
    } else if (state.activeTab === 'notes') {
      const reviseFaqs = (ch.notes?.sections || [])
        .filter((s) => s.reviseBox?.question && s.reviseBox?.answer)
        .map((s, idx) => ({ id: `revise-${idx + 1}`, question: s.reviseBox.question, answer: s.reviseBox.answer }));
      const faq = makeFaqNode(chapterUrl, reviseFaqs, langCode);
      if (faq) chapterExtraNodes.push(faq);
    } else if (state.activeTab === 'quiz' && (ch.quiz || []).length) {
      const quizFaqs = ch.quiz.map((item, idx) => ({
        id: `quiz-${idx + 1}`,
        question: item.q,
        answer: `${item.options?.[item.correct] || ''}${item.explanation ? ` — ${item.explanation}` : ''}`
      }));
      const faq = makeFaqNode(chapterUrl, quizFaqs, langCode);
      if (faq) chapterExtraNodes.push(faq);
    }

    updatePageSeo({
      title: seoTitle,
      description: seoDesc,
      focusKeyword: seoFocusKeyword,
      keywords: seoKeywords,
      canonicalPath: seoCanonical,
      breadcrumbs: crumbs,
      extraNodes: chapterExtraNodes
    });
    app.innerHTML = renderChapterView(cls, subj, ch);
    attachChapterEvents(cls, subj, ch);
    return;
  }

  // Catalog-backed routes (home, resource, class, subject)
  if (!getCachedCatalog(state.medium)) {
    renderLoadingCard(app, tx('Loading syllabus...', 'पाठ्यक्रम लोड हो रहा है...'));
    ensureCatalogLoaded(state.medium)
      .then(() => render())
      .catch(() => renderRetryCard(app, 'Network is slow. Tap Retry to load.', 'नेटवर्क धीमा है। पुनः प्रयास करें।'));
    return;
  }

  if (route.view === 'sitemap') {
    updatePageSeo({
      title: tx('HTML Sitemap — All NCERT Class 6 to 10 Pages | School Learners', 'साइटमैप — कक्षा 6 से 10 सभी NCERT अध्याय | School Learners'),
      description: tx(
        'Complete directory of all Class 6, 7, 8, 9 & 10 NCERT Solutions, chapter revision notes, English/Hindi summaries, and practice MCQ quizzes.',
        'कक्षा 6 से 10 के सभी विषयों और अध्यायों के NCERT समाधान, नोट्स, सारांश और MCQ क्विज़ की पूरी सूची।'
      ),
      focusKeyword: tx('NCERT Solutions Class 6 to 10 Sitemap', 'NCERT समाधान साइटमैप'),
      canonicalPath: '/sitemap',
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: tx('HTML Sitemap', 'HTML साइटमैप'), path: '/sitemap' }
      ]
    });
    app.innerHTML = renderHtmlSitemapView();
    return;
  }

  if (route.view === 'home') {
    updatePageSeo({
      title: tx(
        'NCERT Solutions for Class 6 to 10 | All Subjects 2026-27',
        'NCERT समाधान कक्षा 6 से 10 | सभी विषय 2026-27'
      ),
      description: tx(
        'NCERT Solutions for Class 6, 7, 8, 9 & 10 offer clear, step-by-step textbook answers, revision notes, summaries & MCQs in English and Hindi Medium.',
        'CBSE कक्षा 6, 7, 8, 9 और 10 के सभी विषयों के स्टेप-बाय-स्टेप NCERT समाधान, नोट्स, सारांश और MCQ क्विज़ हिंदी व अंग्रेज़ी माध्यम में।'
      ),
      focusKeyword: tx('NCERT Solutions for Class 6 to 10', 'NCERT समाधान कक्षा 6 से 10'),
      canonicalPath: '/',
      breadcrumbs: [{ name: tx('Home', 'होम'), path: '/' }]
    });
    app.innerHTML = renderHome();
    attachHomeEvents();
    return;
  }

  if (route.view === 'resource') {
    const topic = getResourceTopics()[route.topicId];
    if (!topic) return redirectHome();
    const resTitles = {
      solutions: tx('NCERT Solutions for Class 6 to 10 | Subject Wise 2026-27', 'NCERT समाधान कक्षा 6 से 10 | विषय-वार 2026-27'),
      notes: tx('CBSE Revision Notes & Summary (Class 6 to 10) 2026-27', 'CBSE रिवीजन नोट्स व पाठ सारांश (कक्षा 6–10) 2026-27'),
      quiz: tx('NCERT Practice MCQs & Chapter Quizzes (Class 6 to 10)', 'NCERT अभ्यास MCQ क्विज़ (कक्षा 6 से 10) 2026-27'),
      print: tx('Printable NCERT Solutions PDF (Class 6 to 10) | Free', 'प्रिंटेबल NCERT समाधान PDF (कक्षा 6 से 10) | निःशुल्क')
    };
    const resKeywords = {
      solutions: tx('NCERT Solutions Class 6 to 10', 'NCERT समाधान कक्षा 6 से 10'),
      notes: tx('CBSE Revision Notes Class 6 to 10', 'CBSE रिवीजन नोट्स कक्षा 6 से 10'),
      quiz: tx('NCERT MCQ Quiz Class 6 to 10', 'NCERT MCQ क्विज़ कक्षा 6 से 10'),
      print: tx('NCERT Solutions PDF Class 6 to 10', 'NCERT समाधान PDF कक्षा 6 से 10')
    };
    updatePageSeo({
      title: resTitles[topic.id] || `${topic.title} (Class 6 to 10)`,
      description: topic.subtitle,
      focusKeyword: resKeywords[topic.id] || topic.title,
      canonicalPath: `/resource/${topic.id}`,
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: topic.title, path: `/resource/${topic.id}` }
      ]
    });
    app.innerHTML = renderResourceView(topic);
    attachResourceEvents(topic);
    return;
  }

  if (route.view === 'class') {
    const cls = getCatalogClassById(route.classId);
    if (!cls) return redirectHome();
    updatePageSeo({
      title: tx(`NCERT Solutions for ${cls.name} | All Subjects 2026-27`, `NCERT समाधान ${cls.name} | सभी विषय 2026-27`),
      description: tx(
        `NCERT Solutions for ${cls.name} offer clear, step-by-step textbook answers, revision notes, summaries & MCQs for 2026-27 exams.`,
        `${cls.name} के लिए स्टेप-बाय-स्टेप NCERT समाधान, नोट्स, सारांश और MCQ क्विज़ हिंदी माध्यम में।`
      ),
      focusKeyword: tx(`NCERT Solutions for ${cls.name}`, `NCERT समाधान ${cls.name}`),
      canonicalPath: `/class/${cls.id}`,
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: cls.name, path: `/class/${cls.id}` }
      ]
    });
    app.innerHTML = renderClassView(cls);
    return;
  }

  if (route.view === 'subject') {
    const cls = getCatalogClassById(route.classId);
    const subj = getCatalogSubjectById(route.classId, route.subjectId);
    if (!cls || !subj) return redirectHome();
    const bookShort = cleanBookName(subj.book);
    const rawHiBook = bookShort
      .replace(/^जिज्ञासा:\s*NCERT.*$/i, 'जिज्ञासा')
      .replace(/^समाज का अध्ययन:\s*/i, '')
      .replace(/\s*व\s*.*$/, '')
      .trim();
    const hiBookShort = /[\u0900-\u097F]/.test(rawHiBook) ? rawHiBook : 'सभी अध्याय';
    const hasDistinctBook = bookShort && !bookShort.toLowerCase().includes(subj.name.toLowerCase());
    const totalQuestions = subj.chapters.reduce((acc, ch) => acc + (ch.questionsCount ?? ch.questions?.length ?? 0), 0);
    const totalQuizzes = subj.chapters.reduce((acc, ch) => acc + (ch.quizCount ?? ch.quiz?.length ?? 0), 0);
    const faqs = buildSubjectFaqs(cls, subj, totalQuestions, totalQuizzes);
    const subjPath = `/class/${cls.id}/${subj.id}`;
    const isSumm = isSummarySubject(subj);
    const subjDesc = isSumm
      ? tx(
          `NCERT Solutions for ${cls.name} ${subj.name}${bookShort ? ` (${bookShort})` : ''} offer clear answers to all ${subj.chapters.length} chapters, summaries & MCQs for 2026-27.`,
          `${cls.name} ${subj.name} (${subj.book}) के सभी ${subj.chapters.length} पाठों के NCERT प्रश्न-उत्तर, सारांश और क्विज़ हिंदी माध्यम में।`
        )
      : tx(
          `NCERT Solutions for ${cls.name} ${subj.name}${bookShort ? ` (${bookShort})` : ''} offer step-by-step answers to all ${subj.chapters.length} chapters, notes & MCQs for 2026-27.`,
          `${cls.name} ${subj.name} (${subj.book}) के सभी ${subj.chapters.length} अध्यायों के NCERT प्रश्न-उत्तर, नोट्स और क्विज़ हिंदी माध्यम में।`
        );
    const subjTitle =
      state.medium === 'hi'
        ? pickBestTitle([
            `NCERT समाधान ${cls.name} ${subj.name} | ${hiBookShort} 2026-27`,
            `NCERT समाधान ${cls.name} ${subj.name} | सभी अध्याय 2026-27`,
            `NCERT समाधान ${cls.name} ${subj.name} | 2026-27`
          ], 62)
        : pickBestTitle([
            ...(hasDistinctBook
              ? [
                  `NCERT Solutions for ${cls.name} ${subj.name} | ${bookShort} 2026-27`,
                  `NCERT Solutions for ${cls.name} ${subj.name} | ${bookShort}`
                ]
              : []),
            `NCERT Solutions for ${cls.name} ${subj.name} | All Chapters 2026-27`,
            `NCERT Solutions for ${cls.name} ${subj.name} | 2026-27`
          ], 62);

    updatePageSeo({
      title: subjTitle,
      description: subjDesc,
      focusKeyword: tx(`NCERT Solutions for ${cls.name} ${subj.name}`, `NCERT समाधान ${cls.name} ${subj.name}`),
      keywords: `NCERT Solutions ${cls.name} ${subj.name}, ${cls.name} ${subj.name} NCERT Solutions, NCERT Solution ${cls.name} ${subj.name}, ${bookShort || subj.book}`,
      canonicalPath: subjPath,
      breadcrumbs: [
        { name: tx('Home', 'होम'), path: '/' },
        { name: cls.name, path: `/class/${cls.id}` },
        { name: subj.name, path: subjPath }
      ],
      extraNodes: [
        {
          '@type': 'Course',
          name: `NCERT Solutions for ${cls.name} ${subj.name}`,
          description: trimSeoText(subjDesc, 158),
          educationalLevel: cls.name,
          isAccessibleForFree: true,
          provider: { '@id': `${SITE_ORIGIN}/#organization` }
        },
        makeFaqNode(`${SITE_ORIGIN}${subjPath}`, faqs, state.medium === 'hi' ? 'hi-IN' : 'en-IN')
      ].filter(Boolean)
    });
    app.innerHTML = renderSubjectView(cls, subj);
  }
}

function renderAboutView() {
  const stats = getDatasetStats();
  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">${tx('About Us', 'हमारे बारे में')}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${tx('CBSE & NCERT Study Portal • Classes 6–10', 'CBSE व NCERT अध्ययन पोर्टल • कक्षा 6–10')}</span>
          <h1>${tx('About School Learners', 'School Learners के बारे में')}</h1>
          <p>${tx(
            'School Learners (schoollearners.in) is a free, distraction-free educational resource built to help Class 6 to 10 CBSE students understand NCERT chapters clearly and prepare confidently for school and board exams.',
            'School Learners (schoollearners.in) कक्षा 6 से 10 तक के CBSE विद्यार्थियों के लिए बनाया गया एक निःशुल्क और सरल अध्ययन पोर्टल है, जो NCERT अध्यायों को आसानी से समझने और परीक्षा की मजबूत तैयारी में मदद करता है।'
          )}</p>
        </div>
        <a href="/" class="btn">${tx('← Back to Home', '← होम पर वापस जाएं')}</a>
      </section>

      <article class="info-page-card">
        <div class="info-section-grid">
          <div class="info-box">
            <h2>${tx('Our Mission', 'हमारा उद्देश्य')}</h2>
            <p>${tx(
              'Quality NCERT solutions, crisp chapter summaries, formulas, and practice quizzes should be accessible to every student without paywalls, login barriers, or clutter—in both English and Hindi Medium.',
              'हर विद्यार्थी तक बिना किसी शुल्क, लॉगिन या विज्ञापन की उलझन के स्पष्ट NCERT समाधान, सारांश, सूत्र और अभ्यास क्विज़ पहुँचाना—अंग्रेजी और हिंदी दोनों माध्यमों में।'
            )}</p>
          </div>
          <div class="info-box">
            <h2>${tx('What We Cover', 'हम क्या प्रदान करते हैं')}</h2>
            <ul class="policy-list">
              <li>${tx(
                `${stats.classesCount} CBSE Classes (Class 6 to 10) across ${stats.chaptersCount}+ chapters and ${stats.questionsCount}+ Q&As.`,
                `${stats.classesCount} CBSE कक्षाएं (कक्षा 6 से 10), ${stats.chaptersCount}+ अध्याय और ${stats.questionsCount}+ प्रश्न-उत्तर।`
              )}</li>
              <li>${tx(
                'Core subjects: Mathematics, Science, Social Science (History, Geography, Civics, Economics), English, and Hindi.',
                'प्रमुख विषय: गणित, विज्ञान, सामाजिक विज्ञान (इतिहास, भूगोल, नागरिक शास्त्र, अर्थशास्त्र), अंग्रेजी और हिंदी।'
              )}</li>
              <li>${tx(
                'Step-by-step derivations for Maths and direct answer-first study format with expandable key points for Science & Social Science.',
                'गणित के लिए चरणबद्ध हल और विज्ञान व सामाजिक विज्ञान के लिए प्रश्न के तुरंत बाद उत्तर व मुख्य बिंदु।'
              )}</li>
            </ul>
          </div>
          <div class="info-box">
            <h2>${tx('Student-Friendly Features', 'विद्यार्थियों के लिए सुविधाएँ')}</h2>
            <ul class="policy-list">
              <li>${tx('Instant English & Hindi Medium switcher across the site.', 'पूरी वेबसाइट पर अंग्रेजी और हिंदी माध्यम बदलने की सुविधा।')}</li>
              <li>${tx('Bookmark tough questions and track completed chapters on your device.', 'कठिन प्रश्नों को बुकमार्क करें और पूर्ण अध्यायों की प्रगति ट्रैक करें।')}</li>
              <li>${tx('Clean Print / PDF study sheets and Dark Mode for comfortable night reading.', 'आसान प्रिंट / PDF स्टडी शीट और रात में पढ़ने के लिए डार्क मोड।')}</li>
            </ul>
          </div>
          <div class="info-box">
            <h2>${tx('Reach Out to Us', 'हमसे जुड़ें')}</h2>
            <p>${tx(
              'Have a suggestion, correction, or chapter request? Write to us anytime at:',
              'यदि आपका कोई सुझाव, सुधार या नए अध्याय का अनुरोध है, तो हमें ईमेल करें:'
            )}</p>
            <p><strong><a href="mailto:schoollearners07@gmail.com">schoollearners07@gmail.com</a></strong></p>
            <a href="/contact" class="btn btn-primary">${tx('Go to Contact Page →', 'संपर्क पेज पर जाएं →')}</a>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderContactView() {
  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">${tx('Contact Us', 'संपर्क करें')}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${tx('Support & Feedback', 'सहायता और सुझाव')}</span>
          <h1>${tx('Contact Us', 'संपर्क करें')}</h1>
          <p>${tx(
            'Found a typo, need solutions for a specific NCERT chapter, or want to share feedback? We would love to hear from students, parents, and teachers.',
            'किसी उत्तर में सुधार बताना हो, किसी विशेष NCERT अध्याय की माँग करनी हो या सुझाव देना हो—हम विद्यार्थियों, अभिभावकों और शिक्षकों के संदेशों का स्वागत करते हैं।'
          )}</p>
        </div>
        <a href="/" class="btn">${tx('← Back to Home', '← होम पर वापस जाएं')}</a>
      </section>

      <article class="info-page-card">
        <div class="contact-grid">
          <div class="info-box">
            <h2>${tx('Official Contact Email', 'आधिकारिक संपर्क ईमेल')}</h2>
            <p>${tx(
              'For chapter requests, content corrections, copyright notices, or general enquiries, email us directly:',
              'अध्याय अनुरोध, सामग्री सुधार, या किसी भी पूछताछ के लिए हमें सीधे ईमेल करें:'
            )}</p>
            <div class="contact-email-box">
              <a href="mailto:schoollearners07@gmail.com" class="contact-email-link">schoollearners07@gmail.com</a>
              <button type="button" class="btn" id="copyEmailBtn">${tx('Copy Email', 'ईमेल कॉपी करें')}</button>
            </div>
            <div class="contact-status" id="copyEmailStatus" aria-live="polite"></div>

            <h3 style="margin-top: 14px;">${tx('What to Include in Your Message', 'संदेश में क्या लिखें')}</h3>
            <ul class="policy-list">
              <li>${tx('Your Class & Subject (e.g., Class 6 Social Science Ch 7)', 'अपनी कक्षा और विषय (जैसे कक्षा 6 सामाजिक विज्ञान अध्याय 7)')}</li>
              <li>${tx('Preferred Medium (English or Hindi)', 'माध्यम (अंग्रेजी या हिंदी)')}</li>
              <li>${tx('Question number or suggestion details', 'प्रश्न संख्या या अपने सुझाव का विवरण')}</li>
            </ul>
          </div>

          <div class="info-box">
            <h2>${tx('Send Us a Message', 'हमें संदेश भेजें')}</h2>
            <p>${tx(
              'Fill out the details below to compose an email directly to schoollearners07@gmail.com in your mail app.',
              'नीचे विवरण भरें — सबमिट करने पर आपके ईमेल ऐप में schoollearners07@gmail.com के लिए संदेश तैयार खुल जाएगा।'
            )}</p>
            <form class="contact-form" id="contactForm">
              <div class="contact-field">
                <label for="contactName">${tx('Your Name', 'आपका नाम')}</label>
                <input type="text" id="contactName" class="field-input" required placeholder="${tx('e.g., Aarav Sharma', 'जैसे आरव शर्मा')}" />
              </div>
              <div class="contact-field">
                <label for="contactSubject">${tx('Subject / Class & Chapter', 'विषय / कक्षा व अध्याय')}</label>
                <input type="text" id="contactSubject" class="field-input" required placeholder="${tx('e.g., Class 8 Science Chapter Request', 'जैसे कक्षा 8 विज्ञान अध्याय अनुरोध')}" />
              </div>
              <div class="contact-field">
                <label for="contactMessage">${tx('Message', 'संदेश')}</label>
                <textarea id="contactMessage" rows="4" class="field-input" required placeholder="${tx('Write your question, feedback, or suggestion...', 'अपना प्रश्न या सुझाव यहाँ लिखें...')}"></textarea>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                <button type="submit" class="btn btn-primary">${tx('Compose Email →', 'ईमेल भेजें →')}</button>
                <a href="mailto:schoollearners07@gmail.com" class="btn">${tx('Open Mail App', 'मेल ऐप खोलें')}</a>
              </div>
              <div class="contact-status" id="contactFormStatus" aria-live="polite"></div>
            </form>
          </div>
        </div>
      </article>
    </div>
  `;
}

function attachContactEvents() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyStatus = document.getElementById('copyEmailStatus');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('schoollearners07@gmail.com');
        if (copyStatus) copyStatus.textContent = tx('Copied schoollearners07@gmail.com!', 'schoollearners07@gmail.com कॉपी हो गया!');
      } catch {
        if (copyStatus) copyStatus.textContent = 'schoollearners07@gmail.com';
      }
    });
  }

  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('contactFormStatus');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value.trim() || '';
      const subject = document.getElementById('contactSubject')?.value.trim() || 'School Learners Enquiry';
      const message = document.getElementById('contactMessage')?.value.trim() || '';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, subject, message })
        });
        const data = await res.json();
        if (res.ok && data.savedToDb) {
          form.reset();
          if (formStatus) {
            formStatus.textContent = tx(
              '✓ Message saved! Our team will review it soon.',
              '✓ आपका संदेश सफलतापूर्वक सेव हो गया है!'
            );
          }
          return;
        }
      } catch {
        // Fallback to mailto
      }

      const body = `Name: ${name}\n\n${message}`;
      const mailto = `mailto:schoollearners07@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (formStatus) {
        formStatus.textContent = tx(
          'Opening your email app addressed to schoollearners07@gmail.com...',
          'schoollearners07@gmail.com पर ईमेल भेजने के लिए आपका मेल ऐप खुल रहा है...'
        );
      }
    });
  }
}

function renderPrivacyPolicyView() {
  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">${tx('Privacy Policy', 'गोपनीयता नीति')}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${tx('Last Updated: December 2026', 'अंतिम अपडेट: दिसंबर 2026')}</span>
          <h1>${tx('Privacy Policy', 'गोपनीयता नीति')}</h1>
          <p>${tx(
            'Your privacy matters to us. This Privacy Policy explains how School Learners (https://schoollearners.in) handles information when you use our NCERT & CBSE study portal.',
            'आपकी गोपनीयता हमारे लिए महत्वपूर्ण है। यह नीति बताती है कि School Learners (https://schoollearners.in) आपकी जानकारी को कैसे सुरक्षित रखता है।'
          )}</p>
        </div>
        <a href="/" class="btn">${tx('← Back to Home', '← होम पर वापस जाएं')}</a>
      </section>

      <article class="info-page-card">
        <div class="info-box">
          <h2>${tx('1. No Account or Personal Data Collection', '1. कोई खाता या व्यक्तिगत डेटा संग्रह नहीं')}</h2>
          <p>${tx(
            'School Learners does not require sign-up, login, phone numbers, or personal registration to read NCERT solutions, notes, or quizzes. We do not collect or sell personal information from students.',
            'School Learners पर NCERT समाधान, नोट्स या क्विज़ पढ़ने के लिए किसी साइन-अप, लॉगिन या मोबाइल नंबर की आवश्यकता नहीं है। हम विद्यार्थियों का व्यक्तिगत डेटा एकत्र या साझा नहीं करते।'
          )}</p>
        </div>

        <div class="info-box">
          <h2>${tx('2. Browser Local Storage (Study Progress & Preferences)', '2. ब्राउज़र लोकल स्टोरेज (अध्ययन प्रगति और प्राथमिकताएँ)')}</h2>
          <p>${tx(
            'To improve your study experience, School Learners stores only non-personal preferences locally inside your own browser using localStorage:',
            'आपके अध्ययन अनुभव को बेहतर बनाने के लिए कुछ गैर-व्यक्तिगत प्राथमिकताएँ केवल आपके अपने ब्राउज़र के localStorage में सुरक्षित रहती हैं:'
          )}</p>
          <ul class="policy-list">
            <li>${tx('Selected Theme (Light or Dark Mode)', 'चुनी गई थीम (लाइट या डार्क मोड)')}</li>
            <li>${tx('Preferred Study Medium (English or Hindi)', 'चुना गया माध्यम (अंग्रेजी या हिंदी)')}</li>
            <li>${tx('Bookmarked Questions & Completed Chapter Checkmarks', 'बुकमार्क किए गए प्रश्न और पूर्ण अध्यायों की सूची')}</li>
          </ul>
          <p style="margin-top:8px;">${tx(
            'This data stays strictly on your device and can be cleared anytime through your browser settings.',
            'यह डेटा केवल आपके डिवाइस पर रहता है और आप इसे ब्राउज़र सेटिंग्स से कभी भी हटा सकते हैं।'
          )}</p>
        </div>

        <div class="info-box">
          <h2>${tx('3. Third-Party Services, Fonts & Advertising', '3. तृतीय-पक्ष सेवाएँ, फ़ॉन्ट और विज्ञापन')}</h2>
          <p>${tx(
            'School Learners loads web fonts (such as Google Fonts) and may use standard analytics or third-party advertising partners (such as Google AdSense) in the future to keep educational resources free. Standard server logs (such as IP address, browser type, and requested page) are processed automatically by our hosting provider solely for security and performance.',
            'बेहतर पठनीयता के लिए वेबसाइट Google Fonts का उपयोग करती है और अध्ययन सामग्री को निःशुल्क बनाए रखने हेतु भविष्य में Google AdSense या सामान्य एनालिटिक्स का उपयोग कर सकती है। सुरक्षा और प्रदर्शन के लिए होस्टिंग सर्वर सामान्य तकनीकी लॉग संसाधित कर सकता है।'
          )}</p>
        </div>

        <div class="info-box">
          <h2>${tx('4. Children’s Privacy & External Links', '4. बच्चों की सुरक्षा और बाहरी लिंक')}</h2>
          <p>${tx(
            'Our content is designed for Class 6 to 10 school students in a safe, clean educational format without user-generated public chats or intrusive forms. If you follow external links (for example, to email apps), those services operate under their own privacy policies.',
            'हमारी सामग्री कक्षा 6 से 10 तक के विद्यार्थियों के लिए सुरक्षित शैक्षिक वातावरण में बनाई गई है। यदि आप बाहरी लिंक (जैसे ईमेल ऐप) खोलते हैं, तो उन पर संबंधित सेवा की नीति लागू होती है।'
          )}</p>
        </div>

        <div class="info-box">
          <h2>${tx('5. Contact & Policy Updates', '5. संपर्क और नीति में बदलाव')}</h2>
          <p>${tx(
            'We may update this Privacy Policy from time to time. If you have any privacy questions or concerns, please contact us at ',
            'हम समय-समय पर इस नीति को अपडेट कर सकते हैं। किसी भी प्रश्न या जानकारी के लिए हमसे संपर्क करें: '
          )}<strong><a href="mailto:schoollearners07@gmail.com">schoollearners07@gmail.com</a></strong>.</p>
        </div>
      </article>
    </div>
  `;
}

function renderHtmlSitemapView() {
  const classes = getCatalogClasses();
  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">${tx('HTML Sitemap', 'HTML साइटमैप')}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${tx('Complete Crawl Directory • Classes 6–10', 'संपूर्ण अध्याय सूची • कक्षा 6–10')}</span>
          <h1>${tx('School Learners HTML Sitemap', 'School Learners HTML साइटमैप')}</h1>
          <p>${tx('Direct links to every Class, Subject, Chapter Solution, Note, Summary, and Practice Quiz.', 'हर कक्षा, विषय, अध्याय समाधान, नोट्स, सारांश और क्विज़ के सीधे लिंक।')}</p>
        </div>
        <a href="/" class="btn">${tx('← Back to Home', '← होम पर वापस जाएं')}</a>
      </section>

      <section class="info-page-card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
          <h2 style="margin:0;">${tx('Core, Resource & Policy Pages', 'मुख्य, संसाधन व नीति पृष्ठ')}</h2>
          <span class="pill-tag">9 ${tx('Pages', 'पृष्ठ')}</span>
        </div>
        <div class="sitemap-subject-grid">
          <div class="info-box">
            <h3>${tx('Main & Study Hubs', 'मुख्य व अध्ययन हब')}</h3>
            <ul class="policy-list">
              <li><a href="/">Home — NCERT Solutions for Class 6 to 10</a></li>
              <li><a href="/class/10/pyq">${tx('Class 10 Previous Year Papers (CBSE 2022–2026)', 'कक्षा 10 पिछले वर्षों के प्रश्न पत्र (CBSE 2022–2026)')}</a></li>
              <li><a href="/resource/solutions">${tx('NCERT Solutions Hub (Class 6 to 10)', 'NCERT समाधान हब (कक्षा 6 से 10)')}</a></li>
              <li><a href="/resource/notes">${tx('Revision Notes & Summary Hub', 'रिवीजन नोट्स व सारांश हब')}</a></li>
              <li><a href="/resource/quiz">${tx('Practice MCQs & Chapter Quizzes', 'अभ्यास MCQ क्विज़')}</a></li>
              <li><a href="/resource/print">${tx('Printable NCERT Study Sheets (PDF)', 'प्रिंटेबल NCERT स्टडी शीट (PDF)')}</a></li>
            </ul>
          </div>
          <div class="info-box">
            <h3>${tx('About & Legal Pages', 'जानकारी व कानूनी पृष्ठ')}</h3>
            <ul class="policy-list">
              <li><a href="/about">${tx('About School Learners', 'School Learners के बारे में')}</a></li>
              <li><a href="/contact">${tx('Contact School Learners', 'School Learners से संपर्क करें')}</a></li>
              <li><a href="/privacy-policy">${tx('Privacy Policy — School Learners', 'गोपनीयता नीति — School Learners')}</a></li>
            </ul>
          </div>
        </div>
      </section>

      ${classes
        .map(
          (cls) => `
          <section class="info-page-card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
              <h2 style="margin:0;"><a href="/class/${cls.id}">${escapeHtml(cls.name)} NCERT Solutions</a></h2>
              <span class="pill-tag">${cls.subjects.length} ${tx('Subjects', 'विषय')}</span>
            </div>
            <div class="sitemap-subject-grid">
              ${cls.subjects
                .map((rawSubj) => {
                  const subj = localizeSubject(cls.id, rawSubj, state.medium);
                  const isSumm = isSummarySubject(subj);
                  const notesSlug = chapterNotesSlug(subj);
                  return `
                    <div class="info-box">
                      <h3><a href="/class/${cls.id}/${subj.id}">${subj.icon} ${escapeHtml(cls.name)} ${escapeHtml(subj.name)}</a></h3>
                      <p style="font-size:0.82rem; margin:0 0 8px;">${escapeHtml(subj.book)}</p>
                      <ul class="policy-list">
                        ${subj.chapters
                          .map(
                            (ch) => `
                            <li>
                              <a href="/class/${cls.id}/${subj.id}/${ch.id}">Ch ${ch.number}: ${escapeHtml(ch.title)}</a>
                              (<a href="/class/${cls.id}/${subj.id}/${ch.id}/${notesSlug}">${isSumm ? tx('Summary', 'सारांश') : tx('Notes', 'नोट्स')}</a>${(ch.quizCount ?? 0) > 0 ? ` • <a href="/class/${cls.id}/${subj.id}/${ch.id}/quiz">${tx('Quiz', 'क्विज़')}</a>` : ''})
                            </li>`
                          )
                          .join('')}
                      </ul>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </section>`
        )
        .join('')}
    </div>
  `;
}

function classifySeoRoute(routePath) {
  if (routePath === '/' || routePath === '/sitemap') return 'core';
  if (routePath.startsWith('/resource/')) return 'resource';
  if (routePath === '/about' || routePath === '/contact' || routePath === '/privacy-policy') return 'static';
  const segs = routePath.split('/').filter(Boolean);
  if (segs[0] === 'class') {
    if (segs[1] === '10' && segs[2] === 'pyq') return 'pyq';
    if (segs.length === 2) return 'class';
    if (segs.length === 3) return 'subject';
    if (segs.length === 4) return 'solutions';
    if (segs[4] === 'summary') return 'summary';
    if (segs[4] === 'notes') return 'notes';
    if (segs[4] === 'quiz') return 'quiz';
  }
  return 'other';
}

function getFilteredAdminRoutes(routesMap) {
  const q = state.adminFilterQuery.trim().toLowerCase();
  const clsFilter = state.adminFilterClass;
  const typeFilter = state.adminFilterType;
  const med = state.adminFilterMedium;

  return Object.entries(routesMap)
    .map(([routePath, raw]) => {
      const m = med === 'hi' && raw.hi ? { ...raw, ...raw.hi } : raw;
      const rType = classifySeoRoute(routePath);
      const clsMatch = routePath.match(/^\/class\/(\d+)/);
      const classId = clsMatch ? clsMatch[1] : 'other';
      const audit = computeSeoAudit({
        title: m.title,
        description: m.description,
        focusKeyword: m.focusKeyword || raw.focusKeyword || '',
        pathStr: routePath,
        ogImage: raw.ogImage
      });
      return { routePath, raw, meta: m, rType, classId, audit };
    })
    .filter((item) => {
      if (clsFilter !== 'all' && item.classId !== clsFilter) return false;
      if (typeFilter !== 'all' && item.rType !== typeFilter) return false;
      if (q) {
        const hay = `${item.routePath} ${item.meta.title} ${item.meta.description} ${item.meta.focusKeyword || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
}

function renderAdminSeoItemsHtml(items) {
  if (!items.length) {
    return `<div class="empty-state">No routes matched your filter.</div>`;
  }
  const visible = items.slice(0, 120);
  return `
    ${items.length > 120 ? `<p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 8px;">Showing first <strong>120</strong> of <strong>${items.length}</strong> matching pages. Refine search or filter to narrow down, or click Export CSV for all pages.</p>` : ''}
    ${visible
      .map(({ routePath, raw, meta, rType, audit }) => {
        const fullUrl = `${SITE_ORIGIN}${routePath === '/' ? '/' : routePath}${state.adminFilterMedium === 'hi' && !raw.noindex ? '?medium=hi' : ''}`;
        return `
        <article class="admin-seo-item">
          <div class="admin-seo-item-head">
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
              <span class="seo-score-pill ${audit.score < 80 ? 'warn' : ''}">${audit.score}/100</span>
              <span class="pill-tag primary">${escapeHtml(rType.toUpperCase())}</span>
              <a href="${escapeHtml(routePath)}" class="admin-seo-path">${escapeHtml(routePath)}</a>
              ${raw.noindex ? `<span class="pill-tag">noindex</span>` : ''}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn copy-seo-url-btn" data-copy-url="${escapeHtml(fullUrl)}" style="padding:5px 10px; font-size:0.78rem;">Copy URL</button>
              <a href="${escapeHtml(routePath)}" class="btn" style="padding:5px 10px; font-size:0.78rem;">Open Page →</a>
            </div>
          </div>

          <div class="serp-preview-card">
            <div class="serp-preview-site">School Learners • ${escapeHtml(fullUrl)}</div>
            <div class="serp-preview-title">${escapeHtml(meta.title)}</div>
            <p class="serp-preview-desc">${escapeHtml(meta.description)}</p>
          </div>

          <div class="seo-fields-grid">
            <div class="seo-field-box">
              <div class="seo-field-label"><span>Focus Keyword</span><span>RankMath</span></div>
              <div><code>${escapeHtml(meta.focusKeyword || '—')}</code></div>
            </div>
            <div class="seo-field-box">
              <div class="seo-field-label"><span>SEO Title</span><span>${(meta.title || '').length}/64</span></div>
              <div>${escapeHtml(meta.title)}</div>
            </div>
            <div class="seo-field-box">
              <div class="seo-field-label"><span>Meta Description</span><span>${(meta.description || '').length}/158</span></div>
              <div>${escapeHtml(meta.description)}</div>
            </div>
          </div>

          <div class="seo-checklist-pills">
            ${audit.checks.map((c) => `<span class="seo-check-pill ${c.ok ? '' : 'fail'}">${c.ok ? '✓' : '!'} ${escapeHtml(c.label)}</span>`).join('')}
          </div>
        </article>
      `;
      })
      .join('')}
  `;
}

function renderAdminSeoView(routesMap) {
  const allEntries = Object.entries(routesMap);
  const filtered = getFilteredAdminRoutes(routesMap);
  const totalPages = allEntries.length;
  const withFk = allEntries.filter(([, v]) => Boolean(v.focusKeyword)).length;
  const titleOkCount = allEntries.filter(([, v]) => (v.title || '').length <= 64).length;
  const descOkCount = allEntries.filter(([, v]) => (v.description || '').length <= 158).length;

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">SEO Admin &amp; SERP Inspector</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">Admin Only (noindex) • RankMath-Style SEO Audit</span>
          <h1>SEO Manager — Title, Meta Description &amp; Focus Keyword</h1>
          <p>Har ek page aur chapter ka live Google SERP preview, Focus Keyword, SEO Title, aur Meta Description yahan se inspect aur copy karein.</p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="btn ${state.adminSeoEnabled ? 'btn-success' : 'btn-primary'}" id="toggleLiveInspectorBtn">
            ${state.adminSeoEnabled ? '✓ Live Page SEO Bar: ON' : 'Enable Live SEO Bar on All Pages'}
          </button>
          <button type="button" class="btn btn-orange" id="pingIndexNowBtn">⚡ Ping IndexNow</button>
          <button type="button" class="btn" id="copyPriorityUrlsBtn">Copy Top 12 GSC URLs</button>
          <button type="button" class="btn" id="exportSeoCsvBtn">Export All SEO CSV</button>
        </div>
      </section>
      <div id="adminIndexNowStatus" style="margin-bottom:12px; font-size:0.88rem; font-weight:600; color:var(--primary);" aria-live="polite"></div>

      <div class="admin-seo-stats-grid">
        <div class="admin-seo-stat-card"><strong>${totalPages}</strong><span>Total SEO Pages</span></div>
        <div class="admin-seo-stat-card"><strong>${withFk}/${totalPages}</strong><span>Focus Keywords Ready</span></div>
        <div class="admin-seo-stat-card"><strong>${titleOkCount}/${totalPages}</strong><span>Titles &le; 64 chars</span></div>
        <div class="admin-seo-stat-card"><strong>${descOkCount}/${totalPages}</strong><span>Descriptions &le; 158 chars</span></div>
      </div>

      <div class="admin-seo-toolbar">
        <input type="search" id="adminSeoSearch" placeholder="Search URL, chapter, keyword, title..." value="${escapeHtml(state.adminFilterQuery)}" />
        <select id="adminSeoClassFilter" aria-label="Filter by Class">
          <option value="all"${state.adminFilterClass === 'all' ? ' selected' : ''}>All Classes</option>
          <option value="6"${state.adminFilterClass === '6' ? ' selected' : ''}>Class 6</option>
          <option value="7"${state.adminFilterClass === '7' ? ' selected' : ''}>Class 7</option>
          <option value="8"${state.adminFilterClass === '8' ? ' selected' : ''}>Class 8</option>
          <option value="9"${state.adminFilterClass === '9' ? ' selected' : ''}>Class 9</option>
          <option value="10"${state.adminFilterClass === '10' ? ' selected' : ''}>Class 10</option>
          <option value="other"${state.adminFilterClass === 'other' ? ' selected' : ''}>Home / Sitemap / Static</option>
        </select>
        <select id="adminSeoTypeFilter" aria-label="Filter by Page Type">
          <option value="all"${state.adminFilterType === 'all' ? ' selected' : ''}>All Page Types</option>
          <option value="core"${state.adminFilterType === 'core' ? ' selected' : ''}>Home &amp; HTML Sitemap</option>
          <option value="resource"${state.adminFilterType === 'resource' ? ' selected' : ''}>Resource Hubs (Solutions, Notes, Quiz, Print)</option>
          <option value="static"${state.adminFilterType === 'static' ? ' selected' : ''}>Info &amp; Policy Pages (About, Contact, Privacy)</option>
          <option value="class"${state.adminFilterType === 'class' ? ' selected' : ''}>Class Hubs</option>
          <option value="subject"${state.adminFilterType === 'subject' ? ' selected' : ''}>Subject Hubs</option>
          <option value="pyq"${state.adminFilterType === 'pyq' ? ' selected' : ''}>Class 10 PYQs</option>
          <option value="solutions"${state.adminFilterType === 'solutions' ? ' selected' : ''}>Chapter Solutions</option>
          <option value="summary"${state.adminFilterType === 'summary' ? ' selected' : ''}>Chapter Summaries (EN/HI)</option>
          <option value="notes"${state.adminFilterType === 'notes' ? ' selected' : ''}>Chapter Notes</option>
          <option value="quiz"${state.adminFilterType === 'quiz' ? ' selected' : ''}>Chapter Quizzes</option>
        </select>
        <select id="adminSeoMediumFilter" aria-label="Preview Medium">
          <option value="en"${state.adminFilterMedium === 'en' ? ' selected' : ''}>English SERP Preview</option>
          <option value="hi"${state.adminFilterMedium === 'hi' ? ' selected' : ''}>Hindi (हिंदी) SERP Preview</option>
        </select>
      </div>

      <div id="adminSeoCountLine" style="margin-bottom:12px; font-size:0.9rem; color:var(--text-muted);">
        Showing <strong>${filtered.length}</strong> of <strong>${totalPages}</strong> pages
      </div>
      <div class="admin-seo-list" id="adminSeoList">
        ${renderAdminSeoItemsHtml(filtered)}
      </div>
    </div>
  `;
}

function attachAdminSeoEvents(routesMap) {
  const refreshList = () => {
    const filtered = getFilteredAdminRoutes(routesMap);
    const listEl = document.getElementById('adminSeoList');
    const countEl = document.getElementById('adminSeoCountLine');
    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${Object.keys(routesMap).length}</strong> pages`;
    }
    if (listEl) {
      listEl.innerHTML = renderAdminSeoItemsHtml(filtered);
    }
  };

  document.getElementById('adminSeoSearch')?.addEventListener('input', (e) => {
    state.adminFilterQuery = e.target.value;
    refreshList();
  });
  document.getElementById('adminSeoClassFilter')?.addEventListener('change', (e) => {
    state.adminFilterClass = e.target.value;
    refreshList();
  });
  document.getElementById('adminSeoTypeFilter')?.addEventListener('change', (e) => {
    state.adminFilterType = e.target.value;
    refreshList();
  });
  document.getElementById('adminSeoMediumFilter')?.addEventListener('change', (e) => {
    state.adminFilterMedium = e.target.value;
    refreshList();
  });

  document.getElementById('toggleLiveInspectorBtn')?.addEventListener('click', (e) => {
    state.adminSeoEnabled = !state.adminSeoEnabled;
    saveJSON(STORAGE_KEYS.adminSeo, state.adminSeoEnabled);
    e.currentTarget.textContent = state.adminSeoEnabled ? '✓ Live Page SEO Bar: ON' : 'Enable Live SEO Bar on All Pages';
    e.currentTarget.className = `btn ${state.adminSeoEnabled ? 'btn-success' : 'btn-primary'}`;
    renderAdminSeoLiveBar();
  });

  document.getElementById('exportSeoCsvBtn')?.addEventListener('click', () => {
    const rows = [['URL', 'Type', 'Focus Keyword', 'SEO Title', 'Title Len', 'Meta Description', 'Desc Len', 'Score']];
    const items = getFilteredAdminRoutes(routesMap);
    for (const item of items) {
      const esc = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
      rows.push([
        esc(`${SITE_ORIGIN}${item.routePath}`),
        esc(item.rType),
        esc(item.meta.focusKeyword || ''),
        esc(item.meta.title),
        item.meta.title.length,
        esc(item.meta.description),
        item.meta.description.length,
        item.audit.score
      ]);
    }
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `schoollearners-seo-${state.adminFilterMedium}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById('pingIndexNowBtn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const statusEl = document.getElementById('adminIndexNowStatus');
    btn.disabled = true;
    if (statusEl) statusEl.textContent = 'Submitting URLs to IndexNow (Bing, Yandex, ChatGPT Search)...';
    try {
      const res = await fetch('/api/indexnow/ping', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.ok) {
        if (statusEl) statusEl.textContent = `✅ IndexNow HTTP ${data.status}: Submitted ${data.submitted} URLs cleanly.`;
      } else {
        if (statusEl) statusEl.textContent = `⚠️ IndexNow: ${data.error || data.message || `HTTP ${res.status}`}`;
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = `⚠️ IndexNow error: ${err.message}`;
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('copyPriorityUrlsBtn')?.addEventListener('click', () => {
    const priorityUrls = [
      'https://schoollearners.in/',
      'https://schoollearners.in/class/10',
      'https://schoollearners.in/class/9',
      'https://schoollearners.in/class/8',
      'https://schoollearners.in/class/7',
      'https://schoollearners.in/class/6',
      'https://schoollearners.in/class/10/pyq',
      'https://schoollearners.in/doubts',
      'https://schoollearners.in/sitemap',
      'https://schoollearners.in/class/10/maths',
      'https://schoollearners.in/class/10/science',
      'https://schoollearners.in/class/6/english'
    ].join('\n');
    const statusEl = document.getElementById('adminIndexNowStatus');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(priorityUrls).then(() => {
        if (statusEl) statusEl.textContent = '✅ Top 12 priority URLs copied! Inspect each in Google Search Console -> Request Indexing.';
      });
    }
  });

  document.getElementById('adminSeoList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.copy-seo-url-btn');
    if (!btn) return;
    const url = btn.dataset.copyUrl;
    if (url && navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        btn.textContent = '✓ Copied';
        setTimeout(() => {
          btn.textContent = 'Copy URL';
        }, 1400);
      });
    }
  });
}

function redirectHome() {
  navigateTo('/', true);
}

function renderClass10PyqPromo(compact = false) {
  return `
    <a href="/class/10/pyq" class="pyq-promo-banner ${compact ? 'is-compact' : ''}">
      <div class="pyq-promo-left">
        <span class="pyq-promo-icon" aria-hidden="true">📄</span>
        <div>
          <div class="pyq-promo-title-row">
            <span class="pill-tag primary">${tx('Class 10 Only • Official CBSE', 'केवल कक्षा 10 • आधिकारिक CBSE')}</span>
            <span class="pill-tag">${tx('2022–2026 • 565 Papers', '2022–2026 • 565 पेपर')}</span>
          </div>
          <h3>${tx('CBSE Class 10 Previous Year Question Papers', 'CBSE कक्षा 10 पिछले वर्षों के प्रश्न-पत्र (PYQs)')}</h3>
          <p>${tx('Direct official Main Board, Second Board & Compartment PDF/ZIP downloads for Maths, Science, SST, English, Hindi & all CBSE subjects.', 'गणित, विज्ञान, सामाजिक विज्ञान, अंग्रेजी, हिंदी सहित सभी CBSE विषयों के आधिकारिक बोर्ड व कम्पार्टमेंट पेपर डाउनलोड करें।')}</p>
        </div>
      </div>
      <span class="btn btn-primary pyq-promo-cta">${tx('Open Class 10 PYQs →', 'कक्षा 10 PYQs खोलें →')}</span>
    </a>
  `;
}

function renderExplorerPanel(rawCls) {
  const cls = localizeClass(rawCls, state.medium);
  const chWord = tx('Ch', 'अध्याय');
  const chsWord = tx('Chs', 'अध्याय');
  return `
    <div class="explorer-header-bar">
      <div>
        <h3>${escapeHtml(cls.name)} ${tx('CBSE & NCERT Syllabus', 'CBSE और NCERT पाठ्यक्रम')}</h3>
        <p>${escapeHtml(cls.tagline)}</p>
      </div>
      <div class="explorer-header-actions">
        ${cls.id === '10' ? `<a href="/class/10/pyq" class="btn btn-orange">📄 ${tx('Class 10 Board PYQs (2022–26)', 'कक्षा 10 बोर्ड PYQs (2022–26)')}</a>` : ''}
        <a href="/class/${cls.id}" class="btn btn-primary">${tx(`Explore All ${cls.name} Subjects →`, `${cls.name} के सभी विषय देखें →`)}</a>
      </div>
    </div>
    <div class="explorer-subjects-grid">
      ${cls.subjects
        .map((rawSubj) => {
          const subj = localizeSubject(cls.id, rawSubj, state.medium);
          return `
          <div class="explorer-subject-card">
            <div class="explorer-subject-head">
              <a href="/class/${cls.id}/${subj.id}" class="explorer-subject-title">
                <span>${subj.icon}</span>
                <span>${escapeHtml(subj.name)}</span>
              </a>
              <span class="pill-tag">${subj.chapters.length} ${subj.chapters.length === 1 ? chWord : chsWord}</span>
            </div>
            <div class="explorer-chapter-links">
              ${subj.chapters
                .map((rawCh) => {
                  const ch = localizeCatalogChapter(cls.id, subj.id, rawCh, state.medium);
                  return `
                  <a href="/class/${cls.id}/${subj.id}/${ch.id}" class="explorer-ch-pill" title="${escapeHtml(ch.title)}">
                    ${chWord} ${ch.number}: ${escapeHtml(ch.title)}
                  </a>
                `;
                })
                .join('')}
            </div>
          </div>
        `;
        })
        .join('')}
    </div>
  `;
}

function renderHome() {
  const stats = getDatasetStats();
  const completedCount = state.completedChapters.size;
  const pct = stats.chaptersCount ? Math.round((completedCount / stats.chaptersCount) * 100) : 0;
  const featured = getFeaturedChapters();
  const activeExplorerCls = getCatalogClassById(state.explorerClassId) || getCatalogClasses()[getCatalogClasses().length - 1];
  const hi = state.medium === 'hi';
  const cls10Subjects = (getCatalogClassById('10')?.subjects || []).map((s) => localizeSubject('10', s, state.medium));

  return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="hero-eyebrow">${tx('✨ 100% Free CBSE & NCERT Hub • Classes 6 to 10', '✨ 100% निःशुल्क CBSE और NCERT पोर्टल • कक्षा 6 से 10')}</span>
          <h1>${
            hi
              ? 'बेहतर सीखें, <span class="highlight">CBSE परीक्षाओं</span> में उच्च अंक पाएं'
              : 'Learn Smarter, Score Higher in <span class="highlight">CBSE Exams</span>'
          }</h1>
          <p class="hero-sub">
            ${tx(
              'Step-by-step NCERT Solutions, quick revision notes, formula sheets, and chapter MCQs built exclusively for CBSE Class 6, 7, 8, 9, and 10 students.',
              'कक्षा 6, 7, 8, 9 और 10 के विद्यार्थियों के लिए चरणबद्ध NCERT समाधान, त्वरित रिवीजन नोट्स, सूत्र शीट और अभ्यास प्रश्नोत्तरी।'
            )}
          </p>
          <form class="hero-search-bar" id="heroSearchForm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" id="heroSearchInput" placeholder="${tx(
              'Search chapter or topic...',
              'अध्याय या विषय खोजें...'
            )}" autocomplete="off" />
            <button type="submit">${tx('Search', 'खोजें')}</button>
          </form>
          <div class="trending-row">
            <span>${tx('Popular:', 'लोकप्रिय:')}</span>
            <button type="button" class="trending-chip" data-trend="Quadratic">${tx('Quadratic Equations', 'द्विघात समीकरण')}</button>
            <button type="button" class="trending-chip" data-trend="Ohm">${tx("Ohm's Law", 'ओम का नियम')}</button>
            <button type="button" class="trending-chip" data-trend="Trigonometry">${tx('Trigonometry', 'त्रिकोणमिति')}</button>
            <button type="button" class="trending-chip" data-trend="${hi ? 'पृथ्वी' : 'Fractions'}">${tx('Fractions', 'पृथ्वी व मानचित्र')}</button>
          </div>
          <div class="hero-cta-row">
            <a href="/class/10" class="btn btn-orange">${tx('Start Class 10 Prep →', 'कक्षा 10 की तैयारी शुरू करें →')}</a>
            <a href="/class/10/pyq" class="btn btn-primary">📄 ${tx('Class 10 CBSE PYQs', 'कक्षा 10 बोर्ड PYQs')}</a>
            <a href="/doubts" class="btn">💬 ${tx('Ask a Doubt (Q&A)', 'अपना प्रश्न पूछें (Q&A)')}</a>
            <a href="#cbse-classes" class="btn" id="scrollToClassesBtn">${tx('Browse Class 6–10', 'कक्षा 6–10 देखें')}</a>
          </div>
        </div>

        <aside class="hero-stats-card" aria-label="${tx('CBSE Quick Finder and Progress', 'त्वरित खोज और प्रगति')}">
          <div class="stats-card-title">
            <span>${tx('CBSE Quick Finder', 'त्वरित विषय खोज')}</span>
            <span class="pill-tag primary">${tx('Class 6–10', 'कक्षा 6–10')}</span>
          </div>
          <form class="quick-finder-box" id="quickFinderForm">
            <div class="quick-finder-row">
              <select class="finder-select" id="finderClassSelect" aria-label="${tx('Select CBSE Class', 'कक्षा चुनें')}">
                ${getCatalogClasses().map((c) => {
                  const lc = localizeClass(c, state.medium);
                  return `<option value="${lc.id}" ${lc.id === '10' ? 'selected' : ''}>${escapeHtml(lc.name)}</option>`;
                }).join('')}
              </select>
              <select class="finder-select" id="finderSubjectSelect" aria-label="${tx('Select Subject', 'विषय चुनें')}">
                ${cls10Subjects.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join('')}
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center;">${tx('Open NCERT Solutions →', 'NCERT समाधान खोलें →')}</button>
          </form>

          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-value">${stats.classesCount}</div>
              <div class="stat-label">${tx('CBSE Classes (6–10)', 'CBSE कक्षाएं (6–10)')}</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${stats.chaptersCount}</div>
              <div class="stat-label">${tx('Solved Chapters', 'हल किए गए अध्याय')}</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${stats.questionsCount}+</div>
              <div class="stat-label">${tx('Step-by-Step Q&As', 'चरणबद्ध प्रश्न-उत्तर')}</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">100%</div>
              <div class="stat-label">${tx('Free & Board Focused', 'निःशुल्क व परीक्षा उपयोगी')}</div>
            </div>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-row">
              <span>${tx('Your Study Progress', 'आपकी अध्ययन प्रगति')}</span>
              <span>${completedCount} / ${stats.chaptersCount} ${tx('chapters', 'अध्याय')} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="section-block container">
      <div class="section-header">
        <div>
          <h2>${tx('Free CBSE Study Materials', 'निःशुल्क CBSE अध्ययन सामग्री')}</h2>
          <p>${tx('Everything you need for daily school homework, unit tests, and CBSE Board exams.', 'दैनिक होमवर्क, यूनिट टेस्ट और CBSE बोर्ड परीक्षाओं की संपूर्ण तैयारी।')}</p>
        </div>
      </div>
      <div class="resource-strip-grid">
        <a href="/resource/solutions" class="resource-card">
          <span class="resource-icon" aria-hidden="true">📘</span>
          <h3>${tx('NCERT Solutions', 'NCERT समाधान')}</h3>
          <p>${tx('Clear step-by-step solved exercise & in-text questions written in CBSE marking style.', 'CBSE अंक योजना के अनुसार अभ्यास व पाठ-गत प्रश्नों के स्पष्ट हल।')}</p>
          <span class="resource-cta">${tx('View Solutions →', 'समाधान देखें →')}</span>
        </a>
        <a href="/resource/notes" class="resource-card">
          <span class="resource-icon" aria-hidden="true">📝</span>
          <h3>${tx('Revision Notes & Formulas', 'रिवीजन नोट्स और सूत्र')}</h3>
          <p>${tx('Crisp chapter summaries, chemical equations, and math formulas for fast exam revision.', 'त्वरित रिवीजन के लिए संक्षिप्त अध्याय सारांश, समीकरण और महत्वपूर्ण सूत्र।')}</p>
          <span class="resource-cta">${tx('Open Formula Sheets →', 'सूत्र शीट खोलें →')}</span>
        </a>
        <a href="/resource/quiz" class="resource-card">
          <span class="resource-icon" aria-hidden="true">🎯</span>
          <h3>${tx('Practice MCQs & Quizzes', 'अभ्यास MCQ और क्विज़')}</h3>
          <p>${tx('Test your chapter clarity immediately with CBSE-pattern MCQs and instant explanations.', 'CBSE पैटर्न के MCQ और तुरंत व्याख्या के साथ अपनी समझ की जाँच करें।')}</p>
          <span class="resource-cta">${tx('Take a Chapter Quiz →', 'अध्याय क्विज़ दें →')}</span>
        </a>
        <a href="/resource/print" class="resource-card">
          <span class="resource-icon" aria-hidden="true">🖨️</span>
          <h3>${tx('Printable Study Sheets', 'प्रिंटेबल स्टडी शीट')}</h3>
          <p>${tx('Save any chapter’s complete Q&A solutions as a clean PDF using one-click Print / PDF.', 'किसी भी अध्याय के प्रश्न-उत्तर को एक क्लिक में साफ PDF के रूप में सेव करें।')}</p>
          <span class="resource-cta">${tx('Try Study Print →', 'स्टडी प्रिंट आज़माएं →')}</span>
        </a>
      </div>
      ${renderClass10PyqPromo(true)}
    </section>

    <section class="section-block container" id="cbse-explorer">
      <div class="section-header">
        <div>
          <h2>${tx('Explore CBSE Syllabus by Class', 'कक्षा के अनुसार पाठ्यक्रम देखें')}</h2>
          <p>${tx('Switch between Class 6 to Class 10 to jump straight to any subject or chapter.', 'किसी भी विषय या अध्याय पर सीधे जाने के लिए कक्षा 6 से 10 चुनें।')}</p>
        </div>
      </div>
      <div class="explorer-shell">
        <div class="explorer-tabs" role="tablist" aria-label="${tx('Select Class to Explore', 'कक्षा चुनें')}">
          ${getCatalogClasses().map((rawCls) => {
            const cls = localizeClass(rawCls, state.medium);
            return `
            <button type="button" class="explorer-tab ${cls.id === activeExplorerCls.id ? 'active' : ''}" data-explorer-class="${cls.id}" role="tab" aria-selected="${cls.id === activeExplorerCls.id}">
              ${escapeHtml(cls.name)}
            </button>
          `;
          }).join('')}
        </div>
        <div id="explorerPanel">
          ${renderExplorerPanel(activeExplorerCls)}
        </div>
      </div>
    </section>

    <section class="section-block container" id="cbse-classes">
      <div class="section-header">
        <div>
          <h2>${tx('Choose Your CBSE Class', 'अपनी CBSE कक्षा चुनें')}</h2>
          <p>${tx('Dedicated NCERT modules for Maths, Science, Social Science, English, and Hindi.', 'गणित, विज्ञान, सामाजिक विज्ञान, अंग्रेजी और हिंदी के लिए समर्पित NCERT मॉड्यूल।')}</p>
        </div>
      </div>
      <div class="classes-grid">
        ${getCatalogClasses().map((rawCls) => {
          const cls = localizeClass(rawCls, state.medium);
          const chCount = cls.subjects.reduce((acc, s) => acc + s.chapters.length, 0);
          return `
            <a href="/class/${cls.id}" class="class-card" style="--card-accent: ${cls.accent}; --card-soft: ${cls.soft}">
              <span class="class-badge">${escapeHtml(cls.shortLabel || `${cls.id}th`)}</span>
              <h3>${escapeHtml(cls.name)}</h3>
              <p>${escapeHtml(cls.tagline)}</p>
              <div class="class-meta">
                <span>${cls.subjects.length} ${tx('Subjects', 'विषय')} • ${chCount} ${tx('Chapters', 'अध्याय')}</span>
                <span>${tx('Open →', 'खोलें →')}</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>
    </section>

    <section class="section-block container">
      <div class="section-header">
        <div>
          <h2>${tx('Popular CBSE Chapters', 'लोकप्रिय CBSE अध्याय')}</h2>
          <p>${tx('High-weightage chapters students revise most before unit tests and board exams.', 'यूनिट टेस्ट और बोर्ड परीक्षाओं से पहले सबसे अधिक दोहराए जाने वाले प्रमुख अध्याय।')}</p>
        </div>
      </div>
      <div class="quick-chapters-grid">
        ${featured
          .map(({ cls: rawCls, subj: rawSubj, ch: rawCh }) => {
            const cls = localizeClass(rawCls, state.medium);
            const subj = localizeSubject(rawCls.id, rawSubj, state.medium);
            const ch = localizeCatalogChapter(rawCls.id, rawSubj.id, rawCh, state.medium);
            const done = state.completedChapters.has(chapterKey(cls.id, subj.id, ch.id));
            return `
              <a href="/class/${cls.id}/${subj.id}/${ch.id}" class="chapter-preview-card">
                <div class="tag-row">
                  <span class="pill-tag primary">${escapeHtml(cls.name)}</span>
                  <span class="pill-tag">${escapeHtml(subj.name)}</span>
                  ${done ? `<span class="pill-tag success">${tx('✓ Completed', '✓ पूर्ण')}</span>` : ''}
                </div>
                <h3>${tx('Ch', 'अध्याय')} ${ch.number}: ${escapeHtml(ch.title)}</h3>
                <p>${escapeHtml(ch.summary)}</p>
              </a>
            `;
          })
          .join('')}
      </div>
    </section>

    <section class="section-block container">
      <div class="section-header">
        <div>
          <h2>${tx('Why CBSE Students Prefer School Learners', 'विद्यार्थी School Learners क्यों पसंद करते हैं')}</h2>
          <p>${tx('Focused purely on CBSE Class 6–10 mastery — zero distractions, zero clutter.', 'पूरी तरह CBSE कक्षा 6–10 की तैयारी पर केंद्रित — बिना किसी भटकाव के।')}</p>
        </div>
      </div>
      <div class="benefits-grid">
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">✅</span>
          <h3>${tx('Latest NCERT Aligned', 'नवीनतम NCERT अनुरूप')}</h3>
          <p>${tx('Every chapter follows the latest CBSE & NCERT textbook structure across all 5 core subjects.', 'प्रत्येक अध्याय नवीनतम CBSE व NCERT पाठ्यपुस्तक संरचना के अनुसार तैयार है।')}</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">💡</span>
          <h3>${tx('Step-by-Step Clarity', 'स्पष्ट व सटीक उत्तर')}</h3>
          <p>${tx('Solutions explain formulas, substitutions, and final answers just like full-marks board papers.', 'उत्तरों में सूत्र, मुख्य बिंदु और सटीक निष्कर्ष बोर्ड परीक्षा शैली में लिखे गए हैं।')}</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">🌙</span>
          <h3>${tx('Night Study & Bookmarks', 'डार्क मोड और बुकमार्क')}</h3>
          <p>${tx('Save tough questions to My Study Corner, mark finished chapters, and study comfortably in Dark Mode.', 'कठिन प्रश्नों को स्टडी कॉर्नर में सेव करें और डार्क मोड में आराम से पढ़ें।')}</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">⚡</span>
          <h3>${tx('Fast on Any Phone', 'हर मोबाइल पर तेज़')}</h3>
          <p>${tx('Lightweight pages load instantly even on slow mobile networks with zero popups or sign-up walls.', 'हल्के पेज धीमे नेटवर्क पर भी तुरंत खुलते हैं — बिना किसी लॉगिन या पॉपअप के।')}</p>
        </div>
      </div>
    </section>

    <section class="section-block container">
      <div class="section-header">
        <div>
          <h2>${tx('Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न (FAQ)')}</h2>
          <p>${tx('Quick answers for CBSE Class 6 to 10 students and parents.', 'CBSE कक्षा 6 से 10 के विद्यार्थियों और अभिभावकों के लिए त्वरित उत्तर।')}</p>
        </div>
      </div>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>${tx('Is School Learners completely free for CBSE Class 6 to 10?', 'क्या School Learners कक्षा 6 से 10 के लिए पूरी तरह निःशुल्क है?')}</summary>
          <div class="faq-answer">${tx(
            'Yes! All NCERT solutions, chapter revision notes, formula sheets, and MCQ quizzes for Classes 6, 7, 8, 9, and 10 are 100% free with no login or subscription required.',
            'हाँ! कक्षा 6, 7, 8, 9 और 10 के सभी NCERT समाधान, नोट्स, सूत्र शीट और MCQ क्विज़ बिना किसी लॉगिन या शुल्क के 100% निःशुल्क हैं।'
          )}</div>
        </details>
        <details class="faq-item">
          <summary>${tx('Which subjects are covered under School Learners?', 'School Learners में कौन-कौन से विषय शामिल हैं?')}</summary>
          <div class="faq-answer">${tx(
            'Each class (6 to 10) covers Mathematics, Science, Social Science (History, Geography, Civics/Political Science), English, and Hindi based on NCERT textbooks.',
            'प्रत्येक कक्षा (6 से 10) में गणित, विज्ञान, सामाजिक विज्ञान (इतिहास, भूगोल, नागरिक शास्त्र, अर्थशास्त्र), अंग्रेजी और हिंदी शामिल हैं।'
          )}</div>
        </details>
        <details class="faq-item">
          <summary>${tx('How can I switch between English and Hindi medium?', 'अंग्रेजी और हिंदी माध्यम के बीच कैसे बदलें?')}</summary>
          <div class="faq-answer">${tx(
            'Use the <strong>English / हिंदी</strong> switch button at the top bar anytime to switch the interface and available Hindi medium content across the website.',
            'आप ऊपर हेडर में दिए <strong>English / हिंदी</strong> स्विच बटन से कभी भी पूरी वेबसाइट और उपलब्ध हिंदी माध्यम अध्याय देख सकते हैं।'
          )}</div>
        </details>
        <details class="faq-item">
          <summary>${tx('Can I save important questions or print chapter solutions as PDF?', 'क्या मैं महत्वपूर्ण प्रश्न सेव कर सकता हूँ या PDF प्रिंट ले सकता हूँ?')}</summary>
          <div class="faq-answer">${tx(
            'Yes! Click <strong>☆ Save</strong> on any question to add it to your Study Corner bookmarks, or click <strong>Print / PDF</strong> inside a chapter to save a clean study sheet.',
            'हाँ! किसी भी प्रश्न पर <strong>☆ सहेजें</strong> दबाकर उसे स्टडी कॉर्नर में सेव करें या अध्याय के अंदर <strong>प्रिंट / PDF</strong> से स्टडी शीट सेव करें।'
          )}</div>
        </details>
      </div>
    </section>
  `;
}

function attachHomeEvents() {
  const form = document.getElementById('heroSearchForm');
  const input = document.getElementById('heroSearchInput');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      openSearchModal(input.value.trim());
    });
  }

  document.querySelectorAll('.trending-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      openSearchModal(chip.dataset.trend || '');
    });
  });

  const scrollBtn = document.getElementById('scrollToClassesBtn');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('cbse-classes')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const finderClassSelect = document.getElementById('finderClassSelect');
  const finderSubjectSelect = document.getElementById('finderSubjectSelect');
  if (finderClassSelect && finderSubjectSelect) {
    finderClassSelect.addEventListener('change', () => {
      const cls = getCatalogClassById(finderClassSelect.value);
      if (!cls) return;
      const prev = finderSubjectSelect.value;
      finderSubjectSelect.innerHTML = cls.subjects
        .map((s) => {
          const ls = localizeSubject(cls.id, s, state.medium);
          return `<option value="${ls.id}">${escapeHtml(ls.name)}</option>`;
        })
        .join('');
      if (cls.subjects.some((s) => s.id === prev)) {
        finderSubjectSelect.value = prev;
      }
    });
  }

  const finderForm = document.getElementById('quickFinderForm');
  if (finderForm) {
    finderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const classId = document.getElementById('finderClassSelect')?.value || '10';
      const subjectId = document.getElementById('finderSubjectSelect')?.value || 'maths';
      navigateTo(`/class/${classId}/${subjectId}`);
    });
  }

  document.querySelectorAll('[data-resource-tab]').forEach((card) => {
    card.addEventListener('click', () => {
      state.activeTab = card.dataset.resourceTab || 'solutions';
    });
  });

  document.querySelectorAll('[data-explorer-class]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.explorerClassId = tab.dataset.explorerClass;
      const cls = getCatalogClassById(state.explorerClassId);
      const panel = document.getElementById('explorerPanel');
      if (cls && panel) {
        document.querySelectorAll('[data-explorer-class]').forEach((t) => {
          const active = t.dataset.explorerClass === state.explorerClassId;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panel.innerHTML = renderExplorerPanel(cls);
      }
    });
  });
}

function renderResourceView(topic) {
  const classes10To6 = [...getCatalogClasses()].reverse().map((c) => localizeClass(c, state.medium));
  const topics = getResourceTopics();

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">${escapeHtml(topic.title)}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${tx('CBSE • Class 10 to Class 6', 'CBSE • कक्षा 10 से कक्षा 6')}</span>
          <h1>${topic.icon} ${escapeHtml(topic.title)}</h1>
          <p>${escapeHtml(topic.subtitle)}</p>
        </div>
        <a href="/" class="btn">${tx('← Back to Home', '← होम पर वापस जाएं')}</a>
      </section>

      <div class="resource-topic-tabs" role="navigation" aria-label="${tx('Study Material Categories', 'अध्ययन सामग्री श्रेणियाँ')}">
        ${Object.values(topics)
          .map(
            (t) => `
            <a href="/resource/${t.id}" class="explorer-tab ${t.id === topic.id ? 'active' : ''}">
              ${t.icon} ${escapeHtml(t.title)}
            </a>
          `
          )
          .join('')}
      </div>

      <div class="resource-classes-grid">
        <section class="info-page-card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
          <h2 style="margin:0;">${tx('Core, Resource & Policy Pages', 'मुख्य, संसाधन व नीति पृष्ठ')}</h2>
          <span class="pill-tag">9 ${tx('Pages', 'पृष्ठ')}</span>
        </div>
        <div class="sitemap-subject-grid">
          <div class="info-box">
            <h3>${tx('Main & Study Hubs', 'मुख्य व अध्ययन हब')}</h3>
            <ul class="policy-list">
              <li><a href="/">Home — NCERT Solutions for Class 6 to 10</a></li>
              <li><a href="/class/10/pyq">${tx('Class 10 Previous Year Papers (CBSE 2022–2026)', 'कक्षा 10 पिछले वर्षों के प्रश्न पत्र (CBSE 2022–2026)')}</a></li>
              <li><a href="/resource/solutions">${tx('NCERT Solutions Hub (Class 6 to 10)', 'NCERT समाधान हब (कक्षा 6 से 10)')}</a></li>
              <li><a href="/resource/notes">${tx('Revision Notes & Summary Hub', 'रिवीजन नोट्स व सारांश हब')}</a></li>
              <li><a href="/resource/quiz">${tx('Practice MCQs & Chapter Quizzes', 'अभ्यास MCQ क्विज़')}</a></li>
              <li><a href="/resource/print">${tx('Printable NCERT Study Sheets (PDF)', 'प्रिंटेबल NCERT स्टडी शीट (PDF)')}</a></li>
            </ul>
          </div>
          <div class="info-box">
            <h3>${tx('About & Legal Pages', 'जानकारी व कानूनी पृष्ठ')}</h3>
            <ul class="policy-list">
              <li><a href="/about">${tx('About School Learners', 'School Learners के बारे में')}</a></li>
              <li><a href="/contact">${tx('Contact School Learners', 'School Learners से संपर्क करें')}</a></li>
              <li><a href="/privacy-policy">${tx('Privacy Policy — School Learners', 'गोपनीयता नीति — School Learners')}</a></li>
            </ul>
          </div>
        </div>
      </section>

      ${classes10To6
          .map((cls) => {
            const chCount = cls.subjects.reduce((acc, s) => acc + s.chapters.length, 0);
            return `
              <section class="resource-class-card" style="--card-accent: ${cls.accent}; --card-soft: ${cls.soft}">
                <div class="resource-class-head">
                  <div class="resource-class-title-wrap">
                    <span class="class-badge">${escapeHtml(cls.shortLabel || `${cls.id}th`)}</span>
                    <div>
                      <h2>${escapeHtml(cls.name)} ${escapeHtml(topic.title)}</h2>
                      <p>${escapeHtml(cls.tagline)}</p>
                    </div>
                  </div>
                  <span class="pill-tag">${cls.subjects.length} ${tx('Subjects', 'विषय')} • ${chCount} ${tx('Chapters', 'अध्याय')}</span>
                </div>

                <div class="resource-subject-buttons">
                  ${cls.subjects
                    .map((rawSubj) => {
                      const subj = localizeSubject(cls.id, rawSubj, state.medium);
                      const btnSuffix = topic.id === 'notes' && isSummarySubject(subj) ? tx('Summary', 'सारांश') : topic.buttonSuffix;
                      return `
                      <a href="/class/${cls.id}/${subj.id}" class="subject-action-btn" data-set-tab="${topic.tab}">
                        <span class="subject-action-left">
                          <span aria-hidden="true">${subj.icon}</span>
                          <span>${escapeHtml(subj.name)} ${escapeHtml(btnSuffix)}</span>
                        </span>
                        <span class="subject-action-arrow" aria-hidden="true">→</span>
                      </a>
                    `;
                    })
                    .join('')}
                </div>
              </section>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function attachResourceEvents(topic) {
  document.querySelectorAll('[data-set-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.setTab || topic.tab || 'solutions';
    });
  });
}

function getFilteredPyqExams(pyqMod) {
  const exams = pyqMod.CLASS_10_PYQ_EXAMS || [];
  const q = (state.pyqSearchQuery || '').trim().toLowerCase();
  const coreOnly = state.pyqCoreOnly || state.pyqExamId === 'all-core';

  const targetExams =
    state.pyqExamId === 'all' || state.pyqExamId === 'all-core'
      ? exams
      : exams.filter((ex) => ex.id === state.pyqExamId);

  return targetExams
    .map((ex) => {
      const filteredPapers = ex.papers.filter((p) => {
        if (coreOnly && !p.core) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.raw.toLowerCase().includes(q) ||
          (p.nameHi && p.nameHi.toLowerCase().includes(q)) ||
          ex.title.toLowerCase().includes(q) ||
          ex.year.includes(q)
        );
      });
      return { ...ex, papers: filteredPapers };
    })
    .filter((ex) => ex.papers.length > 0);
}

function renderClass10PyqList(pyqMod) {
  const filteredExams = getFilteredPyqExams(pyqMod);
  const totalShown = filteredExams.reduce((acc, ex) => acc + ex.papers.length, 0);

  if (totalShown === 0) {
    return `
      <div class="empty-state">
        <p>${tx('No Class 10 question papers match your current filter.', 'आपके फ़िल्टर से कोई कक्षा 10 प्रश्न-पत्र नहीं मिला।')}</p>
        <button type="button" class="btn btn-primary" id="pyqResetFiltersBtn">${tx('Reset Filters', 'फ़िल्टर रीसेट करें')}</button>
      </div>
    `;
  }

  return `
    <div class="pyq-results-meta">
      <span>${tx('Showing', 'दिखाए जा रहे हैं')} <strong>${totalShown}</strong> ${totalShown === 1 ? tx('official CBSE paper', 'आधिकारिक CBSE पेपर') : tx('official CBSE papers', 'आधिकारिक CBSE पेपर')}</span>
      <span class="pill-tag">${tx('Tip: Main Board .zip bundles contain all Set 1, 2 & 3 papers', 'नोट: .zip फ़ाइल में Set 1, 2 व 3 के सभी पेपर होते हैं')}</span>
    </div>
    <div class="pyq-exam-sections">
      ${filteredExams
        .map(
          (ex) => `
          <section class="pyq-exam-card">
            <div class="pyq-exam-head">
              <div>
                <div class="tag-row">
                  <span class="pill-tag primary">${escapeHtml(ex.year)}</span>
                  <span class="pill-tag ${ex.kind === 'Main Board' ? 'success' : ''}">${escapeHtml(ex.kind)}</span>
                </div>
                <h2>${escapeHtml(state.medium === 'hi' ? ex.titleHi : ex.title)}</h2>
                <p>${escapeHtml(ex.officialTitle)}</p>
              </div>
              <span class="pill-tag">${ex.papers.length} ${ex.papers.length === 1 ? tx('Paper', 'पेपर') : tx('Papers', 'पेपर')}</span>
            </div>

            <div class="pyq-papers-grid">
              ${ex.papers
                .map((p) => {
                  const displayName = state.medium === 'hi' && p.nameHi ? `${p.nameHi} (${p.name})` : p.name;
                  return `
                  <div class="pyq-paper-row ${p.core ? 'is-core' : ''}">
                    <div class="pyq-paper-info">
                      <div class="pyq-paper-name">
                        <span>${escapeHtml(displayName)}</span>
                        ${p.core ? `<span class="pyq-core-badge">${tx('Core', 'मुख्य')}</span>` : ''}
                      </div>
                      <div class="pyq-paper-meta">
                        <span class="pyq-type-pill ${p.type === 'PDF' ? 'is-pdf' : 'is-zip'}">${escapeHtml(p.type)}</span>
                        ${p.size ? `<span>${escapeHtml(p.size)}</span>` : ''}
                      </div>
                    </div>
                    <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary pyq-download-btn">
                      ${tx('Download', 'डाउनलोड')} ↗
                    </a>
                  </div>
                `;
                })
                .join('')}
            </div>
          </section>
        `
        )
        .join('')}
    </div>
  `;
}

function renderClass10PyqView(pyqMod) {
  const stats = pyqMod.getClass10PyqStats();
  const exams = pyqMod.CLASS_10_PYQ_EXAMS || [];

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <a href="/class/10">${tx('Class 10', 'कक्षा 10')}</a>
        <span>/</span>
        <span class="crumb-current">${tx('Previous Year Papers', 'पिछले वर्षों के पेपर')}</span>
      </nav>

      <section class="class-hero-banner" style="border-top: 4px solid #7c3aed">
        <div>
          <span class="pill-tag primary">CBSE Class 10 Board Archive • ${stats.years[stats.years.length - 1]}–${stats.years[0]}</span>
          <h1>📄 ${tx('Class 10 Previous Year Question Papers', 'कक्षा 10 पिछले वर्षों के प्रश्न-पत्र (CBSE)')}</h1>
          <p>${tx(
            `Official CBSE Class 10 Main Board, Second Board & Compartment question papers (${stats.examCount} exams • ${stats.totalPapers} official subject downloads) sourced directly from cbse.gov.in.`,
            `cbse.gov.in से सीधे प्राप्त आधिकारिक CBSE कक्षा 10 मुख्य बोर्ड, द्वितीय बोर्ड और कम्पार्टमेंट प्रश्न-पत्र (${stats.examCount} परीक्षाएँ • ${stats.totalPapers} विषय फ़ाइलें)।`
          )}</p>
          <div class="tag-row" style="margin-top: 10px;">
            <a href="${escapeHtml(pyqMod.CBSE_PYQ_SOURCE_URL)}" target="_blank" rel="noopener noreferrer" class="pill-tag">
              ${tx('Official Source: cbse.gov.in ↗', 'आधिकारिक स्रोत: cbse.gov.in ↗')}
            </a>
            <span class="pill-tag">${stats.corePapers} ${tx('Core Board Downloads', 'मुख्य विषय पेपर')}</span>
          </div>
        </div>
        <a href="/class/10" class="btn">${tx('← Back to Class 10', '← कक्षा 10 पर वापस जाएं')}</a>
      </section>

      <div class="pyq-toolbar">
        <div class="pyq-search-wrap">
          <input
            type="search"
            id="pyqSearchInput"
            class="pyq-search-input"
            placeholder="${tx('Search Class 10 subject (e.g. Maths, Science, Social, English, Hindi, IT, Sanskrit)...', 'कक्षा 10 का विषय खोजें (जैसे Maths, Science, SST, English, Hindi, Sanskrit)...')}"
            value="${escapeHtml(state.pyqSearchQuery)}"
          />
          <div class="pyq-core-toggle-wrap">
            <button type="button" class="btn ${!state.pyqCoreOnly ? 'btn-primary' : ''}" data-pyq-core="0">
              ${tx('All Subjects', 'सभी विषय')}
            </button>
            <button type="button" class="btn ${state.pyqCoreOnly ? 'btn-primary' : ''}" data-pyq-core="1">
              ★ ${tx('Core Subjects Only', 'केवल मुख्य विषय')}
            </button>
          </div>
        </div>

        <div class="explorer-tabs pyq-exam-tabs" role="tablist" aria-label="${tx('Select CBSE Class 10 Examination', 'CBSE कक्षा 10 परीक्षा चुनें')}">
          <button type="button" class="explorer-tab ${state.pyqExamId === 'all-core' ? 'active' : ''}" data-pyq-exam="all-core">
            ★ ${tx('All Years: Core (2022–26)', 'सभी वर्ष: मुख्य विषय')}
          </button>
          ${exams
            .map(
              (ex) => `
              <button type="button" class="explorer-tab ${state.pyqExamId === ex.id ? 'active' : ''}" data-pyq-exam="${escapeHtml(ex.id)}">
                ${escapeHtml(ex.year)} ${escapeHtml(ex.kind === 'Main Board' ? tx('Board', 'बोर्ड') : ex.kind)} (${ex.papers.length})
              </button>
            `
            )
            .join('')}
          <button type="button" class="explorer-tab ${state.pyqExamId === 'all' ? 'active' : ''}" data-pyq-exam="all">
            ${tx('All 10 Exams', 'सभी 10 परीक्षाएँ')} (${stats.totalPapers})
          </button>
        </div>
      </div>

      <div id="pyqListContainer">
        ${renderClass10PyqList(pyqMod)}
      </div>
    </div>
  `;
}

function attachClass10PyqEvents(pyqMod) {
  const refreshPyqList = () => {
    const container = document.getElementById('pyqListContainer');
    if (container) {
      container.innerHTML = renderClass10PyqList(pyqMod);
    }
    document.getElementById('pyqResetFiltersBtn')?.addEventListener('click', () => {
      state.pyqSearchQuery = '';
      state.pyqCoreOnly = false;
      state.pyqExamId = '2026-main';
      render();
    });
  };

  const searchInput = document.getElementById('pyqSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.pyqSearchQuery = e.target.value;
      refreshPyqList();
    });
  }

  document.querySelectorAll('[data-pyq-exam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pyqExamId = btn.dataset.pyqExam || '2026-main';
      document.querySelectorAll('[data-pyq-exam]').forEach((b) => {
        b.classList.toggle('active', b.dataset.pyqExam === state.pyqExamId);
      });
      refreshPyqList();
    });
  });

  document.querySelectorAll('[data-pyq-core]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pyqCoreOnly = btn.dataset.pyqCore === '1';
      document.querySelectorAll('[data-pyq-core]').forEach((b) => {
        const active = (b.dataset.pyqCore === '1') === state.pyqCoreOnly;
        b.classList.toggle('btn-primary', active);
      });
      refreshPyqList();
    });
  });

  document.getElementById('pyqResetFiltersBtn')?.addEventListener('click', () => {
    state.pyqSearchQuery = '';
    state.pyqCoreOnly = false;
    state.pyqExamId = '2026-main';
    render();
  });
}

function renderClassView(cls) {
  const chWord = tx('Ch', 'अध्याय');
  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">${escapeHtml(cls.name)}</span>
      </nav>

      <section class="class-hero-banner" style="border-top: 4px solid ${cls.accent}">
        <div>
          <span class="pill-tag primary">${escapeHtml(cls.name)} ${tx('NCERT Curriculum', 'NCERT पाठ्यक्रम')}</span>
          <h1>${escapeHtml(cls.name)} ${tx('NCERT Solutions', 'NCERT समाधान')}</h1>
          <p>${escapeHtml(cls.tagline)}</p>
        </div>
        <a href="/" class="btn">${tx('← All Classes', '← सभी कक्षाएं')}</a>
      </section>

      ${cls.id === '10' ? renderClass10PyqPromo(false) : ''}

      <div class="subjects-grid">
        ${cls.subjects
          .map((rawSubj) => {
            const subj = localizeSubject(cls.id, rawSubj, state.medium);
            const doneCount = subj.chapters.filter((ch) =>
              state.completedChapters.has(chapterKey(cls.id, subj.id, ch.id))
            ).length;
            return `
              <a href="/class/${cls.id}/${subj.id}" class="subject-card">
                <div class="tag-row" style="justify-content: space-between; width: 100%;">
                  <span class="subject-icon" aria-hidden="true">${subj.icon}</span>
                  <span class="pill-tag">${subj.chapters.length} ${subj.chapters.length === 1 ? tx('Chapter', 'अध्याय') : tx('Chapters', 'अध्याय')}${doneCount ? ` • ${doneCount} ${tx('Done', 'पूर्ण')}` : ''}</span>
                </div>
                <h2>${escapeHtml(subj.name)}</h2>
                <div class="subject-book-name">${escapeHtml(subj.book)}</div>
                <p style="margin:0; font-size:0.86rem; color:var(--text-muted);">${escapeHtml(subj.description)}</p>
                <ul class="subject-chapters-preview">
                  ${subj.chapters
                    .slice(0, 3)
                    .map((rawCh) => {
                      const ch = localizeCatalogChapter(cls.id, subj.id, rawCh, state.medium);
                      return `<li>• ${chWord} ${ch.number}: ${escapeHtml(ch.title)}</li>`;
                    })
                    .join('')}
                </ul>
              </a>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderSubjectView(cls, subj) {
  const totalQuestions = subj.chapters.reduce((acc, ch) => acc + (ch.questionsCount ?? ch.questions?.length ?? 0), 0);
  const totalQuizzes = subj.chapters.reduce((acc, ch) => acc + (ch.quizCount ?? ch.quiz?.length ?? 0), 0);
  const faqs = buildSubjectFaqs(cls, subj, totalQuestions, totalQuizzes);

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <a href="/class/${cls.id}">${escapeHtml(cls.name)}</a>
        <span>/</span>
        <span class="crumb-current">${escapeHtml(subj.name)}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${escapeHtml(cls.name)} • ${escapeHtml(subj.book)}</span>
          <h1>${subj.icon} ${tx(`NCERT Solutions for ${escapeHtml(cls.name)} ${escapeHtml(subj.name)}`, `${escapeHtml(cls.name)} ${escapeHtml(subj.name)} NCERT समाधान`)}</h1>
          <p>${escapeHtml(subj.description)}</p>
          <div class="seo-hub-stats" style="margin-top:12px;">
            <span class="pill-tag">${subj.chapters.length} ${tx('Chapters', 'अध्याय')}</span>
            <span class="pill-tag">${totalQuestions}+ ${tx('Solved Q&As', 'हल प्रश्न-उत्तर')}</span>
            ${totalQuizzes > 0 ? `<span class="pill-tag">${totalQuizzes}+ ${tx('Practice MCQs', 'अभ्यास MCQ')}</span>` : ''}
            <span class="pill-tag">${tx('English & हिंदी Medium', 'अंग्रेज़ी व हिंदी माध्यम')}</span>
          </div>
        </div>
        <a href="/class/${cls.id}" class="btn">${tx(`← Back to ${cls.name}`, `← ${cls.name} पर वापस जाएं`)}</a>
      </section>

      <div class="quick-chapters-grid">
        ${subj.chapters
          .map((rawCh) => {
            const ch = localizeCatalogChapter(cls.id, subj.id, rawCh, state.medium);
            const done = state.completedChapters.has(chapterKey(cls.id, subj.id, ch.id));
            const baseChPath = `/class/${cls.id}/${subj.id}/${ch.id}`;
            const notesSlug = chapterNotesSlug(subj);
            const notesLabel = isSummarySubject(subj) ? tx('Summary', 'सारांश') : tx('Notes', 'नोट्स');
            const mainSuffix = state.activeTab === 'notes' ? `/${notesSlug}` : state.activeTab === 'quiz' ? '/quiz' : '';
            return `
              <article class="chapter-preview-card">
                <a href="${baseChPath}${mainSuffix}" class="chapter-card-main">
                  <div class="tag-row">
                    <span class="pill-tag primary">${tx('Chapter', 'अध्याय')} ${ch.number}</span>
                    <span class="pill-tag">${ch.questionsCount ?? ch.questions?.length ?? 0} ${tx('Q&As', 'प्रश्न-उत्तर')}</span>
                    ${done ? `<span class="pill-tag success">${tx('✓ Completed', '✓ पूर्ण')}</span>` : ''}
                  </div>
                  <h2>${escapeHtml(ch.title)}</h2>
                  <p>${escapeHtml(ch.summary)}</p>
                </a>
                <div class="chapter-card-links">
                  <a href="${baseChPath}" class="chapter-mini-link">${tx('Solutions', 'समाधान')}</a>
                  <a href="${baseChPath}/${notesSlug}" class="chapter-mini-link">${notesLabel}</a>
                  ${(ch.quizCount ?? ch.quiz?.length ?? 0) > 0 ? `<a href="${baseChPath}/quiz" class="chapter-mini-link">${tx('Quiz', 'क्विज़')} (${ch.quizCount ?? ch.quiz?.length})</a>` : ''}
                </div>
              </article>
            `;
          })
          .join('')}
      </div>

      <section class="seo-faq-section">
        <h2>${tx(`Frequently Asked Questions — ${escapeHtml(cls.name)} ${escapeHtml(subj.name)} NCERT Solutions`, `${escapeHtml(cls.name)} ${escapeHtml(subj.name)} — अक्सर पूछे जाने वाले प्रश्न`)}</h2>
        <div class="faq-list">
          ${faqs
            .map(
              (f, idx) => `
              <details class="faq-item"${idx === 0 ? ' open' : ''}>
                <summary>${escapeHtml(f.question)}</summary>
                <div class="faq-answer"><p>${escapeHtml(f.answer)}</p></div>
              </details>`
            )
            .join('')}
        </div>
      </section>
    </div>
  `;
}

function groupChapterQuestions(questions) {
  const groups = [];
  const byTitle = new Map();

  questions.forEach((q, idx) => {
    const raw = q.exercise || 'Practice';
    const parts = raw.split('•').map((p) => p.trim());
    const exTitle = parts[0] || raw;
    const qLabel = parts[1] || `Q${idx + 1}`;

    let group = byTitle.get(exTitle);
    if (!group) {
      group = {
        id: `ex-${groups.length}`,
        title: exTitle,
        items: []
      };
      byTitle.set(exTitle, group);
      groups.push(group);
    }
    group.items.push({ q, label: qLabel, globalIndex: idx });
  });

  return groups;
}

function renderChapterView(cls, subj, ch) {
  const key = chapterKey(cls.id, subj.id, ch.id);
  const isCompleted = state.completedChapters.has(key);
  const idx = subj.chapters.findIndex((c) => c.id === ch.id);
  const prevRaw = idx > 0 ? subj.chapters[idx - 1] : null;
  const nextRaw = idx < subj.chapters.length - 1 ? subj.chapters[idx + 1] : null;
  const prevCh = prevRaw ? localizeCatalogChapter(cls.id, subj.id, prevRaw, state.medium) : null;
  const nextCh = nextRaw ? localizeCatalogChapter(cls.id, subj.id, nextRaw, state.medium) : null;
  const exerciseGroups = groupChapterQuestions(ch.questions || []);
  const chWord = tx('Ch', 'अध्याय');
  const qUnit = tx('Q', 'प्र.');

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <a href="/class/${cls.id}">${escapeHtml(cls.name)}</a>
        <span>/</span>
        <a href="/class/${cls.id}/${subj.id}">${escapeHtml(subj.name)}</a>
        <span>/</span>
        <span class="crumb-current">${tx('Chapter', 'अध्याय')} ${ch.number}: ${escapeHtml(ch.title)}</span>
      </nav>

      <div class="chapter-layout">
        <aside class="chapter-sidebar" aria-label="${tx('Exercises, Questions and Chapters', 'अभ्यास, प्रश्न और अध्याय')}">
          ${
            exerciseGroups.length
              ? `
            <div class="sidebar-exercises-wrap">
              <div class="sidebar-heading">${tx('Exercises &amp; Questions', 'अभ्यास और प्रश्न')}</div>
              ${exerciseGroups
                .map(
                  (grp) => `
                  <div class="sidebar-ex-group">
                    <button type="button" class="sidebar-ex-link" data-jump-ex="${escapeHtml(grp.id)}">
                      <span>${escapeHtml(grp.title)}</span>
                      <span class="pill-tag">${grp.items.length} ${qUnit}</span>
                    </button>
                    <div class="sidebar-q-grid">
                      ${grp.items
                        .map(
                          (item) => `
                          <button type="button" class="sidebar-q-link ${state.activeQuestionId === item.q.id ? 'active' : ''}" data-jump-qid="${escapeHtml(item.q.id)}" title="${escapeHtml(item.q.question)}">
                            ${escapeHtml(item.label)}
                          </button>
                        `
                        )
                        .join('')}
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
            <div class="sidebar-divider"></div>
          `
              : ''
          }
          <div class="sidebar-heading">${escapeHtml(cls.name)} • ${escapeHtml(subj.name)}</div>
          <div class="sidebar-chapter-list">
            ${subj.chapters
              .map((rawItem) => {
                const item = localizeCatalogChapter(cls.id, subj.id, rawItem, state.medium);
                const active = item.id === ch.id;
                const done = state.completedChapters.has(chapterKey(cls.id, subj.id, item.id));
                return `
                  <a href="/class/${cls.id}/${subj.id}/${item.id}" class="sidebar-chapter-link ${active ? 'active' : ''}">
                    <span>${chWord} ${item.number}: ${escapeHtml(item.title)}</span>
                    ${done ? `<span class="done-dot" title="${tx('Completed', 'पूर्ण')}"></span>` : ''}
                  </a>
                `;
              })
              .join('')}
          </div>
        </aside>

        <article class="chapter-content-card">
          <div class="chapter-header">
            <div>
              <div class="tag-row">
                <span class="pill-tag primary">${escapeHtml(cls.name)} ${escapeHtml(subj.name)}</span>
                <span class="pill-tag">${tx('Chapter', 'अध्याय')} ${ch.number}</span>
                ${isCompleted ? `<span class="pill-tag success">${tx('✓ Completed', '✓ पूर्ण')}</span>` : ''}
              </div>
              <h1>${escapeHtml(ch.title)}</h1>
              <p class="chapter-subtitle">${escapeHtml(ch.summary)}</p>
            </div>

            <div class="chapter-actions">
              <button type="button" class="btn ${isCompleted ? 'btn-success' : ''}" id="toggleCompleteBtn">
                ${isCompleted ? tx('✓ Completed', '✓ पूर्ण') : tx('Mark Complete', 'पूर्ण चिह्नित करें')}
              </button>
              <button type="button" class="btn" id="printChapterBtn" title="${tx('Print or Save as PDF', 'प्रिंट या PDF सेव करें')}">
                ${tx('🖨️ Print / PDF', '🖨️ प्रिंट / PDF')}
              </button>
            </div>
          </div>

          ${
            state.medium === 'hi' && ch.isTranslated === false
              ? `<div class="hindi-fallback-banner" role="note">
                  <span aria-hidden="true">ℹ️</span>
                  <div><strong>हिंदी माध्यम अनुवाद प्रगति पर है:</strong> इस अध्याय के हिंदी प्रश्न-उत्तर जल्द जोड़े जा रहे हैं। अभी अध्ययन के लिए अंग्रेज़ी सामग्री दिखाई जा रही है।</div>
                </div>`
              : ''
          }

          <div class="tabs-bar">
            <div class="tab-group" role="tablist">
              <a href="/class/${cls.id}/${subj.id}/${ch.id}" class="tab-btn ${state.activeTab === 'solutions' ? 'active' : ''}" data-tab="solutions" role="tab">
                ${tx('NCERT Solutions', 'NCERT समाधान')} (${ch.questions.length})
              </a>
              <a href="/class/${cls.id}/${subj.id}/${ch.id}/${chapterNotesSlug(subj)}" class="tab-btn ${state.activeTab === 'notes' ? 'active' : ''}" data-tab="notes" role="tab">
                ${isSummarySubject(subj) ? tx('Summary', 'सारांश') : tx('Notes & Formulas', 'नोट्स और सूत्र')}
              </a>
              <a href="/class/${cls.id}/${subj.id}/${ch.id}/quiz" class="tab-btn ${state.activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz" role="tab">
                ${tx('Practice Quiz', 'अभ्यास क्विज़')} (${(ch.quiz || []).length})
              </a>
            </div>

            ${
              state.activeTab === 'solutions' && !isDirectAnswerSubject(subj)
                ? `<button type="button" class="btn" id="expandAllBtn">${tx('Expand / Collapse All', 'सभी खोलें / बंद करें')}</button>`
                : ''
            }
          </div>

          <div id="chapterTabPanel">
            ${
              state.activeTab === 'solutions'
                ? renderSolutionsTab(cls, subj, ch)
                : state.activeTab === 'notes'
                ? renderNotesTab(ch, subj)
                : renderQuizTab(cls, subj, ch)
            }
          </div>

          ${renderChapterDoubtsSection(cls, subj, ch)}

          <div class="chapter-pager">
            ${
              prevCh
                ? `<a href="/class/${cls.id}/${subj.id}/${prevCh.id}" class="btn">← ${chWord} ${prevCh.number}: ${escapeHtml(prevCh.title)}</a>`
                : `<span></span>`
            }
            ${
              nextCh
                ? `<a href="/class/${cls.id}/${subj.id}/${nextCh.id}" class="btn btn-primary">${chWord} ${nextCh.number}: ${escapeHtml(nextCh.title)} →</a>`
                : `<a href="/class/${cls.id}/${subj.id}" class="btn">${tx(`All ${subj.name} Chapters`, `${subj.name} के सभी अध्याय`)}</a>`
            }
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderSolutionSteps(steps = []) {
  if (!steps.length) return '';
  return `
    <div class="solution-steps-rich">
      ${steps
        .map((step, i) => {
          if (typeof step === 'string') {
            return `
              <div class="rich-step">
                <span class="step-num-pill">${i + 1}</span>
                <div class="rich-step-body"><span>${escapeMultiline(step)}</span></div>
              </div>
            `;
          }
          const mathLines = Array.isArray(step.math) ? step.math : step.math ? [step.math] : [];
          return `
            <div class="rich-step">
              <span class="step-num-pill">${i + 1}</span>
              <div class="rich-step-body">
                ${step.title ? `<div class="rich-step-title">${escapeHtml(step.title)}</div>` : ''}
                ${step.text ? `<div>${escapeMultiline(step.text)}</div>` : ''}
                ${
                  mathLines.length
                    ? `<div class="math-box">${mathLines.map((m) => `<div class="math-line">${escapeHtml(m)}</div>`).join('')}</div>`
                    : ''
                }
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderTrueFalseBlock(q, answerLabel) {
  if (!Array.isArray(q.trueFalse) || q.trueFalse.length === 0) return '';
  return `<div class="tf-card">
          <div class="tf-card-head">✓ ${escapeHtml(answerLabel)}:</div>
          <div class="tf-list">
            ${q.trueFalse
              .map(
                (item, idx) => `
              <div class="tf-row">
                <div class="tf-row-left">
                  <span class="tf-num">${idx + 1}</span>
                  <span class="tf-statement">${escapeHtml(item.statement)}</span>
                </div>
                <span class="tf-badge ${item.isTrue ? 'is-true' : 'is-false'}">
                  ${item.isTrue ? tx('✓ True', '✓ सत्य') : tx('✗ False', '✗ असत्य')}
                </span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>`;
}

function renderSolutionBody(q, subj) {
  const isSocial = isDirectAnswerSubject(subj);
  const conceptHtml = q.concept
    ? `<div class="solution-concept-box"><strong>💡 ${tx(isSocial ? 'Key Idea' : 'Concept / Approach', isSocial ? 'मुख्य अवधारणा' : 'अवधारणा / विधि')}:</strong> ${escapeMultiline(q.concept)}</div>`
    : '';

  const partsHtml =
    Array.isArray(q.parts) && q.parts.length
      ? `
      <div class="solution-parts-list">
        ${q.parts
          .map(
            (part) => `
            <div class="solution-part-card">
              <div class="solution-part-head">
                <span class="part-badge">${escapeHtml(part.label)}</span>
                <span>${escapeMultiline(part.title || '')}</span>
              </div>
              ${renderSolutionSteps(part.steps || [])}
              ${part.result ? `<div class="part-result"><strong>${tx('Result', 'परिणाम')}:</strong> ${escapeMultiline(part.result)}</div>` : ''}
            </div>
          `
          )
          .join('')}
      </div>
    `
      : '';

  const stepsHtml = renderSolutionSteps(q.steps || []);
  const answerLabel = q.conclusionLabel || tx('Answer', 'उत्तर');
  const tfBlock = renderTrueFalseBlock(q, answerLabel);

  if (isSocial) {
    const answerBlock = tfBlock
      ? tfBlock
      : `<div class="social-answer-box">
          <strong>✓ ${escapeHtml(answerLabel)}:</strong> ${escapeMultiline(q.answer)}
        </div>`;

    const hasDetails = Boolean(stepsHtml || partsHtml || conceptHtml);
    const pointsOpen = state.openPoints.has(q.id);

    return `
      ${answerBlock}
      ${
        hasDetails
          ? `<div class="social-points-wrap">
              <button type="button" class="toggle-points-btn" data-toggle-points-qid="${escapeHtml(q.id)}" aria-expanded="${pointsOpen}">
                ${
                  pointsOpen
                    ? tx('Hide Key Points & Explanation ▲', 'मुख्य बिंदु एवं व्याख्या छिपाएं ▲')
                    : tx('Show Key Points & Explanation ▼', 'मुख्य बिंदु एवं व्याख्या देखें ▼')
                }
              </button>
              <div class="social-points-body" ${pointsOpen ? '' : 'hidden'}>
                ${
                  stepsHtml
                    ? `<div class="social-points-heading">${tx('Key Points & Explanation', 'मुख्य बिंदु एवं व्याख्या')}</div>${stepsHtml}`
                    : ''
                }
                ${partsHtml}
                ${conceptHtml}
              </div>
            </div>`
          : ''
      }
    `;
  }

  return `
    ${conceptHtml}
    ${stepsHtml}
    ${partsHtml}
    ${tfBlock}
    ${
      q.answer
        ? `<div class="final-answer-box">
            <strong>✓ ${escapeHtml(answerLabel)}:</strong> ${escapeMultiline(q.answer)}
          </div>`
        : ''
    }
  `;
}

function renderSolutionsTab(cls, subj, ch) {
  const key = chapterKey(cls.id, subj.id, ch.id);
  const isSocial = isDirectAnswerSubject(subj);
  const defaultOpenAll = isSocial || isSummarySubject(subj);
  const hasAutoOpened = state.autoOpenedChapters.has(key);
  const exerciseGroups = groupChapterQuestions(ch.questions || []);

  const hideBtnText = isSocial
    ? tx('Hide Answer ▲', 'उत्तर छिपाएं ▲')
    : tx('Hide Step-by-Step Solution ▲', 'चरणबद्ध हल छिपाएं ▲');
  const showBtnText = isSocial
    ? tx('Show Answer ▼', 'उत्तर देखें ▼')
    : tx('View Step-by-Step Solution ▼', 'चरणबद्ध हल देखें ▼');

  return `
    <div class="questions-list">
      ${exerciseGroups
        .map(
          (grp) => `
          <div class="exercise-group-heading" id="${escapeHtml(grp.id)}">
            <span>${escapeHtml(grp.title)}</span>
            <span class="pill-tag primary">${grp.items.length} ${grp.items.length === 1 ? tx('Question', 'प्रश्न') : tx('Questions', 'प्रश्न')}</span>
          </div>
          ${grp.items
            .map(({ q, label, globalIndex }) => {
              const isOpen = hasAutoOpened ? state.openSolutions.has(q.id) : defaultOpenAll || globalIndex === 0;
              const isSaved = state.bookmarkedQuestions.some((b) => b.id === q.id);
              const isTargeted = state.activeQuestionId === q.id;
              return `
                <section id="${escapeHtml(q.id)}" class="qa-card ${isOpen ? 'open' : ''} ${isTargeted ? 'active-target' : ''}" data-qid="${escapeHtml(q.id)}">
                  <div class="qa-question-head">
                    <div class="qa-top-row">
                      <span class="qa-exercise-badge">${escapeHtml(q.exercise)}</span>
                      <button type="button" class="bookmark-q-btn ${isSaved ? 'saved' : ''}" data-bookmark-qid="${escapeHtml(q.id)}">
                        ${isSaved ? tx('★ Saved', '★ सहेजा गया') : tx('☆ Save', '☆ सहेजें')}
                      </button>
                    </div>
                    <h2 class="qa-question-text">${escapeHtml(label)}. ${escapeMultiline(q.question)}</h2>
                    ${
                      isSocial
                        ? ''
                        : `<div class="qa-toggle-row">
                            <button type="button" class="toggle-solution-btn" data-toggle-qid="${escapeHtml(q.id)}" data-social="0" aria-expanded="${isOpen}">
                              ${isOpen ? hideBtnText : showBtnText}
                            </button>
                          </div>`
                    }
                  </div>
                  <div class="qa-solution-body" ${isOpen ? '' : 'hidden'}>
                    ${renderSolutionBody(q, subj)}
                  </div>
                </section>
              `;
            })
            .join('')}
        `
        )
        .join('')}
    </div>
  `;
}

function formatNoteInline(str) {
  return escapeHtml(str)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function renderNoteGallery(items = [], cols = 3) {
  if (!items.length) return '';
  return `
    <div class="note-gallery note-gallery-${cols}">
      ${items
        .map(
          (item) => `
          <figure class="note-gallery-card">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.caption || '')}" width="${item.w || 680}" height="${item.h || 520}" loading="lazy" decoding="async" />
            ${item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : ''}
          </figure>
        `
        )
        .join('')}
    </div>
  `;
}

function renderNotesTab(ch, subj = null) {
  const n = ch.notes;
  const isSumm = isSummarySubject(subj);
  if (!n) {
    return `
      <div class="notes-grid">
        <div class="note-box">
          <h2>${isSumm ? tx('Chapter Summary', 'पाठ का सारांश') : tx('Chapter Overview', 'अध्याय सारांश')}</h2>
          <p style="margin:0;">${escapeHtml(ch.summary)}</p>
        </div>
        <div class="note-box">
          <h2>${isSumm ? tx('Key Themes, Characters & Facts', 'प्रमुख विषय, पात्र और मुख्य तथ्य') : tx('Key Formulas, Concepts & Facts', 'प्रमुख सूत्र, अवधारणाएं और तथ्य')}</h2>
          <ul class="formula-list">
            ${(ch.formulas || [])
              .map((f) => `<li class="formula-item"><span class="formula-code">${escapeHtml(f)}</span></li>`)
              .join('')}
          </ul>
        </div>
      </div>
    `;
  }

  return `
    <div class="notes-grid">
      ${
        n.openingQuote?.text
          ? `<blockquote class="note-quote-box note-scroll-banner">
              <p>${escapeHtml(n.openingQuote.text)}</p>
              ${n.openingQuote.source ? `<footer>— ${escapeHtml(n.openingQuote.source)}</footer>` : ''}
            </blockquote>`
          : ''
      }

      ${
        (n.heroGallery || []).length
          ? `<div class="note-hero-strip">
              ${renderNoteGallery(n.heroGallery, n.heroGallery.length === 2 ? 2 : 3)}
            </div>`
          : ''
      }

      <div class="note-box">
        <h2>${isSumm ? tx('Chapter Summary', 'पाठ का सारांश') : tx('Chapter Overview', 'अध्याय सारांश')}</h2>
        <p style="margin:0;">${escapeHtml(ch.summary)}</p>
      </div>

      ${(n.sections || [])
        .map(
          (sec) => `
          <section class="note-box note-section-box">
            <h2>${escapeHtml(sec.title)}</h2>
            ${sec.intro ? `<p class="note-intro">${formatNoteInline(sec.intro)}</p>` : ''}
            ${
              (sec.paragraphs || []).length
                ? `<div class="note-prose-paragraphs">${sec.paragraphs.map((p) => `<p>${formatNoteInline(p)}</p>`).join('')}</div>`
                : ''
            }
            ${
              sec.image?.src
                ? `<figure class="note-figure">
                    <img src="${escapeHtml(sec.image.src)}" alt="${escapeHtml(sec.image.alt || sec.title)}" width="${sec.image.w || 1100}" height="${sec.image.h || 619}" loading="lazy" decoding="async" />
                    ${sec.image.caption ? `<figcaption>${escapeHtml(sec.image.caption)}</figcaption>` : ''}
                  </figure>`
                : ''
            }
            ${(sec.gallery || []).length ? renderNoteGallery(sec.gallery, sec.gallery.length === 2 ? 2 : 3) : ''}
            ${
              sec.definition?.term
                ? `<div class="note-def-box">
                    <span class="note-def-badge">${tx('Definition', 'परिभाषा')}</span>
                    <div><strong>${escapeHtml(sec.definition.term)}:</strong> ${formatNoteInline(sec.definition.text)}</div>
                  </div>`
                : ''
            }
            ${
              sec.dontMiss?.text
                ? `<div class="note-dontmiss-box">
                    <span class="note-dontmiss-badge">📌 ${escapeHtml(sec.dontMiss.label || tx("Don't Miss Out", 'ध्यान रखें'))}</span>
                    <p>${formatNoteInline(sec.dontMiss.text)}</p>
                  </div>`
                : ''
            }
            ${
              (sec.marginTerms || []).length
                ? `<div class="note-margin-grid">
                    ${sec.marginTerms
                      .map(
                        (m) => `
                        <div class="note-margin-card">
                          <strong>${escapeHtml(m.term)}</strong>
                          <span>${formatNoteInline(m.meaning)}</span>
                        </div>
                      `
                      )
                      .join('')}
                  </div>`
                : ''
            }
            ${
              (sec.points || []).length
                ? `<ul class="note-bullets">
                    ${sec.points.map((pt) => `<li>${formatNoteInline(pt)}</li>`).join('')}
                  </ul>`
                : ''
            }
            ${
              sec.comparisonTable?.rows?.length
                ? `<div class="table-scroll-wrap" style="margin-top:10px;">
                    <table class="note-table">
                      <thead>
                        <tr>
                          ${(sec.comparisonTable.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}
                        </tr>
                      </thead>
                      <tbody>
                        ${sec.comparisonTable.rows
                          .map(
                            (row) => `
                            <tr>
                              ${row.map((cell, idx) => (idx === 0 ? `<th>${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`)).join('')}
                            </tr>
                          `
                          )
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
                : ''
            }
            ${(sec.subsections || [])
              .map(
                (sub) => `
                <div class="note-subsec">
                  ${sub.heading ? `<h3>${escapeHtml(sub.heading)}</h3>` : ''}
                  ${
                    (sub.points || []).length
                      ? `<ul class="note-bullets">
                          ${sub.points.map((pt) => `<li>${formatNoteInline(pt)}</li>`).join('')}
                        </ul>`
                      : ''
                  }
                  ${
                    sub.table?.rows?.length
                      ? `<div class="table-scroll-wrap" style="margin-top:10px;">
                          <table class="note-table">
                            <thead>
                              <tr>
                                ${(sub.table.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}
                              </tr>
                            </thead>
                            <tbody>
                              ${sub.table.rows
                                .map(
                                  (row) => `
                                  <tr>
                                    ${row.map((cell, idx) => (idx === 0 ? `<th>${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`)).join('')}
                                  </tr>
                                `
                                )
                                .join('')}
                            </tbody>
                          </table>
                        </div>`
                      : ''
                  }
                  ${(sub.gallery || []).length ? renderNoteGallery(sub.gallery, sub.gallery.length === 2 ? 2 : 3) : ''}
                  ${
                    (sub.miniStories || []).length
                      ? `<div class="note-stories-grid">
                          ${sub.miniStories
                            .map(
                              (st) => `
                              <div class="note-story-card ${st.image ? 'has-img' : ''}">
                                ${
                                  st.image
                                    ? `<div class="note-story-thumb">
                                        <img src="${escapeHtml(st.image)}" alt="${escapeHtml(st.title)}" width="680" height="520" loading="lazy" decoding="async" />
                                      </div>`
                                    : ''
                                }
                                <div class="note-story-body">
                                  <strong>${escapeHtml(st.title)}</strong>
                                  <p>${formatNoteInline(st.text)}</p>
                                </div>
                              </div>
                            `
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                  ${
                    sub.quote?.text
                      ? `<blockquote class="${sub.quote.style === 'scroll' ? 'note-scroll-banner compact' : 'note-quote-inline'}">
                          <p>${formatNoteInline(sub.quote.text)}</p>
                          ${sub.quote.source ? `<footer>— ${escapeHtml(sub.quote.source)}</footer>` : ''}
                        </blockquote>`
                      : ''
                  }
                </div>
              `
              )
              .join('')}
            ${
              sec.reviseBox?.question
                ? `<div class="note-revise-box">
                    <p class="note-revise-q">💡 ${formatNoteInline(sec.reviseBox.question)}</p>
                    <p class="note-revise-a"><strong>${tx('Ans:', 'उत्तर:')}</strong> ${formatNoteInline(sec.reviseBox.answer)}</p>
                  </div>`
                : ''
            }
          </section>
        `
        )
        .join('')}

      ${
        n.comparisonTable?.rows?.length
          ? `<div class="note-box">
              <h2>${escapeHtml(n.comparisonTable.title || tx('Quick Comparison', 'त्वरित तुलना'))}</h2>
              <div class="table-scroll-wrap">
                <table class="note-table">
                  <thead>
                    <tr>
                      ${(n.comparisonTable.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${n.comparisonTable.rows
                      .map(
                        (row) => `
                        <tr>
                          ${row.map((cell, idx) => (idx === 0 ? `<th>${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`)).join('')}
                        </tr>
                      `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </div>`
          : ''
      }

      ${
        (n.visualTimeline || []).length
          ? `<div class="note-box">
              <h2>${tx('Historical Timeline', 'ऐतिहासिक समयरेखा')}</h2>
              <div class="note-timeline-track">
                ${n.visualTimeline
                  .map(
                    (item) => `
                    <div class="note-timeline-step">
                      <span class="note-timeline-era">${escapeHtml(item.era)}</span>
                      <span class="note-timeline-dot" aria-hidden="true"></span>
                      <p class="note-timeline-event">${formatNoteInline(item.event)}</p>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            </div>`
          : (n.timeline || []).length
          ? `<div class="note-box">
              <h2>${tx('Important Dates & Milestones', 'महत्वपूर्ण तिथियाँ और पड़ाव')}</h2>
              <ul class="formula-list">
                ${n.timeline
                  .map((item) => `<li class="formula-item"><span class="formula-code">${escapeHtml(item)}</span></li>`)
                  .join('')}
              </ul>
            </div>`
          : ''
      }

      ${
        (n.glossary || []).length
          ? `<div class="note-box">
              <h2>${tx('Key Terms & Glossary', 'प्रमुख शब्द और शब्दावली')}</h2>
              <div class="glossary-grid">
                ${n.glossary
                  .map(
                    (g) => `
                    <div class="glossary-item">
                      <strong>${escapeHtml(g.term)}</strong>
                      <p>${escapeHtml(g.meaning)}</p>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        (n.takeaways || []).length
          ? `<div class="note-box note-takeaways-box">
              <h2>${tx('Quick Revision Recap (Before We Move On…)', 'आगे बढ़ने से पहले… (त्वरित पुनरावृत्ति)')}</h2>
              <ul class="note-bullets">
                ${n.takeaways.map((t) => `<li>${formatNoteInline(t)}</li>`).join('')}
              </ul>
            </div>`
          : ''
      }
    </div>
  `;
}

function renderQuizTab(cls, subj, ch) {
  const quiz = ch.quiz || [];
  if (!quiz.length) {
    return `<div class="empty-state">${tx('Practice quiz questions for this chapter are coming soon.', 'इस अध्याय के अभ्यास प्रश्न जल्द जोड़े जाएंगे।')}</div>`;
  }

  return `
    <div class="quiz-container">
      ${quiz
        .map((item, qIdx) => {
          const quizKey = `${cls.id}/${subj.id}/${ch.id}#${qIdx}`;
          const chosen = state.quizAnswers[quizKey];
          const answered = chosen !== undefined;
          return `
            <div class="quiz-card">
              <p class="quiz-q">${qIdx + 1}. ${escapeHtml(item.q)}</p>
              <div class="quiz-options">
                ${item.options
                  .map((opt, optIdx) => {
                    let clsName = 'quiz-option';
                    if (answered) {
                      if (optIdx === item.correct) clsName += ' correct';
                      else if (optIdx === chosen) clsName += ' wrong';
                    }
                    return `
                      <button type="button" class="${clsName}" data-quiz-key="${escapeHtml(quizKey)}" data-opt="${optIdx}" ${answered ? 'disabled' : ''}>
                        ${String.fromCharCode(65 + optIdx)}. ${escapeHtml(opt)}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              ${
                answered
                  ? `<div class="quiz-explanation">
                      <strong>${chosen === item.correct ? tx('✓ Correct!', '✓ बिल्कुल सही!') : tx('✗ Not quite.', '✗ सही उत्तर नहीं है।')}</strong>
                      ${escapeHtml(item.explanation)}
                    </div>`
                  : ''
              }
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function attachChapterEvents(cls, subj, ch) {
  const chKey = chapterKey(cls.id, subj.id, ch.id);
  if (!state.autoOpenedChapters.has(chKey)) {
    if (isDirectAnswerSubject(subj) || isSummarySubject(subj)) {
      (ch.questions || []).forEach((q) => state.openSolutions.add(q.id));
    } else if (ch.questions.length > 0) {
      state.openSolutions.add(ch.questions[0].id);
    }
    state.autoOpenedChapters.add(chKey);
  }

  document.querySelectorAll('[data-jump-ex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const exId = btn.dataset.jumpEx;
      state.activeTab = 'solutions';
      state.activeQuestionId = null;
      navigateTo(`/class/${cls.id}/${subj.id}/${ch.id}`, true);
      setTimeout(() => {
        document.getElementById(exId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 20);
    });
  });

  document.querySelectorAll('[data-jump-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.jumpQid;
      state.activeTab = 'solutions';
      state.activeQuestionId = qid;
      state.openSolutions.add(qid);
      navigateTo(`/class/${cls.id}/${subj.id}/${ch.id}`, true);
      setTimeout(() => {
        document.querySelector(`.qa-card[data-qid="${qid}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 20);
    });
  });

  const completeBtn = document.getElementById('toggleCompleteBtn');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      const key = chapterKey(cls.id, subj.id, ch.id);
      if (state.completedChapters.has(key)) state.completedChapters.delete(key);
      else state.completedChapters.add(key);
      saveJSON(STORAGE_KEYS.completed, [...state.completedChapters]);
      render();
    });
  }

  const printBtn = document.getElementById('printChapterBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      if (state.activeTab === 'solutions') {
        ch.questions.forEach((q) => state.openSolutions.add(q.id));
        render();
      }
      setTimeout(() => window.print(), 50);
    });
  }

  const expandAllBtn = document.getElementById('expandAllBtn');
  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      const allOpen = ch.questions.every((q) => state.openSolutions.has(q.id));
      if (allOpen) {
        ch.questions.forEach((q) => state.openSolutions.delete(q.id));
      } else {
        ch.questions.forEach((q) => state.openSolutions.add(q.id));
      }
      render();
    });
  }

  document.querySelectorAll('[data-toggle-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.toggleQid;
      const isSocial = btn.dataset.social === '1';
      const card = btn.closest('.qa-card');
      const body = card?.querySelector('.qa-solution-body');
      if (!card || !body) return;
      const nowOpen = body.hasAttribute('hidden');
      const hideLabel = isSocial
        ? tx('Hide Answer ▲', 'उत्तर छिपाएं ▲')
        : tx('Hide Step-by-Step Solution ▲', 'चरणबद्ध हल छिपाएं ▲');
      const showLabel = isSocial
        ? tx('Show Answer ▼', 'उत्तर देखें ▼')
        : tx('View Step-by-Step Solution ▼', 'चरणबद्ध हल देखें ▼');
      if (nowOpen) {
        state.openSolutions.add(qid);
        body.removeAttribute('hidden');
        card.classList.add('open');
        btn.textContent = hideLabel;
        btn.setAttribute('aria-expanded', 'true');
      } else {
        state.openSolutions.delete(qid);
        body.setAttribute('hidden', '');
        card.classList.remove('open');
        btn.textContent = showLabel;
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.querySelectorAll('[data-toggle-points-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.togglePointsQid;
      const wrap = btn.closest('.social-points-wrap');
      const body = wrap?.querySelector('.social-points-body');
      if (!wrap || !body) return;
      const nowOpen = body.hasAttribute('hidden');
      if (nowOpen) {
        state.openPoints.add(qid);
        body.removeAttribute('hidden');
        btn.textContent = tx('Hide Key Points & Explanation ▲', 'मुख्य बिंदु एवं व्याख्या छिपाएं ▲');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        state.openPoints.delete(qid);
        body.setAttribute('hidden', '');
        btn.textContent = tx('Show Key Points & Explanation ▼', 'मुख्य बिंदु एवं व्याख्या देखें ▼');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.querySelectorAll('[data-bookmark-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.bookmarkQid;
      const q = ch.questions.find((item) => item.id === qid);
      if (!q) return;

      const exists = state.bookmarkedQuestions.findIndex((b) => b.id === qid);
      if (exists >= 0) {
        state.bookmarkedQuestions.splice(exists, 1);
      } else {
        state.bookmarkedQuestions.unshift({
          id: q.id,
          question: q.question,
          exercise: q.exercise,
          route: `/class/${cls.id}/${subj.id}/${ch.id}`,
          meta: `${cls.name} • ${subj.name} • Ch ${ch.number}: ${ch.title}`
        });
      }
      saveJSON(STORAGE_KEYS.bookmarks, state.bookmarkedQuestions);
      updateBookmarkBadge();
      render();
    });
  });

  document.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.quizKey;
      const opt = Number(btn.dataset.opt);
      state.quizAnswers[key] = opt;
      render();
    });
  });

  attachChapterDoubtsEvents(cls, subj, ch);
}

/* Student Doubts & Q&A System */
async function fetchDoubtsList({ classId = '', subjectId = '', chapterId = '', q = '' } = {}) {
  const params = new URLSearchParams();
  if (classId && classId !== 'all') params.set('classId', classId);
  if (subjectId && subjectId !== 'all') params.set('subjectId', subjectId);
  if (chapterId && chapterId !== 'all') params.set('chapterId', chapterId);
  if (q) params.set('q', q);
  const res = await fetch(`/api/doubts?${params.toString()}`, { cache: 'no-cache' });
  if (!res.ok) throw new Error('Failed to load doubts');
  const data = await res.json();
  return Array.isArray(data.doubts) ? data.doubts : [];
}

async function fetchSingleDoubt(idOrSlug) {
  const res = await fetch(`/api/doubts/${encodeURIComponent(idOrSlug)}`, { cache: 'no-cache' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to load doubt');
  const data = await res.json();
  return data.doubt || null;
}

async function submitDoubtQuestion(payload) {
  const res = await fetch('/api/doubts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not post question');
  return data.doubt;
}

async function submitDoubtAnswer(questionId, payload) {
  const res = await fetch(`/api/doubts/${encodeURIComponent(questionId)}/answers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not post answer');
  return data.doubt;
}

async function sendDoubtUpvote(questionId) {
  const res = await fetch(`/api/doubts/${encodeURIComponent(questionId)}/upvote`, { method: 'POST' });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not upvote');
  return data.doubt;
}

function compressDoubtPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error(tx('Please select an image file.', 'कृपया एक इमेज चुनें।')));
      return;
    }
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        URL.revokeObjectURL(objUrl);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(objUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      reject(new Error(tx('Could not read photo.', 'फोटो पढ़ा नहीं जा सका।')));
    };
    img.src = objUrl;
  });
}

function bindDoubtPhotoPicker(idPrefix) {
  const cameraInput = document.getElementById(`${idPrefix}CameraInput`);
  const fileInput = document.getElementById(`${idPrefix}FileInput`);
  const hiddenInput = document.getElementById(`${idPrefix}ImageData`);
  const previewWrap = document.getElementById(`${idPrefix}PhotoPreviewWrap`);
  const previewImg = document.getElementById(`${idPrefix}PhotoPreviewImg`);
  const removeBtn = document.getElementById(`${idPrefix}RemovePhotoBtn`);
  const statusEl = document.getElementById(`${idPrefix}DoubtStatus`);
  const titleInput = document.getElementById(`${idPrefix}DoubtTitle`);
  if (!hiddenInput || !previewWrap || !previewImg) return;

  const handleFile = async (file) => {
    if (!file) return;
    if (statusEl) statusEl.textContent = tx('Preparing photo...', 'फोटो तैयार किया जा रहा है...');
    try {
      const dataUrl = await compressDoubtPhoto(file);
      hiddenInput.value = dataUrl;
      previewImg.src = dataUrl;
      previewWrap.hidden = false;
      if (titleInput) titleInput.required = false;
      if (statusEl) statusEl.textContent = tx('Photo attached! Add your question or post directly.', 'फोटो जुड़ गया है! प्रश्न लिखें या सीधे पोस्ट करें।');
    } catch (err) {
      if (statusEl) statusEl.textContent = `⚠️ ${err.message}`;
    }
  };

  cameraInput?.addEventListener('change', (e) => handleFile(e.target.files?.[0]));
  fileInput?.addEventListener('change', (e) => handleFile(e.target.files?.[0]));
  removeBtn?.addEventListener('click', () => {
    hiddenInput.value = '';
    previewImg.src = '';
    previewWrap.hidden = true;
    if (cameraInput) cameraInput.value = '';
    if (fileInput) fileInput.value = '';
    if (titleInput) titleInput.required = true;
    if (statusEl) statusEl.textContent = '';
  });
}

function storeUpdatedDoubt(doubt, chKey = null) {
  if (!doubt) return;
  state.doubtDetailsMap.set(doubt.slug, doubt);
  state.doubtDetailsMap.set(String(doubt.id), doubt);
  if (Array.isArray(state.doubtsList)) {
    const idx = state.doubtsList.findIndex((d) => d.id === doubt.id);
    if (idx >= 0) state.doubtsList[idx] = doubt;
    else state.doubtsList.unshift(doubt);
  }
  const targetKey = chKey || (doubt.classId && doubt.subjectId && doubt.chapterId ? `${doubt.classId}/${doubt.subjectId}/${doubt.chapterId}` : null);
  if (targetKey && state.chapterDoubtsMap.has(targetKey)) {
    const list = state.chapterDoubtsMap.get(targetKey).slice();
    const idx = list.findIndex((d) => d.id === doubt.id);
    if (idx >= 0) list[idx] = doubt;
    else list.unshift(doubt);
    state.chapterDoubtsMap.set(targetKey, list);
  }
}

function renderDoubtAskFormHtml({ idPrefix = 'chapter', fixedContext = null } = {}) {
  const classes = getCatalogClasses();
  return `
    <form class="doubt-ask-form" id="${idPrefix}AskDoubtForm">
      <div class="doubt-form-grid">
        <div class="doubt-field">
          <label for="${idPrefix}StudentName">${tx('Your Name', 'आपका नाम')} *</label>
          <input type="text" id="${idPrefix}StudentName" name="studentName" required minlength="2" maxlength="80" placeholder="${tx('e.g., Aarav Sharma', 'जैसे: आरव शर्मा')}" />
        </div>
        ${
          fixedContext
            ? `<div class="doubt-field">
                <label>${tx('Chapter Topic', 'अध्याय विषय')}</label>
                <input type="text" readonly value="${escapeHtml(`${fixedContext.clsName} • ${fixedContext.subjName} • Ch ${fixedContext.chNum}`)}" />
              </div>`
            : `<div class="doubt-field">
                <label for="${idPrefix}DoubtClass">${tx('Class & Subject (Optional)', 'कक्षा व विषय (वैकल्पिक)')}</label>
                <div class="doubt-select-pair">
                  <select id="${idPrefix}DoubtClass" name="classId">
                    <option value="">${tx('Select Class', 'कक्षा चुनें')}</option>
                    ${classes.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(localizeClass(c, state.medium).name)}</option>`).join('')}
                  </select>
                  <select id="${idPrefix}DoubtSubject" name="subjectId">
                    <option value="">${tx('Select Subject', 'विषय चुनें')}</option>
                  </select>
                </div>
              </div>`
        }
      </div>
      <div class="doubt-field">
        <label for="${idPrefix}DoubtTitle">${tx('Write Your Question / Doubt', 'अपना प्रश्न / डाउट लिखें')} *</label>
        <input type="text" id="${idPrefix}DoubtTitle" name="title" required minlength="3" maxlength="250" placeholder="${tx('e.g., Why does Euclid Division Lemma use r < b? (or attach a photo below)', 'जैसे: प्रश्न लिखें या नीचे फोटो खींचकर अपलोड करें')}" />
      </div>
      <div class="doubt-field">
        <label>${tx('Or Click / Upload Question Photo (Optional)', 'या प्रश्न की फोटो खींचें / अपलोड करें (वैकल्पिक)')}</label>
        <div class="doubt-photo-actions">
          <label class="btn doubt-photo-btn">
            📷 ${tx('Take Photo', 'फोटो खींचें')}
            <input type="file" id="${idPrefix}CameraInput" accept="image/*" capture="environment" hidden />
          </label>
          <label class="btn doubt-photo-btn">
            🖼️ ${tx('Upload Image', 'गैलरी से चुनें')}
            <input type="file" id="${idPrefix}FileInput" accept="image/jpeg,image/png,image/webp,image/*" hidden />
          </label>
        </div>
        <input type="hidden" id="${idPrefix}ImageData" name="imageData" value="" />
        <div class="doubt-photo-preview-wrap" id="${idPrefix}PhotoPreviewWrap" hidden>
          <img id="${idPrefix}PhotoPreviewImg" alt="${tx('Attached doubt preview', 'संलग्न फोटो')}" />
          <button type="button" class="btn btn-sm" id="${idPrefix}RemovePhotoBtn">✕ ${tx('Remove Photo', 'फोटो हटाएं')}</button>
        </div>
      </div>
      <div class="doubt-field">
        <label for="${idPrefix}DoubtDetails">${tx('More Details / What You Tried (Optional)', 'अतिरिक्त विवरण (वैकल्पिक)')}</label>
        <textarea id="${idPrefix}DoubtDetails" name="details" rows="2" maxlength="2000" placeholder="${tx('Share the exact step or concept where you got stuck...', 'वह स्टेप या बिंदु लिखें जहाँ आपको समझने में कठिनाई हो रही है...')}"></textarea>
      </div>
      <div class="doubt-form-footer">
        <button type="submit" class="btn btn-primary">${tx('Post Question to Q&A →', 'प्रश्न पोस्ट करें →')}</button>
        <span class="doubt-form-note">${tx('Teachers and fellow students can answer your question here.', 'यहाँ शिक्षक और अन्य विद्यार्थी आपके प्रश्न का उत्तर दे सकते हैं।')}</span>
      </div>
      <div class="doubt-form-status" id="${idPrefix}DoubtStatus" aria-live="polite"></div>
    </form>
  `;
}

function renderDoubtItemCard(d, { showChapterTag = true, inlineReply = true } = {}) {
  const answers = d.answers || [];
  const isAnswered = answers.length > 0;
  const scope = [d.className, d.subjectName, d.chapterTitle ? `${tx('Ch', 'अध्याय')} ${d.chapterNumber}` : ''].filter(Boolean).join(' • ');
  return `
    <article id="doubt-${d.id}" class="doubt-card">
      <div class="doubt-card-head">
        <div class="doubt-card-badges">
          <span class="doubt-status-pill ${isAnswered ? 'answered' : 'open'}">
            ${isAnswered ? tx(`✓ ${answers.length} Answer${answers.length > 1 ? 's' : ''}`, `✓ ${answers.length} उत्तर`) : tx('Awaiting Answer', 'उत्तर प्रतीक्षित')}
          </span>
          ${showChapterTag && scope ? `<span class="pill-tag">${escapeHtml(scope)}</span>` : ''}
        </div>
        <button type="button" class="doubt-upvote-btn" data-upvote-doubt="${d.id}" title="${tx('Helpful Question', 'उपयोगी प्रश्न')}">
          👍 <span>${Number(d.upvotes || 0)}</span>
        </button>
      </div>
      <h3 class="doubt-card-title">
        <a href="/doubts/${escapeHtml(d.slug)}">${escapeMultiline(d.title)}</a>
      </h3>
      <div class="doubt-card-meta">
        ${tx('Asked by', 'पूछा गया:')} <strong>${escapeHtml(d.studentName)}</strong> • ${escapeHtml((d.createdAt || '').slice(0, 10))}
      </div>
      ${d.details ? `<p class="doubt-card-details">${escapeMultiline(d.details)}</p>` : ''}
      ${d.imageUrl ? `<a href="${escapeHtml(d.imageUrl)}" target="_blank" rel="noopener" class="doubt-photo-link"><figure class="doubt-photo-wrap"><img src="${escapeHtml(d.imageUrl)}" alt="${escapeHtml(d.title)}" loading="lazy" /></figure></a>` : ''}
      ${
        isAnswered
          ? `<div class="doubt-answer-preview">
              <div class="doubt-ans-head">
                <strong>${escapeHtml(answers[0].authorName)}</strong>
                <span class="pill-tag ${answers[0].authorRole === 'teacher' ? 'success' : ''}">${answers[0].authorRole === 'teacher' ? tx('Teacher', 'शिक्षक') : tx('Student', 'छात्र')}</span>
              </div>
              <p>${escapeMultiline(answers[0].answerText)}</p>
            </div>`
          : ''
      }
      <div class="doubt-card-actions">
        <a href="/doubts/${escapeHtml(d.slug)}" class="btn btn-sm">${tx('View Full Q&A Page →', 'पूरा Q&A पेज देखें →')}</a>
        ${
          inlineReply
            ? `<button type="button" class="btn btn-sm" data-open-reply="${d.id}">${tx('✍️ Write an Answer', '✍️ उत्तर लिखें')}</button>`
            : ''
        }
      </div>
      ${
        inlineReply
          ? `<form class="doubt-inline-reply-form" data-reply-form="${d.id}" hidden>
              <div class="doubt-reply-row">
                <input type="text" name="authorName" required minlength="2" maxlength="80" placeholder="${tx('Your Name', 'आपका नाम')}" />
                <select name="authorRole" aria-label="${tx('Role', 'भूमिका')}">
                  <option value="student">${tx('Student', 'छात्र / छात्रा')}</option>
                  <option value="teacher">${tx('Teacher / Tutor', 'शिक्षक')}</option>
                </select>
              </div>
              <textarea name="answerText" rows="2" required minlength="5" maxlength="4000" placeholder="${tx('Write a clear, helpful answer...', 'स्पष्ट और सटीक उत्तर लिखें...')}"></textarea>
              <button type="submit" class="btn btn-primary btn-sm">${tx('Submit Answer', 'उत्तर सबमिट करें')}</button>
            </form>`
          : ''
      }
    </article>
  `;
}

function renderChapterDoubtsSection(cls, subj, ch) {
  const chKey = `${cls.id}/${subj.id}/${ch.id}`;
  const doubts = state.chapterDoubtsMap.get(chKey);
  const list = Array.isArray(doubts) ? doubts : [];
  return `
    <section class="doubt-chapter-section" id="chapterDoubtsSection">
      <div class="doubt-section-header">
        <div>
          <span class="pill-tag primary">${tx('Student Q&A', 'छात्र प्रश्न-उत्तर (Q&A)')}</span>
          <h2>${tx(`Ask a Doubt on Chapter ${ch.number}`, `अध्याय ${ch.number} से जुड़ा अपना प्रश्न पूछें`)}</h2>
          <p>${tx('Stuck on a concept or homework question? Type your doubt or snap a photo to get answers from teachers & peers.', 'किसी प्रश्न या होमवर्क में कठिनाई है? प्रश्न लिखें या फोटो खींचकर पूछें — शिक्षक व सहपाठी यहाँ उत्तर देंगे।')}</p>
        </div>
        <a href="/doubts" class="btn">${tx('All Student Q&As →', 'सभी छात्र प्रश्न →')}</a>
      </div>

      <div class="doubt-form-card">
        ${renderDoubtAskFormHtml({
          idPrefix: 'chapter',
          fixedContext: { clsName: cls.name, subjName: subj.name, chNum: ch.number }
        })}
      </div>

      <div class="doubt-list-wrap" id="chapterDoubtsList">
        ${
          doubts === undefined
            ? `<p class="doubt-loading-note">${tx('Loading student doubts for this chapter...', 'इस अध्याय के प्रश्न लोड हो रहे हैं...')}</p>`
            : list.length
            ? list.map((d) => renderDoubtItemCard(d, { showChapterTag: false, inlineReply: true })).join('')
            : `<div class="empty-state">${tx('No doubts asked on this chapter yet. Be the first to ask above!', 'इस अध्याय में अभी कोई प्रश्न नहीं पूछा गया है। ऊपर अपना पहला प्रश्न पूछें!')}</div>`
        }
      </div>
    </section>
  `;
}

function bindDoubtListEvents(rootEl, { onReload, chContext = null } = {}) {
  if (!rootEl) return;

  rootEl.querySelectorAll('[data-upvote-doubt]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const qid = btn.dataset.upvoteDoubt;
      btn.disabled = true;
      try {
        const updated = await sendDoubtUpvote(qid);
        storeUpdatedDoubt(updated, chContext ? `${chContext.cls.id}/${chContext.subj.id}/${chContext.ch.id}` : null);
        if (onReload) onReload();
      } catch {
        btn.disabled = false;
      }
    });
  });

  rootEl.querySelectorAll('[data-open-reply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.openReply;
      const form = rootEl.querySelector(`[data-reply-form="${qid}"]`);
      if (form) form.hidden = !form.hidden;
    });
  });

  rootEl.querySelectorAll('[data-reply-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const qid = form.dataset.replyForm;
      const fd = new FormData(form);
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const updated = await submitDoubtAnswer(qid, {
          authorName: fd.get('authorName'),
          authorRole: fd.get('authorRole'),
          answerText: fd.get('answerText')
        });
        storeUpdatedDoubt(updated, chContext ? `${chContext.cls.id}/${chContext.subj.id}/${chContext.ch.id}` : null);
        if (onReload) onReload();
        else render();
      } catch (err) {
        alert(err.message);
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  });
}

function attachChapterDoubtsEvents(cls, subj, ch) {
  const chKey = `${cls.id}/${subj.id}/${ch.id}`;
  if (!state.chapterDoubtsMap.has(chKey)) {
    fetchDoubtsList({ classId: cls.id, subjectId: subj.id, chapterId: ch.id })
      .then((list) => {
        state.chapterDoubtsMap.set(chKey, list);
        if (parseRoute().view === 'chapter') {
          const wrap = document.getElementById('chapterDoubtsList');
          if (wrap) {
            wrap.innerHTML = list.length
              ? list.map((d) => renderDoubtItemCard(d, { showChapterTag: false, inlineReply: true })).join('')
              : `<div class="empty-state">${tx('No doubts asked on this chapter yet. Be the first to ask above!', 'इस अध्याय में अभी कोई प्रश्न नहीं पूछा गया है। ऊपर अपना पहला प्रश्न पूछें!')}</div>`;
            bindDoubtListEvents(wrap, {
              chContext: { cls, subj, ch },
              onReload: () => render()
            });
          }
        }
      })
      .catch(() => {});
  }

  bindDoubtPhotoPicker('chapter');
  const form = document.getElementById('chapterAskDoubtForm');
  const statusEl = document.getElementById('chapterDoubtStatus');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (statusEl) statusEl.textContent = tx('Posting your question...', 'आपका प्रश्न पोस्ट किया जा रहा है...');
      try {
        const created = await submitDoubtQuestion({
          studentName: fd.get('studentName'),
          title: fd.get('title'),
          details: fd.get('details'),
          imageData: fd.get('imageData') || null,
          classId: cls.id,
          subjectId: subj.id,
          chapterId: ch.id,
          medium: state.medium
        });
        if (!state.chapterDoubtsMap.has(chKey)) state.chapterDoubtsMap.set(chKey, []);
        storeUpdatedDoubt(created, chKey);
        render();
        const freshStatus = document.getElementById('chapterDoubtStatus');
        if (freshStatus && created) {
          freshStatus.innerHTML = `✅ ${tx('Question published!', 'प्रश्न प्रकाशित हो गया!')} <a href="/doubts/${escapeHtml(created.slug)}">${tx('Open Q&A Page →', 'Q&A पेज खोलें →')}</a>`;
        }
      } catch (err) {
        if (statusEl) statusEl.textContent = `⚠️ ${err.message}`;
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  bindDoubtListEvents(document.getElementById('chapterDoubtsList'), {
    chContext: { cls, subj, ch },
    onReload: () => render()
  });
}

function renderDoubtsHubView() {
  const allDoubts = state.doubtsList || [];
  const filtered = allDoubts.filter((d) => {
    if (state.doubtFilterClass !== 'all' && String(d.classId || '') !== state.doubtFilterClass) return false;
    const q = state.doubtSearchQuery.trim().toLowerCase();
    if (q) {
      const hay = `${d.title} ${d.details} ${d.studentName} ${(d.answers || []).map((a) => a.answerText).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <span class="crumb-current">${tx('Ask a Doubt (Q&A)', 'प्रश्न पूछें (Q&A)')}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${tx('Free CBSE Student Q&A • Class 6 to 10', 'निःशुल्क CBSE छात्र Q&A • कक्षा 6 से 10')}</span>
          <h1>${tx('Ask a Doubt & Community Q&A', 'अपना डाउट पूछें — छात्र प्रश्न-उत्तर मंच')}</h1>
          <p>${tx(
            'Ask any CBSE / NCERT homework question across Class 6–10 by typing or uploading a question photo. Get clear step-by-step answers from teachers & peers.',
            'कक्षा 6 से 10 का कोई भी NCERT प्रश्न लिखकर या फोटो खींचकर पूछें और शिक्षकों व छात्रों से स्पष्ट हल प्राप्त करें।'
          )}</p>
        </div>
        <a href="/" class="btn">${tx('← Back to Home', '← होम पर जाएं')}</a>
      </section>

      <section class="doubt-form-card" style="margin-bottom:24px;">
        <h2 style="margin-bottom:12px;">${tx('Ask Your Question', 'नया प्रश्न पूछें')}</h2>
        ${renderDoubtAskFormHtml({ idPrefix: 'hub' })}
      </section>

      <section class="doubt-hub-controls">
        <input type="search" id="doubtHubSearchInput" placeholder="${tx('Search asked questions...', 'पूछे गए प्रश्न खोजें...')}" value="${escapeHtml(state.doubtSearchQuery)}" />
        <div class="search-filters" id="doubtClassFilterChips">
          <button type="button" class="filter-chip ${state.doubtFilterClass === 'all' ? 'active' : ''}" data-doubt-cls="all">${tx('All Classes', 'सभी कक्षाएं')}</button>
          ${['6', '7', '8', '9', '10']
            .map((cid) => `<button type="button" class="filter-chip ${state.doubtFilterClass === cid ? 'active' : ''}" data-doubt-cls="${cid}">${tx(`Class ${cid}`, `कक्षा ${cid}`)}</button>`)
            .join('')}
        </div>
      </section>

      <div class="doubt-list-wrap" id="hubDoubtsList">
        ${
          filtered.length
            ? filtered.map((d) => renderDoubtItemCard(d, { showChapterTag: true, inlineReply: true })).join('')
            : `<div class="empty-state">${tx('No questions match your filter yet. Ask the first question above!', 'अभी कोई प्रश्न नहीं मिला। ऊपर अपना पहला प्रश्न पूछें!')}</div>`
        }
      </div>
    </div>
  `;
}

function attachDoubtsHubEvents() {
  const classSel = document.getElementById('hubDoubtClass');
  const subjSel = document.getElementById('hubDoubtSubject');
  if (classSel && subjSel) {
    classSel.addEventListener('change', () => {
      const cls = getCatalogClassById(classSel.value);
      subjSel.innerHTML = `<option value="">${tx('Select Subject', 'विषय चुनें')}</option>` +
        (cls ? cls.subjects.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(localizeSubject(cls.id, s, state.medium).name)}</option>`).join('') : '');
    });
  }

  bindDoubtPhotoPicker('hub');
  const form = document.getElementById('hubAskDoubtForm');
  const statusEl = document.getElementById('hubDoubtStatus');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (statusEl) statusEl.textContent = tx('Publishing question...', 'प्रश्न प्रकाशित किया जा रहा है...');
      try {
        const created = await submitDoubtQuestion({
          studentName: fd.get('studentName'),
          classId: fd.get('classId') || null,
          subjectId: fd.get('subjectId') || null,
          title: fd.get('title'),
          details: fd.get('details'),
          imageData: fd.get('imageData') || null,
          medium: state.medium
        });
        if (!Array.isArray(state.doubtsList)) state.doubtsList = [];
        storeUpdatedDoubt(created);
        navigateTo(`/doubts/${created.slug}`);
      } catch (err) {
        if (statusEl) statusEl.textContent = `⚠️ ${err.message}`;
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  document.getElementById('doubtHubSearchInput')?.addEventListener('input', (e) => {
    state.doubtSearchQuery = e.target.value;
    const listWrap = document.getElementById('hubDoubtsList');
    if (listWrap) {
      render();
      const inp = document.getElementById('doubtHubSearchInput');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    }
  });

  document.querySelectorAll('[data-doubt-cls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.doubtFilterClass = btn.dataset.doubtCls;
      render();
    });
  });

  bindDoubtListEvents(document.getElementById('hubDoubtsList'), { onReload: () => render() });
}

function renderDoubtDetailView(doubt) {
  const answers = doubt.answers || [];
  const scope = [doubt.className, doubt.subjectName, doubt.chapterTitle ? `${tx('Chapter', 'अध्याय')} ${doubt.chapterNumber}: ${doubt.chapterTitle}` : '']
    .filter(Boolean)
    .join(' • ');
  const chapterHref =
    doubt.classId && doubt.subjectId && doubt.chapterId
      ? `/class/${doubt.classId}/${doubt.subjectId}/${doubt.chapterId}`
      : null;

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">${tx('Home', 'होम')}</a>
        <span>/</span>
        <a href="/doubts">${tx('Student Q&A', 'छात्र Q&A')}</a>
        <span>/</span>
        <span class="crumb-current">${tx(`Question #${doubt.id}`, `प्रश्न #${doubt.id}`)}</span>
      </nav>

      <article class="chapter-content-card doubt-detail-card">
        <div class="doubt-card-head">
          <div class="tag-row">
            ${scope ? `<span class="pill-tag primary">${escapeHtml(scope)}</span>` : `<span class="pill-tag primary">${tx('CBSE Class 6–10 Q&A', 'CBSE कक्षा 6–10 Q&A')}</span>`}
            <span class="doubt-status-pill ${answers.length ? 'answered' : 'open'}">
              ${answers.length ? tx(`✓ ${answers.length} Answer${answers.length > 1 ? 's' : ''}`, `✓ ${answers.length} उत्तर`) : tx('Awaiting Answer', 'उत्तर प्रतीक्षित')}
            </span>
          </div>
          <button type="button" class="doubt-upvote-btn" id="detailDoubtUpvoteBtn">
            👍 <span>${Number(doubt.upvotes || 0)}</span>
          </button>
        </div>

        <h1>${escapeMultiline(doubt.title)}</h1>
        <p class="doubt-card-meta">${tx('Asked by', 'पूछा गया:')} <strong>${escapeHtml(doubt.studentName)}</strong> • ${escapeHtml((doubt.createdAt || '').slice(0, 10))}</p>
        ${doubt.details ? `<div class="note-box" style="margin:14px 0;"><p>${escapeMultiline(doubt.details)}</p></div>` : ''}
        ${doubt.imageUrl ? `<a href="${escapeHtml(doubt.imageUrl)}" target="_blank" rel="noopener" class="doubt-photo-link"><figure class="doubt-photo-wrap detail"><img src="${escapeHtml(doubt.imageUrl)}" alt="${escapeHtml(doubt.title)}" /></figure></a>` : ''}
        <div style="display:flex; flex-wrap:wrap; gap:10px; margin:14px 0 22px;">
          ${chapterHref ? `<a href="${chapterHref}" class="btn">${tx('Open Related NCERT Chapter →', 'संबंधित NCERT अध्याय खोलें →')}</a>` : ''}
          <a href="/doubts" class="btn">${tx('← All Student Doubts', '← सभी प्रश्न देखें')}</a>
        </div>

        <section class="doubt-answers-list">
          <h2>${tx(`Answers (${answers.length})`, `उत्तर (${answers.length})`)}</h2>
          ${
            answers.length
              ? answers
                  .map(
                    (a) => `
                    <article id="ans-${a.id}" class="doubt-answer-card ${a.isAccepted ? 'accepted' : ''}">
                      <div class="doubt-ans-head">
                        <div>
                          <strong>${escapeHtml(a.authorName)}</strong>
                          <span class="pill-tag ${a.authorRole === 'teacher' ? 'success' : ''}">${a.authorRole === 'teacher' ? tx('Teacher', 'शिक्षक') : tx('Student', 'छात्र')}</span>
                          ${a.isAccepted ? `<span class="pill-tag primary">✓ ${tx('Accepted Answer', 'मान्य उत्तर')}</span>` : ''}
                        </div>
                        <span class="doubt-card-meta">${escapeHtml((a.createdAt || '').slice(0, 10))}</span>
                      </div>
                      <p class="doubt-answer-body">${escapeMultiline(a.answerText)}</p>
                    </article>`
                  )
                  .join('')
              : `<div class="empty-state">${tx('No answers yet. Know the solution? Write an answer below to help!', 'अभी तक कोई उत्तर नहीं है। यदि आप उत्तर जानते हैं तो नीचे लिखें!')}</div>`
          }
        </section>

        <section class="doubt-form-card" style="margin-top:24px;">
          <h3>${tx('Post Your Answer', 'अपना उत्तर लिखें')}</h3>
          <form id="detailAnswerForm" class="doubt-ask-form" style="margin-top:12px;">
            <div class="doubt-form-grid">
              <div class="doubt-field">
                <label for="ansAuthorName">${tx('Your Name', 'आपका नाम')} *</label>
                <input type="text" id="ansAuthorName" name="authorName" required minlength="2" maxlength="80" placeholder="${tx('e.g., Priya Verma', 'जैसे: प्रिया वर्मा')}" />
              </div>
              <div class="doubt-field">
                <label for="ansAuthorRole">${tx('Your Role', 'आपकी भूमिका')}</label>
                <select id="ansAuthorRole" name="authorRole">
                  <option value="student">${tx('Student / Classmate', 'छात्र / सहपाठी')}</option>
                  <option value="teacher">${tx('Teacher / Subject Expert', 'शिक्षक / विषय विशेषज्ञ')}</option>
                </select>
              </div>
            </div>
            <div class="doubt-field">
              <label for="ansBody">${tx('Write Complete Step-by-Step Answer', 'संपूर्ण उत्तर लिखें')} *</label>
              <textarea id="ansBody" name="answerText" rows="4" required minlength="5" maxlength="4000" placeholder="${tx('Explain clearly step by step so students can understand easily...', 'सरल और स्पष्ट शब्दों में समझाएं...')}"></textarea>
            </div>
            <div class="doubt-form-footer">
              <button type="submit" class="btn btn-primary">${tx('Submit Answer to Q&A →', 'उत्तर सबमिट करें →')}</button>
            </div>
            <div class="doubt-form-status" id="detailAnswerStatus" aria-live="polite"></div>
          </form>
        </section>
      </article>
    </div>
  `;
}

function attachDoubtDetailEvents(doubt) {
  document.getElementById('detailDoubtUpvoteBtn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      const updated = await sendDoubtUpvote(doubt.id);
      storeUpdatedDoubt(updated);
      render();
    } catch {
      btn.disabled = false;
    }
  });

  const form = document.getElementById('detailAnswerForm');
  const statusEl = document.getElementById('detailAnswerStatus');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (statusEl) statusEl.textContent = tx('Saving your answer...', 'उत्तर सहेजा जा रहा है...');
      try {
        const updated = await submitDoubtAnswer(doubt.id, {
          authorName: fd.get('authorName'),
          authorRole: fd.get('authorRole'),
          answerText: fd.get('answerText')
        });
        storeUpdatedDoubt(updated);
        render();
      } catch (err) {
        if (statusEl) statusEl.textContent = `⚠️ ${err.message}`;
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

/* Search Modal Logic */
let searchDebounceTimer = null;
let searchReqCounter = 0;

function openSearchModal(initialQuery = '') {
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('globalSearchInput');
  if (!modal || !input) return;

  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  input.value = initialQuery;
  renderSearchResults(initialQuery);
  setTimeout(() => input.focus(), 20);
}

function closeSearchModal() {
  const modal = document.getElementById('searchModal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
}

function renderSearchResults(query) {
  const container = document.getElementById('searchResults');
  if (!container) return;

  clearTimeout(searchDebounceTimer);
  const currentReq = ++searchReqCounter;

  searchDebounceTimer = setTimeout(async () => {
    try {
      const matches = await searchRemote(query, state.searchFilterClass, state.medium);
      if (currentReq !== searchReqCounter) return;

      if (!matches.length) {
        container.innerHTML = `<div class="empty-state">${tx(
          `No NCERT chapters or solutions matched "<strong>${escapeHtml(query)}</strong>". Try searching "Triangles", "Electricity", "Fractions", or "Mazzini".`,
          `"<strong>${escapeHtml(query)}</strong>" से मिलता कोई NCERT अध्याय या प्रश्न नहीं मिला। "पृथ्वी", "लोकतंत्र", "Triangles" या "Electricity" खोजकर देखें।`
        )}</div>`;
        return;
      }

      container.innerHTML = matches
        .map(
          (item) => `
          <a href="${item.route}" class="search-result-item" data-search-link>
            <div class="tag-row">
              <span class="pill-tag primary">${escapeHtml(item.className)}</span>
              <span class="pill-tag">${escapeHtml(item.subjectName)}</span>
              <span class="pill-tag">${item.type === 'chapter' ? tx('Chapter', 'अध्याय') : tx('Question', 'प्रश्न')}</span>
            </div>
            <strong style="font-size:0.95rem;">${escapeHtml(item.title)}</strong>
            <span style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(item.subtitle)}</span>
          </a>
        `
        )
        .join('');

      container.querySelectorAll('[data-search-link]').forEach((el) => {
        el.addEventListener('click', () => closeSearchModal());
      });
    } catch {
      if (currentReq === searchReqCounter) {
        container.innerHTML = `<div class="empty-state">${tx('Search temporarily unavailable.', 'खोज अभी उपलब्ध नहीं है।')}</div>`;
      }
    }
  }, 100);
}

/* Bookmarks Modal Logic */
function openBookmarksModal() {
  const modal = document.getElementById('bookmarksModal');
  const body = document.getElementById('bookmarksBody');
  if (!modal || !body) return;

  const stats = getDatasetStats();
  const completedCount = state.completedChapters.size;

  body.innerHTML = `
    <div class="note-box">
      <h3>${tx('Study Progress', 'अध्ययन प्रगति')}</h3>
      <p style="margin:0; font-size:0.9rem;">${tx(
        `You have completed <strong>${completedCount}</strong> out of <strong>${stats.chaptersCount}</strong> chapters across Classes 6–10.`,
        `आपने कक्षा 6–10 के कुल <strong>${stats.chaptersCount}</strong> में से <strong>${completedCount}</strong> अध्याय पूरे किए हैं।`
      )}</p>
    </div>
    <h3 style="margin: 8px 0 4px; font-size: 0.95rem;">${tx('Saved Questions', 'सहेजे गए प्रश्न')} (${state.bookmarkedQuestions.length})</h3>
    ${
      state.bookmarkedQuestions.length
        ? state.bookmarkedQuestions
            .map(
              (b) => `
            <div class="search-result-item">
              <div class="tag-row" style="justify-content:space-between;">
                <span class="pill-tag primary">${escapeHtml(b.meta)}</span>
                <button type="button" class="close-modal-btn" data-remove-bookmark="${escapeHtml(b.id)}">${tx('Remove', 'हटाएं')}</button>
              </div>
              <a href="${b.route}" data-bookmark-nav style="font-weight:600; font-size:0.93rem;">${escapeHtml(b.question)}</a>
            </div>
          `
            )
            .join('')
        : `<div class="empty-state">${tx(
            'No saved questions yet. Click "☆ Save" on any NCERT solution to revise it here later!',
            'अभी कोई प्रश्न सहेजा नहीं गया है। किसी भी NCERT समाधान पर "☆ सहेजें" दबाएं!'
          )}</div>`
    }
  `;

  body.querySelectorAll('[data-bookmark-nav]').forEach((a) => {
    a.addEventListener('click', () => closeBookmarksModal());
  });

  body.querySelectorAll('[data-remove-bookmark]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.removeBookmark;
      state.bookmarkedQuestions = state.bookmarkedQuestions.filter((b) => b.id !== id);
      saveJSON(STORAGE_KEYS.bookmarks, state.bookmarkedQuestions);
      updateBookmarkBadge();
      openBookmarksModal();
      render();
    });
  });

  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
}

function closeBookmarksModal() {
  const modal = document.getElementById('bookmarksModal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
}

function init() {
  applyTheme(state.theme);
  applyMedium(state.medium, false);
  updateBookmarkBadge();

  document.querySelectorAll('#mediumSwitch .medium-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyMedium(btn.dataset.medium);
    });
  });

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
  });

  document.getElementById('openSearchBtn')?.addEventListener('click', () => openSearchModal());
  document.getElementById('closeSearchBtn')?.addEventListener('click', closeSearchModal);
  document.getElementById('searchModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'searchModal') closeSearchModal();
  });

  document.getElementById('globalSearchInput')?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.querySelectorAll('#searchClassFilters .filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.searchFilterClass = chip.dataset.filter;
      document.querySelectorAll('#searchClassFilters .filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const input = document.getElementById('globalSearchInput');
      renderSearchResults(input ? input.value : '');
    });
  });

  document.getElementById('bookmarksBtn')?.addEventListener('click', openBookmarksModal);
  document.getElementById('closeBookmarksBtn')?.addEventListener('click', closeBookmarksModal);
  document.getElementById('bookmarksModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'bookmarksModal') closeBookmarksModal();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      closeSearchModal();
      closeBookmarksModal();
    }
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (link.target && link.target !== '_self') return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const href = link.getAttribute('href') || '';
    if (
      href === '/' ||
      href === '/doubts' ||
      href.startsWith('/doubts/') ||
      href === '/about' ||
      href === '/contact' ||
      href === '/privacy-policy' ||
      href === '/sitemap' ||
      href === '/admin/seo' ||
      href.startsWith('/class/') ||
      href.startsWith('/resource/')
    ) {
      e.preventDefault();
      navigateTo(href);
    }
  });

  window.addEventListener('popstate', () => {
    state.activeQuestionId = null;
    window.scrollTo(0, 0);
    render();
  });

  window.addEventListener('hashchange', () => {
    state.activeQuestionId = null;
    window.scrollTo(0, 0);
    render();
  });

  const initialTab = new URLSearchParams(window.location.search).get('tab');
  if (initialTab === 'notes' || initialTab === 'summary') {
    state.activeTab = 'notes';
  } else if (initialTab === 'quiz' || initialTab === 'solutions') {
    state.activeTab = initialTab;
  }

  render();

  const initialQuery = new URLSearchParams(window.location.search).get('q');
  if (initialQuery) {
    openSearchModal(initialQuery);
  }
}

init();
