import {
  CLASSES,
  getClassById,
  getSubjectById,
  getChapterById,
  getDatasetStats,
  buildSearchIndex,
  getFeaturedChapters
} from './data/index.js';

const STORAGE_KEYS = {
  theme: 'sl_theme_v1',
  completed: 'sl_completed_chapters_v1',
  bookmarks: 'sl_bookmarked_questions_v1'
};

const RESOURCE_TOPICS = {
  solutions: {
    id: 'solutions',
    title: 'NCERT Solutions',
    icon: '📘',
    tab: 'solutions',
    buttonSuffix: 'NCERT Solutions',
    subtitle: 'Select your class (Class 10 to 6) and choose any subject to read step-by-step NCERT exercise & in-text solutions.'
  },
  notes: {
    id: 'notes',
    title: 'Revision Notes & Formulas',
    icon: '📝',
    tab: 'notes',
    buttonSuffix: 'Notes & Formulas',
    subtitle: 'Select your class (Class 10 to 6) and choose any subject for chapter summaries, key concepts, and formula sheets.'
  },
  quiz: {
    id: 'quiz',
    title: 'Practice MCQs & Quizzes',
    icon: '🎯',
    tab: 'quiz',
    buttonSuffix: 'Practice Quiz',
    subtitle: 'Select your class (Class 10 to 6) and choose any subject to test yourself with CBSE-pattern MCQs and instant answers.'
  },
  print: {
    id: 'print',
    title: 'Printable Study Sheets',
    icon: '🖨️',
    tab: 'solutions',
    buttonSuffix: 'Study Sheets',
    subtitle: 'Select your class (Class 10 to 6) and open any subject chapter to save or print clean step-by-step PDF study sheets.'
  }
};

const searchIndex = buildSearchIndex();

const state = {
  theme: loadJSON(STORAGE_KEYS.theme, 'light'),
  completedChapters: new Set(loadJSON(STORAGE_KEYS.completed, [])),
  bookmarkedQuestions: loadJSON(STORAGE_KEYS.bookmarks, []),
  activeTab: 'solutions',
  activeQuestionId: null,
  explorerClassId: '10',
  openSolutions: new Set(),
  searchFilterClass: 'all',
  quizAnswers: {}
};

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

function chapterKey(classId, subjectId, chapterId) {
  return `${classId}/${subjectId}/${chapterId}`;
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  saveJSON(STORAGE_KEYS.theme, state.theme);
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

function parseRoute() {
  const hash = (window.location.hash || '#home').replace(/^#/, '');
  if (!hash || hash === 'home') return { view: 'home' };

  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'resource' && parts[1]) {
    return { view: 'resource', topicId: parts[1] };
  }
  if (parts[0] === 'class' && parts[1]) {
    const classId = parts[1];
    const subjectId = parts[2] || null;
    const chapterId = parts[3] || null;
    if (chapterId) return { view: 'chapter', classId, subjectId, chapterId };
    if (subjectId) return { view: 'subject', classId, subjectId };
    return { view: 'class', classId };
  }
  return { view: 'home' };
}

function render() {
  const route = parseRoute();
  const app = document.getElementById('app');
  if (!app) return;

  updateHeaderNavActive(route.classId || null);

  if (route.view === 'home') {
    document.title = 'School Learner — Free CBSE & NCERT Solutions (Class 6 to 10)';
    app.innerHTML = renderHome();
    attachHomeEvents();
    return;
  }

  if (route.view === 'resource') {
    const topic = RESOURCE_TOPICS[route.topicId];
    if (!topic) return redirectHome();
    document.title = `${topic.title} (Class 10 to 6) — School Learner`;
    app.innerHTML = renderResourceView(topic);
    attachResourceEvents(topic);
    return;
  }

  if (route.view === 'class') {
    const cls = getClassById(route.classId);
    if (!cls) return redirectHome();
    document.title = `${cls.name} NCERT Solutions — School Learner`;
    app.innerHTML = renderClassView(cls);
    return;
  }

  if (route.view === 'subject') {
    const cls = getClassById(route.classId);
    const subj = getSubjectById(route.classId, route.subjectId);
    if (!cls || !subj) return redirectHome();
    document.title = `${cls.name} ${subj.name} NCERT Solutions — School Learner`;
    app.innerHTML = renderSubjectView(cls, subj);
    return;
  }

  if (route.view === 'chapter') {
    const cls = getClassById(route.classId);
    const subj = getSubjectById(route.classId, route.subjectId);
    const ch = getChapterById(route.classId, route.subjectId, route.chapterId);
    if (!cls || !subj || !ch) return redirectHome();
    document.title = `${ch.title} (${cls.name} ${subj.name}) — School Learner`;
    app.innerHTML = renderChapterView(cls, subj, ch);
    attachChapterEvents(cls, subj, ch);
  }
}

function redirectHome() {
  window.location.hash = '#home';
}

function renderExplorerPanel(cls) {
  return `
    <div class="explorer-header-bar">
      <div>
        <h3>${escapeHtml(cls.name)} CBSE & NCERT Syllabus</h3>
        <p>${escapeHtml(cls.tagline)}</p>
      </div>
      <a href="#class/${cls.id}" class="btn btn-primary">Explore All ${escapeHtml(cls.name)} Subjects →</a>
    </div>
    <div class="explorer-subjects-grid">
      ${cls.subjects
        .map(
          (subj) => `
          <div class="explorer-subject-card">
            <div class="explorer-subject-head">
              <a href="#class/${cls.id}/${subj.id}" class="explorer-subject-title">
                <span>${subj.icon}</span>
                <span>${escapeHtml(subj.name)}</span>
              </a>
              <span class="pill-tag">${subj.chapters.length} ${subj.chapters.length === 1 ? 'Ch' : 'Chs'}</span>
            </div>
            <div class="explorer-chapter-links">
              ${subj.chapters
                .map(
                  (ch) => `
                  <a href="#class/${cls.id}/${subj.id}/${ch.id}" class="explorer-ch-pill" title="${escapeHtml(ch.title)}">
                    Ch ${ch.number}: ${escapeHtml(ch.title)}
                  </a>
                `
                )
                .join('')}
            </div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderHome() {
  const stats = getDatasetStats();
  const completedCount = state.completedChapters.size;
  const pct = stats.chaptersCount ? Math.round((completedCount / stats.chaptersCount) * 100) : 0;
  const featured = getFeaturedChapters();
  const activeExplorerCls = getClassById(state.explorerClassId) || CLASSES[CLASSES.length - 1];

  return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="hero-eyebrow">✨ 100% Free CBSE & NCERT Hub • Classes 6 to 10</span>
          <h1>Learn Smarter, Score Higher in <span class="highlight">CBSE Exams</span></h1>
          <p class="hero-sub">
            Step-by-step NCERT Solutions, quick revision notes, formula sheets, and chapter MCQs built exclusively for CBSE Class 6, 7, 8, 9, and 10 students.
          </p>
          <form class="hero-search-bar" id="heroSearchForm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" id="heroSearchInput" placeholder="Search CBSE topic, chapter or formula (e.g. Trigonometry, Electricity)..." autocomplete="off" />
            <button type="submit">Search</button>
          </form>
          <div class="trending-row">
            <span>Popular:</span>
            <button type="button" class="trending-chip" data-trend="Quadratic">Quadratic Equations</button>
            <button type="button" class="trending-chip" data-trend="Ohm">Ohm's Law</button>
            <button type="button" class="trending-chip" data-trend="Trigonometry">Trigonometry</button>
            <button type="button" class="trending-chip" data-trend="Fractions">Fractions</button>
          </div>
          <div class="hero-cta-row">
            <a href="#class/10" class="btn btn-orange">Start Class 10 Prep →</a>
            <a href="#cbse-classes" class="btn" id="scrollToClassesBtn">Browse Class 6–10</a>
          </div>
        </div>

        <aside class="hero-stats-card" aria-label="CBSE Quick Finder and Progress">
          <div class="stats-card-title">
            <span>CBSE Quick Finder</span>
            <span class="pill-tag primary">Class 6–10</span>
          </div>
          <form class="quick-finder-box" id="quickFinderForm">
            <div class="quick-finder-row">
              <select class="finder-select" id="finderClassSelect" aria-label="Select CBSE Class">
                ${CLASSES.map((c) => `<option value="${c.id}" ${c.id === '10' ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
              </select>
              <select class="finder-select" id="finderSubjectSelect" aria-label="Select Subject">
                ${(getClassById('10')?.subjects || [])
                  .map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`)
                  .join('')}
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center;">Open NCERT Solutions →</button>
          </form>

          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-value">${stats.classesCount}</div>
              <div class="stat-label">CBSE Classes (6–10)</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${stats.chaptersCount}</div>
              <div class="stat-label">Solved Chapters</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${stats.questionsCount}+</div>
              <div class="stat-label">Step-by-Step Q&As</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">100%</div>
              <div class="stat-label">Free & Board Focused</div>
            </div>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-row">
              <span>Your Study Progress</span>
              <span>${completedCount} / ${stats.chaptersCount} chapters (${pct}%)</span>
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
          <h2>Free CBSE Study Materials</h2>
          <p>Everything you need for daily school homework, unit tests, and CBSE Board exams.</p>
        </div>
      </div>
      <div class="resource-strip-grid">
        <a href="#resource/solutions" class="resource-card">
          <span class="resource-icon" aria-hidden="true">📘</span>
          <h3>NCERT Solutions</h3>
          <p>Clear step-by-step solved exercise & in-text questions written in CBSE marking style.</p>
          <span class="resource-cta">View Solutions →</span>
        </a>
        <a href="#resource/notes" class="resource-card">
          <span class="resource-icon" aria-hidden="true">📝</span>
          <h3>Revision Notes & Formulas</h3>
          <p>Crisp chapter summaries, chemical equations, and math formulas for fast exam revision.</p>
          <span class="resource-cta">Open Formula Sheets →</span>
        </a>
        <a href="#resource/quiz" class="resource-card">
          <span class="resource-icon" aria-hidden="true">🎯</span>
          <h3>Practice MCQs & Quizzes</h3>
          <p>Test your chapter clarity immediately with CBSE-pattern MCQs and instant explanations.</p>
          <span class="resource-cta">Take a Chapter Quiz →</span>
        </a>
        <a href="#resource/print" class="resource-card">
          <span class="resource-icon" aria-hidden="true">🖨️</span>
          <h3>Printable Study Sheets</h3>
          <p>Save any chapter’s complete Q&A solutions as a clean PDF using one-click Print / PDF.</p>
          <span class="resource-cta">Try Study Print →</span>
        </a>
      </div>
    </section>

    <section class="section-block container" id="cbse-explorer">
      <div class="section-header">
        <div>
          <h2>Explore CBSE Syllabus by Class</h2>
          <p>Switch between Class 6 to Class 10 to jump straight to any subject or chapter.</p>
        </div>
      </div>
      <div class="explorer-shell">
        <div class="explorer-tabs" role="tablist" aria-label="Select Class to Explore">
          ${CLASSES.map(
            (cls) => `
            <button type="button" class="explorer-tab ${cls.id === activeExplorerCls.id ? 'active' : ''}" data-explorer-class="${cls.id}" role="tab" aria-selected="${cls.id === activeExplorerCls.id}">
              ${escapeHtml(cls.name)}
            </button>
          `
          ).join('')}
        </div>
        <div id="explorerPanel">
          ${renderExplorerPanel(activeExplorerCls)}
        </div>
      </div>
    </section>

    <section class="section-block container" id="cbse-classes">
      <div class="section-header">
        <div>
          <h2>Choose Your CBSE Class</h2>
          <p>Dedicated NCERT modules for Maths, Science, Social Science, English, and Hindi.</p>
        </div>
      </div>
      <div class="classes-grid">
        ${CLASSES.map((cls) => {
          const chCount = cls.subjects.reduce((acc, s) => acc + s.chapters.length, 0);
          return `
            <a href="#class/${cls.id}" class="class-card" style="--card-accent: ${cls.accent}; --card-soft: ${cls.soft}">
              <span class="class-badge">${cls.id}th</span>
              <h3>${escapeHtml(cls.name)}</h3>
              <p>${escapeHtml(cls.tagline)}</p>
              <div class="class-meta">
                <span>${cls.subjects.length} Subjects • ${chCount} Chapters</span>
                <span>Open →</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>
    </section>

    <section class="section-block container">
      <div class="section-header">
        <div>
          <h2>Popular CBSE Chapters</h2>
          <p>High-weightage chapters students revise most before unit tests and board exams.</p>
        </div>
      </div>
      <div class="quick-chapters-grid">
        ${featured
          .map(({ cls, subj, ch }) => {
            const done = state.completedChapters.has(chapterKey(cls.id, subj.id, ch.id));
            return `
              <a href="#class/${cls.id}/${subj.id}/${ch.id}" class="chapter-preview-card">
                <div class="tag-row">
                  <span class="pill-tag primary">${escapeHtml(cls.name)}</span>
                  <span class="pill-tag">${escapeHtml(subj.name)}</span>
                  ${done ? '<span class="pill-tag success">✓ Completed</span>' : ''}
                </div>
                <h3>Ch ${ch.number}: ${escapeHtml(ch.title)}</h3>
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
          <h2>Why CBSE Students Prefer School Learner</h2>
          <p>Focused purely on CBSE Class 6–10 mastery — zero distractions, zero clutter.</p>
        </div>
      </div>
      <div class="benefits-grid">
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">✅</span>
          <h3>Latest NCERT Aligned</h3>
          <p>Every chapter follows the latest CBSE & NCERT textbook structure across all 5 core subjects.</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">💡</span>
          <h3>Step-by-Step Clarity</h3>
          <p>Solutions explain formulas, substitutions, and final answers just like full-marks board papers.</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">🌙</span>
          <h3>Night Study & Bookmarks</h3>
          <p>Save tough questions to My Study Corner, mark finished chapters, and study comfortably in Dark Mode.</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon" aria-hidden="true">⚡</span>
          <h3>Fast on Any Phone</h3>
          <p>Lightweight pages load instantly even on slow mobile networks with zero popups or sign-up walls.</p>
        </div>
      </div>
    </section>

    <section class="section-block container">
      <div class="section-header">
        <div>
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers for CBSE Class 6 to 10 students and parents.</p>
        </div>
      </div>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>Is School Learner completely free for CBSE Class 6 to 10?</summary>
          <div class="faq-answer">Yes! All NCERT solutions, chapter revision notes, formula sheets, and MCQ quizzes for Classes 6, 7, 8, 9, and 10 are 100% free with no login or subscription required.</div>
        </details>
        <details class="faq-item">
          <summary>Which subjects are covered under School Learner?</summary>
          <div class="faq-answer">Each class (6 to 10) covers Mathematics, Science, Social Science (History, Geography, Civics/Political Science), English, and Hindi based on NCERT textbooks.</div>
        </details>
        <details class="faq-item">
          <summary>How can I revise formulas and test myself before CBSE exams?</summary>
          <div class="faq-answer">Inside any chapter, switch between the <strong>NCERT Solutions</strong>, <strong>Notes & Formulas</strong>, and <strong>Practice Quiz</strong> tabs. You can also hide solutions first to solve questions yourself, then reveal step-by-step answers.</div>
        </details>
        <details class="faq-item">
          <summary>Can I save important questions or print chapter solutions as PDF?</summary>
          <div class="faq-answer">Yes! Click <strong>☆ Save</strong> on any question to add it to your Study Corner bookmarks, or click <strong>Print / PDF</strong> inside a chapter to save a clean study sheet.</div>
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
      const cls = getClassById(finderClassSelect.value);
      if (!cls) return;
      const prev = finderSubjectSelect.value;
      finderSubjectSelect.innerHTML = cls.subjects
        .map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`)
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
      window.location.hash = `#class/${classId}/${subjectId}`;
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
      const cls = getClassById(state.explorerClassId);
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
  const classes10To6 = [...CLASSES].reverse();

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#home">Home</a>
        <span>/</span>
        <span class="crumb-current">${escapeHtml(topic.title)}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">CBSE • Class 10 to Class 6</span>
          <h1>${topic.icon} ${escapeHtml(topic.title)}</h1>
          <p>${escapeHtml(topic.subtitle)}</p>
        </div>
        <a href="#home" class="btn">← Back to Home</a>
      </section>

      <div class="resource-topic-tabs" role="navigation" aria-label="Study Material Categories">
        ${Object.values(RESOURCE_TOPICS)
          .map(
            (t) => `
            <a href="#resource/${t.id}" class="explorer-tab ${t.id === topic.id ? 'active' : ''}">
              ${t.icon} ${escapeHtml(t.title)}
            </a>
          `
          )
          .join('')}
      </div>

      <div class="resource-classes-grid">
        ${classes10To6
          .map((cls) => {
            const chCount = cls.subjects.reduce((acc, s) => acc + s.chapters.length, 0);
            return `
              <section class="resource-class-card" style="--card-accent: ${cls.accent}; --card-soft: ${cls.soft}">
                <div class="resource-class-head">
                  <div class="resource-class-title-wrap">
                    <span class="class-badge">${cls.id}th</span>
                    <div>
                      <h2>${escapeHtml(cls.name)} ${escapeHtml(topic.title)}</h2>
                      <p>${escapeHtml(cls.tagline)}</p>
                    </div>
                  </div>
                  <span class="pill-tag">${cls.subjects.length} Subjects • ${chCount} Chapters</span>
                </div>

                <div class="resource-subject-buttons">
                  ${cls.subjects
                    .map(
                      (subj) => `
                      <a href="#class/${cls.id}/${subj.id}" class="subject-action-btn" data-set-tab="${topic.tab}">
                        <span class="subject-action-left">
                          <span aria-hidden="true">${subj.icon}</span>
                          <span>${escapeHtml(subj.name)} ${escapeHtml(topic.buttonSuffix)}</span>
                        </span>
                        <span class="subject-action-arrow" aria-hidden="true">→</span>
                      </a>
                    `
                    )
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

function renderClassView(cls) {
  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#home">Home</a>
        <span>/</span>
        <span class="crumb-current">${escapeHtml(cls.name)}</span>
      </nav>

      <section class="class-hero-banner" style="border-top: 4px solid ${cls.accent}">
        <div>
          <span class="pill-tag primary">${escapeHtml(cls.name)} NCERT Curriculum</span>
          <h1>${escapeHtml(cls.name)} NCERT Solutions</h1>
          <p>${escapeHtml(cls.tagline)}</p>
        </div>
        <a href="#home" class="btn">← All Classes</a>
      </section>

      <div class="subjects-grid">
        ${cls.subjects
          .map((subj) => {
            const doneCount = subj.chapters.filter((ch) =>
              state.completedChapters.has(chapterKey(cls.id, subj.id, ch.id))
            ).length;
            return `
              <a href="#class/${cls.id}/${subj.id}" class="subject-card">
                <div class="tag-row" style="justify-content: space-between; width: 100%;">
                  <span class="subject-icon" aria-hidden="true">${subj.icon}</span>
                  <span class="pill-tag">${subj.chapters.length} ${subj.chapters.length === 1 ? 'Chapter' : 'Chapters'}${doneCount ? ` • ${doneCount} Done` : ''}</span>
                </div>
                <h3>${escapeHtml(subj.name)}</h3>
                <div class="subject-book-name">${escapeHtml(subj.book)}</div>
                <p style="margin:0; font-size:0.86rem; color:var(--text-muted);">${escapeHtml(subj.description)}</p>
                <ul class="subject-chapters-preview">
                  ${subj.chapters
                    .slice(0, 3)
                    .map((ch) => `<li>• Ch ${ch.number}: ${escapeHtml(ch.title)}</li>`)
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
  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#home">Home</a>
        <span>/</span>
        <a href="#class/${cls.id}">${escapeHtml(cls.name)}</a>
        <span>/</span>
        <span class="crumb-current">${escapeHtml(subj.name)}</span>
      </nav>

      <section class="class-hero-banner">
        <div>
          <span class="pill-tag primary">${escapeHtml(cls.name)} • ${escapeHtml(subj.book)}</span>
          <h1>${subj.icon} ${escapeHtml(cls.name)} ${escapeHtml(subj.name)}</h1>
          <p>${escapeHtml(subj.description)}</p>
        </div>
        <a href="#class/${cls.id}" class="btn">← Back to ${escapeHtml(cls.name)}</a>
      </section>

      <div class="quick-chapters-grid">
        ${subj.chapters
          .map((ch) => {
            const done = state.completedChapters.has(chapterKey(cls.id, subj.id, ch.id));
            return `
              <a href="#class/${cls.id}/${subj.id}/${ch.id}" class="chapter-preview-card">
                <div class="tag-row">
                  <span class="pill-tag primary">Chapter ${ch.number}</span>
                  <span class="pill-tag">${ch.questions.length} Q&As</span>
                  ${done ? '<span class="pill-tag success">✓ Completed</span>' : ''}
                </div>
                <h3>${escapeHtml(ch.title)}</h3>
                <p>${escapeHtml(ch.summary)}</p>
              </a>
            `;
          })
          .join('')}
      </div>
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
  const prevCh = idx > 0 ? subj.chapters[idx - 1] : null;
  const nextCh = idx < subj.chapters.length - 1 ? subj.chapters[idx + 1] : null;
  const exerciseGroups = groupChapterQuestions(ch.questions || []);

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#home">Home</a>
        <span>/</span>
        <a href="#class/${cls.id}">${escapeHtml(cls.name)}</a>
        <span>/</span>
        <a href="#class/${cls.id}/${subj.id}">${escapeHtml(subj.name)}</a>
        <span>/</span>
        <span class="crumb-current">Chapter ${ch.number}: ${escapeHtml(ch.title)}</span>
      </nav>

      <div class="chapter-layout">
        <aside class="chapter-sidebar" aria-label="Exercises, Questions and Chapters">
          ${
            exerciseGroups.length
              ? `
            <div class="sidebar-exercises-wrap">
              <h2 class="sidebar-heading">Exercises &amp; Questions</h2>
              ${exerciseGroups
                .map(
                  (grp) => `
                  <div class="sidebar-ex-group">
                    <button type="button" class="sidebar-ex-link" data-jump-ex="${escapeHtml(grp.id)}">
                      <span>${escapeHtml(grp.title)}</span>
                      <span class="pill-tag">${grp.items.length} Q</span>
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
          <h2 class="sidebar-heading">${escapeHtml(cls.name)} • ${escapeHtml(subj.name)}</h2>
          <div class="sidebar-chapter-list">
            ${subj.chapters
              .map((item) => {
                const active = item.id === ch.id;
                const done = state.completedChapters.has(chapterKey(cls.id, subj.id, item.id));
                return `
                  <a href="#class/${cls.id}/${subj.id}/${item.id}" class="sidebar-chapter-link ${active ? 'active' : ''}">
                    <span>Ch ${item.number}: ${escapeHtml(item.title)}</span>
                    ${done ? '<span class="done-dot" title="Completed"></span>' : ''}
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
                <span class="pill-tag">Chapter ${ch.number}</span>
                ${isCompleted ? '<span class="pill-tag success">✓ Completed</span>' : ''}
              </div>
              <h1>${escapeHtml(ch.title)}</h1>
              <p class="chapter-subtitle">${escapeHtml(ch.summary)}</p>
            </div>

            <div class="chapter-actions">
              <button type="button" class="btn ${isCompleted ? 'btn-success' : ''}" id="toggleCompleteBtn">
                ${isCompleted ? '✓ Completed' : 'Mark Complete'}
              </button>
              <button type="button" class="btn" id="printChapterBtn" title="Print or Save as PDF">
                🖨️ Print / PDF
              </button>
            </div>
          </div>

          <div class="tabs-bar">
            <div class="tab-group" role="tablist">
              <button type="button" class="tab-btn ${state.activeTab === 'solutions' ? 'active' : ''}" data-tab="solutions" role="tab">
                NCERT Solutions (${ch.questions.length})
              </button>
              <button type="button" class="tab-btn ${state.activeTab === 'notes' ? 'active' : ''}" data-tab="notes" role="tab">
                Notes & Formulas
              </button>
              <button type="button" class="tab-btn ${state.activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz" role="tab">
                Practice Quiz (${(ch.quiz || []).length})
              </button>
            </div>

            ${
              state.activeTab === 'solutions'
                ? `<button type="button" class="btn" id="expandAllBtn">Expand / Collapse All</button>`
                : ''
            }
          </div>

          <div id="chapterTabPanel">
            ${
              state.activeTab === 'solutions'
                ? renderSolutionsTab(cls, subj, ch)
                : state.activeTab === 'notes'
                ? renderNotesTab(ch)
                : renderQuizTab(cls, subj, ch)
            }
          </div>

          <div class="chapter-pager">
            ${
              prevCh
                ? `<a href="#class/${cls.id}/${subj.id}/${prevCh.id}" class="btn">← Ch ${prevCh.number}: ${escapeHtml(prevCh.title)}</a>`
                : `<span></span>`
            }
            ${
              nextCh
                ? `<a href="#class/${cls.id}/${subj.id}/${nextCh.id}" class="btn btn-primary">Ch ${nextCh.number}: ${escapeHtml(nextCh.title)} →</a>`
                : `<a href="#class/${cls.id}/${subj.id}" class="btn">All ${escapeHtml(subj.name)} Chapters</a>`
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
                <div class="rich-step-body"><span>${escapeHtml(step)}</span></div>
              </div>
            `;
          }
          const mathLines = Array.isArray(step.math) ? step.math : step.math ? [step.math] : [];
          return `
            <div class="rich-step">
              <span class="step-num-pill">${i + 1}</span>
              <div class="rich-step-body">
                ${step.title ? `<div class="rich-step-title">${escapeHtml(step.title)}</div>` : ''}
                ${step.text ? `<div>${escapeHtml(step.text)}</div>` : ''}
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

function renderSolutionBody(q) {
  const conceptHtml = q.concept
    ? `<div class="solution-concept-box"><strong>💡 Concept / Approach:</strong> ${escapeHtml(q.concept)}</div>`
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
                <span>${escapeHtml(part.title)}</span>
              </div>
              ${renderSolutionSteps(part.steps || [])}
              ${part.result ? `<div class="part-result"><strong>Result:</strong> ${escapeHtml(part.result)}</div>` : ''}
            </div>
          `
          )
          .join('')}
      </div>
    `
      : '';

  const stepsHtml = renderSolutionSteps(q.steps || []);
  const answerLabel = q.conclusionLabel || 'Answer';

  return `
    ${conceptHtml}
    ${stepsHtml}
    ${partsHtml}
    <div class="final-answer-box">
      <strong>✓ ${escapeHtml(answerLabel)}:</strong> ${escapeHtml(q.answer)}
    </div>
  `;
}

function renderSolutionsTab(cls, subj, ch) {
  const exerciseGroups = groupChapterQuestions(ch.questions || []);

  return `
    <div class="questions-list">
      ${exerciseGroups
        .map(
          (grp) => `
          <div class="exercise-group-heading" id="${escapeHtml(grp.id)}">
            <span>${escapeHtml(grp.title)}</span>
            <span class="pill-tag primary">${grp.items.length} ${grp.items.length === 1 ? 'Question' : 'Questions'}</span>
          </div>
          ${grp.items
            .map(({ q, label, globalIndex }) => {
              const isOpen = state.openSolutions.has(q.id) || globalIndex === 0;
              const isSaved = state.bookmarkedQuestions.some((b) => b.id === q.id);
              const isTargeted = state.activeQuestionId === q.id;
              return `
                <section class="qa-card ${isOpen ? 'open' : ''} ${isTargeted ? 'active-target' : ''}" data-qid="${escapeHtml(q.id)}">
                  <div class="qa-question-head">
                    <div class="qa-top-row">
                      <span class="qa-exercise-badge">${escapeHtml(q.exercise)}</span>
                      <button type="button" class="bookmark-q-btn ${isSaved ? 'saved' : ''}" data-bookmark-qid="${escapeHtml(q.id)}">
                        ${isSaved ? '★ Saved' : '☆ Save'}
                      </button>
                    </div>
                    <h3 class="qa-question-text">${escapeHtml(label)}. ${escapeHtml(q.question)}</h3>
                    <div class="qa-toggle-row">
                      <button type="button" class="toggle-solution-btn" data-toggle-qid="${escapeHtml(q.id)}" aria-expanded="${isOpen}">
                        ${isOpen ? 'Hide Step-by-Step Solution ▲' : 'View Step-by-Step Solution ▼'}
                      </button>
                    </div>
                  </div>
                  <div class="qa-solution-body" ${isOpen ? '' : 'hidden'}>
                    ${renderSolutionBody(q)}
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

function renderNotesTab(ch) {
  return `
    <div class="notes-grid">
      <div class="note-box">
        <h3>Chapter Overview</h3>
        <p style="margin:0;">${escapeHtml(ch.summary)}</p>
      </div>
      <div class="note-box">
        <h3>Key Formulas, Concepts & Facts</h3>
        <ul class="formula-list">
          ${(ch.formulas || [])
            .map((f) => `<li class="formula-item"><span class="formula-code">${escapeHtml(f)}</span></li>`)
            .join('')}
        </ul>
      </div>
    </div>
  `;
}

function renderQuizTab(cls, subj, ch) {
  const quiz = ch.quiz || [];
  if (!quiz.length) {
    return `<div class="empty-state">Practice quiz questions for this chapter are coming soon.</div>`;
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
                      <strong>${chosen === item.correct ? '✓ Correct!' : '✗ Not quite.'}</strong>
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
  // Default open the first question so users immediately see an example solution
  if (ch.questions.length > 0 && !state.openSolutions.has(ch.questions[0].id)) {
    state.openSolutions.add(ch.questions[0].id);
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      render();
    });
  });

  document.querySelectorAll('[data-jump-ex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const exId = btn.dataset.jumpEx;
      state.activeTab = 'solutions';
      state.activeQuestionId = null;
      render();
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
      render();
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
      ch.questions.forEach((q) => state.openSolutions.add(q.id));
      state.activeTab = 'solutions';
      render();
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
      const card = btn.closest('.qa-card');
      const body = card?.querySelector('.qa-solution-body');
      if (!card || !body) return;
      const nowOpen = body.hasAttribute('hidden');
      if (nowOpen) {
        state.openSolutions.add(qid);
        body.removeAttribute('hidden');
        card.classList.add('open');
        btn.textContent = 'Hide Step-by-Step Solution ▲';
        btn.setAttribute('aria-expanded', 'true');
      } else {
        state.openSolutions.delete(qid);
        body.setAttribute('hidden', '');
        card.classList.remove('open');
        btn.textContent = 'View Step-by-Step Solution ▼';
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
          route: `#class/${cls.id}/${subj.id}/${ch.id}`,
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
}

/* Search Modal Logic */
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

  const q = query.trim().toLowerCase();
  const matches = searchIndex
    .filter((entry) => {
      if (state.searchFilterClass !== 'all' && entry.classId !== state.searchFilterClass) {
        return false;
      }
      if (!q) return entry.type === 'chapter';
      return entry.searchText.includes(q);
    })
    .slice(0, 20);

  if (!matches.length) {
    container.innerHTML = `<div class="empty-state">No NCERT chapters or solutions matched "<strong>${escapeHtml(query)}</strong>". Try searching "Triangles", "Electricity", "Fractions", or "Mazzini".</div>`;
    return;
  }

  container.innerHTML = matches
    .map(
      (item) => `
      <a href="${item.route}" class="search-result-item" data-search-link>
        <div class="tag-row">
          <span class="pill-tag primary">${escapeHtml(item.className)}</span>
          <span class="pill-tag">${escapeHtml(item.subjectName)}</span>
          <span class="pill-tag">${item.type === 'chapter' ? 'Chapter' : 'Question'}</span>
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
      <h3>Study Progress</h3>
      <p style="margin:0; font-size:0.9rem;">You have completed <strong>${completedCount}</strong> out of <strong>${stats.chaptersCount}</strong> chapters across Classes 6–10.</p>
    </div>
    <h3 style="margin: 8px 0 4px; font-size: 0.95rem;">Saved Questions (${state.bookmarkedQuestions.length})</h3>
    ${
      state.bookmarkedQuestions.length
        ? state.bookmarkedQuestions
            .map(
              (b) => `
            <div class="search-result-item">
              <div class="tag-row" style="justify-content:space-between;">
                <span class="pill-tag primary">${escapeHtml(b.meta)}</span>
                <button type="button" class="close-modal-btn" data-remove-bookmark="${escapeHtml(b.id)}">Remove</button>
              </div>
              <a href="${b.route}" data-bookmark-nav style="font-weight:600; font-size:0.93rem;">${escapeHtml(b.question)}</a>
            </div>
          `
            )
            .join('')
        : `<div class="empty-state">No saved questions yet. Click "☆ Save" on any NCERT solution to revise it here later!</div>`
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
  updateBookmarkBadge();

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

  window.addEventListener('hashchange', () => {
    state.activeQuestionId = null;
    window.scrollTo(0, 0);
    render();
  });

  render();
}

init();
