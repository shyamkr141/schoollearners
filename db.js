const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const mysql = require('mysql2/promise');

const ROOT = __dirname;

// Load local .env if present (without overriding existing Hostinger env vars)
function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadDotEnv();

let pool = null;
let dbState = {
  configured: false,
  connected: false,
  error: null
};

const store = {
  classes: [],
  stats: { classesCount: 0, subjectsCount: 0, chaptersCount: 0, questionsCount: 0 },
  featuredPicks: [],
  hiClassMeta: {},
  hiSubjectMeta: {},
  hiSubjectOverrides: {},
  searchEntries: { en: [], hi: [] }
};

let initPromise = null;

function getDbConfig() {
  const url = process.env.DATABASE_URL || process.env.MYSQL_URL;
  if (url) return { uri: url };

  const host = process.env.DB_HOST || process.env.MYSQL_HOST;
  const user = process.env.DB_USER || process.env.MYSQL_USER;
  const password = process.env.DB_PASSWORD || process.env.MYSQL_PASSWORD || process.env.MYSQL_ROOT_PASSWORD;
  const database = process.env.DB_NAME || process.env.MYSQL_DATABASE || process.env.MYSQL_DB;
  const port = Number(process.env.DB_PORT || process.env.MYSQL_PORT || 3306);

  if (host && user && database) {
    return {
      host,
      port,
      user,
      password: password || '',
      database,
      charset: 'utf8mb4',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    };
  }
  return null;
}

function extractStepsText(steps = []) {
  return steps
    .map((s) => (typeof s === 'string' ? s : [s.title, s.text, ...(s.math || [])].filter(Boolean).join(' ')))
    .join(' ');
}

function extractNotesText(notes) {
  if (!notes) return '';
  const parts = [notes.openingQuote?.text, ...(notes.timeline || []), ...(notes.takeaways || [])];
  for (const h of notes.heroGallery || []) parts.push(h.caption);
  for (const v of notes.visualTimeline || []) parts.push(v.era, v.event);
  for (const s of notes.sections || []) {
    parts.push(s.title, s.intro, s.definition?.term, s.definition?.text, s.dontMiss?.text, ...(s.points || []));
    for (const m of s.marginTerms || []) parts.push(m.term, m.meaning);
    for (const g of s.gallery || []) parts.push(g.caption);
    if (s.reviseBox) parts.push(s.reviseBox.question, s.reviseBox.answer);
    for (const sub of s.subsections || []) {
      parts.push(sub.heading, ...(sub.points || []), sub.quote?.text);
      for (const g of sub.gallery || []) parts.push(g.caption);
      if (sub.table) {
        parts.push(...(sub.table.headers || []));
        for (const r of sub.table.rows || []) parts.push(...r);
      }
      for (const st of sub.miniStories || []) parts.push(st.title, st.text);
    }
  }
  if (notes.comparisonTable) {
    parts.push(notes.comparisonTable.title, ...(notes.comparisonTable.headers || []));
    for (const r of notes.comparisonTable.rows || []) parts.push(...r);
  }
  for (const g of notes.glossary || []) {
    parts.push(g.term, g.meaning);
  }
  return parts.filter(Boolean).join(' ');
}

function extractQuestionSearchText(q) {
  const partsText = (q.parts || [])
    .map((p) => `${p.label || ''} ${p.title || ''} ${extractStepsText(p.steps)} ${p.result || ''}`)
    .join(' ');
  const tfText = (q.trueFalse || []).map((t) => `${t.statement || ''} ${t.isTrue ? 'true' : 'false'}`).join(' ');
  return `${q.concept || ''} ${extractStepsText(q.steps)} ${partsText} ${tfText}`;
}

function rebuildDerivedCache() {
  let subjectsCount = 0;
  let chaptersCount = 0;
  let questionsCount = 0;

  for (const cls of store.classes) {
    subjectsCount += cls.subjects.length;
    for (const subj of cls.subjects) {
      chaptersCount += subj.chapters.length;
      for (const ch of subj.chapters) {
        questionsCount += (ch.questions || []).length;
      }
    }
  }

  store.stats = {
    classesCount: store.classes.length,
    subjectsCount,
    chaptersCount,
    questionsCount
  };

  store.searchEntries.en = buildIndexForMedium('en');
  store.searchEntries.hi = buildIndexForMedium('hi');
}

function localizeClassObj(cls, medium = 'en') {
  if (!cls || medium !== 'hi') return cls;
  const hi = store.hiClassMeta[cls.id];
  if (!hi) return cls;
  return { ...cls, name: hi.name, shortLabel: hi.shortLabel, tagline: hi.tagline };
}

function localizeSubjectObj(classId, subj, medium = 'en') {
  if (!subj || medium !== 'hi') return subj;
  const ov = store.hiSubjectOverrides[`${classId}/${subj.id}`];
  const gen = store.hiSubjectMeta[subj.id];
  return {
    ...subj,
    name: ov?.name || gen?.name || subj.name,
    book: ov?.book || subj.book,
    description: ov?.description || gen?.description || subj.description
  };
}

function localizeChapterObj(ch, medium = 'en') {
  if (!ch || medium !== 'hi') {
    const { hiData, ...rest } = ch;
    return { ...rest, isTranslated: true };
  }
  const chHi = ch.hiData;
  if (!chHi) {
    const { hiData, ...rest } = ch;
    return { ...rest, isTranslated: false };
  }
  const hiQMap = new Map((chHi.questions || []).map((q) => [q.id, q]));
  const questions = (ch.questions || []).map((q) => {
    const qHi = hiQMap.get(q.id);
    return qHi
      ? {
          ...q,
          exercise: qHi.exercise || q.exercise,
          question: qHi.question || q.question,
          concept: qHi.concept ?? q.concept,
          steps: qHi.steps || q.steps,
          parts: qHi.parts || q.parts,
          trueFalse: qHi.trueFalse || q.trueFalse,
          conclusionLabel: qHi.conclusionLabel || q.conclusionLabel,
          answer: qHi.answer || q.answer
        }
      : q;
  });

  const { hiData, ...rest } = ch;
  return {
    ...rest,
    title: chHi.title || ch.title,
    summary: chHi.summary || ch.summary,
    formulas: chHi.formulas || ch.formulas,
    notes: chHi.notes || ch.notes || null,
    questions,
    quiz: Array.isArray(chHi.quiz) && chHi.quiz.length ? chHi.quiz : ch.quiz,
    isTranslated: true
  };
}

function buildIndexForMedium(medium) {
  const entries = [];
  const chPrefix = medium === 'hi' ? 'अध्याय' : 'Ch';

  for (const rawCls of store.classes) {
    const cls = localizeClassObj(rawCls, medium);
    const clsHi = localizeClassObj(rawCls, 'hi');
    for (const rawSubj of rawCls.subjects) {
      const subj = localizeSubjectObj(rawCls.id, rawSubj, medium);
      const subjHi = localizeSubjectObj(rawCls.id, rawSubj, 'hi');
      for (const rawCh of rawSubj.chapters) {
        const ch = localizeChapterObj(rawCh, medium);
        const chHi = localizeChapterObj(rawCh, 'hi');
        const route = `/class/${rawCls.id}/${rawSubj.id}/${rawCh.id}`;
        entries.push({
          type: 'chapter',
          classId: rawCls.id,
          className: cls.name,
          subjectId: rawSubj.id,
          subjectName: subj.name,
          chapterId: rawCh.id,
          title: `${chPrefix} ${ch.number}: ${ch.title}`,
          subtitle: `${cls.name} • ${subj.name} — ${ch.summary}`,
          route,
          searchText: `${rawCls.name} ${clsHi.name} ${rawSubj.name} ${subjHi.name} ${rawCh.title} ${chHi.title} ${rawCh.summary} ${chHi.summary} ${(rawCh.formulas || []).join(' ')} ${(chHi.formulas || []).join(' ')} ${extractNotesText(rawCh.notes)} ${extractNotesText(chHi.notes)}`.toLowerCase()
        });

        const hiQMap = new Map((chHi.questions || []).map((qh) => [qh.id, qh]));
        for (let i = 0; i < (rawCh.questions || []).length; i++) {
          const rawQ = rawCh.questions[i];
          const q = (ch.questions || [])[i] || rawQ;
          const qHi = hiQMap.get(rawQ.id) || rawQ;
          entries.push({
            type: 'question',
            classId: rawCls.id,
            className: cls.name,
            subjectId: rawSubj.id,
            subjectName: subj.name,
            chapterId: rawCh.id,
            questionId: rawQ.id,
            title: q.question,
            subtitle: `${cls.name} • ${subj.name} • ${chPrefix} ${ch.number}: ${ch.title} (${q.exercise})`,
            route,
            searchText: `${rawCls.name} ${clsHi.name} ${rawSubj.name} ${subjHi.name} ${rawCh.title} ${chHi.title} ${rawQ.exercise} ${rawQ.question} ${qHi.question} ${rawQ.answer} ${qHi.answer} ${extractQuestionSearchText(rawQ)} ${extractQuestionSearchText(qHi)}`.toLowerCase()
          });
        }
      }
    }
  }
  return entries;
}

async function seedMySqlSchemaAndData(connPool) {
  await connPool.query(`
    CREATE TABLE IF NOT EXISTS classes (
      id VARCHAR(16) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      short_label VARCHAR(32) NOT NULL,
      tagline TEXT NOT NULL,
      accent VARCHAR(32) NOT NULL,
      soft VARCHAR(32) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await connPool.query(`
    CREATE TABLE IF NOT EXISTS subjects (
      class_id VARCHAR(16) NOT NULL,
      id VARCHAR(32) NOT NULL,
      name VARCHAR(120) NOT NULL,
      book VARCHAR(255) NOT NULL,
      icon VARCHAR(32) NOT NULL,
      description TEXT NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      PRIMARY KEY (class_id, id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await connPool.query(`
    CREATE TABLE IF NOT EXISTS chapters (
      class_id VARCHAR(16) NOT NULL,
      subject_id VARCHAR(32) NOT NULL,
      id VARCHAR(32) NOT NULL,
      number INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      summary TEXT NOT NULL,
      formulas_json LONGTEXT NOT NULL,
      notes_json LONGTEXT NULL,
      questions_json LONGTEXT NOT NULL,
      quiz_json LONGTEXT NOT NULL,
      hi_json LONGTEXT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (class_id, subject_id, id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await connPool.query(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      subject VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const [notesCols] = await connPool.query("SHOW COLUMNS FROM chapters LIKE 'notes_json'");
  if (!notesCols.length) {
    await connPool.query('ALTER TABLE chapters ADD COLUMN notes_json LONGTEXT NULL AFTER formulas_json');
  }

  const [countRows] = await connPool.query('SELECT COUNT(*) AS cnt FROM chapters');
  const existingCount = Number(countRows[0]?.cnt || 0);

  if (existingCount === 0) {
    console.log('Seeding Hostinger MySQL database with School Learners NCERT curriculum...');
    for (let cIdx = 0; cIdx < store.classes.length; cIdx++) {
      const cls = store.classes[cIdx];
      await connPool.query(
        `INSERT INTO classes (id, name, short_label, tagline, accent, soft, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE name=VALUES(name), short_label=VALUES(short_label), tagline=VALUES(tagline), accent=VALUES(accent), soft=VALUES(soft), sort_order=VALUES(sort_order)`,
        [cls.id, cls.name, cls.shortLabel || `${cls.id}th`, cls.tagline, cls.accent, cls.soft, cIdx]
      );

      for (let sIdx = 0; sIdx < cls.subjects.length; sIdx++) {
        const subj = cls.subjects[sIdx];
        await connPool.query(
          `INSERT INTO subjects (class_id, id, name, book, icon, description, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE name=VALUES(name), book=VALUES(book), icon=VALUES(icon), description=VALUES(description), sort_order=VALUES(sort_order)`,
          [cls.id, subj.id, subj.name, subj.book, subj.icon, subj.description, sIdx]
        );

        for (const ch of subj.chapters) {
          await connPool.query(
            `INSERT INTO chapters (class_id, subject_id, id, number, title, summary, formulas_json, notes_json, questions_json, quiz_json, hi_json)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE number=VALUES(number), title=VALUES(title), summary=VALUES(summary), formulas_json=VALUES(formulas_json), notes_json=VALUES(notes_json), questions_json=VALUES(questions_json), quiz_json=VALUES(quiz_json), hi_json=VALUES(hi_json)`,
            [
              cls.id,
              subj.id,
              ch.id,
              ch.number,
              ch.title,
              ch.summary,
              JSON.stringify(ch.formulas || []),
              ch.notes ? JSON.stringify(ch.notes) : null,
              JSON.stringify(ch.questions || []),
              JSON.stringify(ch.quiz || []),
              ch.hiData ? JSON.stringify(ch.hiData) : null
            ]
          );
        }
      }
    }
    console.log('MySQL seed complete!');
  } else {
    // Sync title, summary, questions, structured notes, quiz, and Hindi translations from JS modules into existing DB rows
    for (const cls of store.classes) {
      for (const subj of cls.subjects) {
        for (const ch of subj.chapters) {
          if (ch.notes) {
            const notesJson = JSON.stringify(ch.notes);
            const formulasJson = JSON.stringify(ch.formulas || []);
            const questionsJson = JSON.stringify(ch.questions || []);
            const quizJson = JSON.stringify(ch.quiz || []);
            await connPool.query(
              'UPDATE chapters SET title = ?, summary = ?, formulas_json = ?, notes_json = ?, questions_json = ?, quiz_json = ? WHERE class_id = ? AND subject_id = ? AND id = ? AND (notes_json IS NULL OR notes_json != ? OR questions_json != ? OR quiz_json != ? OR summary != ?)',
              [ch.title, ch.summary, formulasJson, notesJson, questionsJson, quizJson, cls.id, subj.id, ch.id, notesJson, questionsJson, quizJson, ch.summary]
            );
          }
          if (ch.hiData) {
            const hiJson = JSON.stringify(ch.hiData);
            await connPool.query(
              'UPDATE chapters SET hi_json = ? WHERE class_id = ? AND subject_id = ? AND id = ? AND (hi_json IS NULL OR hi_json != ?)',
              [hiJson, cls.id, subj.id, ch.id, hiJson]
            );
          }
        }
      }
    }

    // Load classes, subjects, chapters directly from MySQL into RAM cache
    const [clsRows] = await connPool.query('SELECT * FROM classes ORDER BY sort_order ASC, CAST(id AS UNSIGNED) ASC');
    const [subjRows] = await connPool.query('SELECT * FROM subjects ORDER BY sort_order ASC');
    const [chRows] = await connPool.query('SELECT * FROM chapters ORDER BY number ASC');

    if (clsRows.length && chRows.length) {
      const clsMap = new Map();
      const loadedClasses = clsRows.map((r) => {
        const obj = {
          id: r.id,
          name: r.name,
          shortLabel: r.short_label,
          tagline: r.tagline,
          accent: r.accent,
          soft: r.soft,
          subjects: []
        };
        clsMap.set(r.id, obj);
        return obj;
      });

      const subjMap = new Map();
      for (const s of subjRows) {
        const parent = clsMap.get(s.class_id);
        if (!parent) continue;
        const sObj = {
          id: s.id,
          name: s.name,
          book: s.book,
          icon: s.icon,
          description: s.description,
          chapters: []
        };
        parent.subjects.push(sObj);
        subjMap.set(`${s.class_id}/${s.id}`, sObj);
      }

      for (const ch of chRows) {
        const parentSubj = subjMap.get(`${ch.class_id}/${ch.subject_id}`);
        if (!parentSubj) continue;
        parentSubj.chapters.push({
          id: ch.id,
          number: ch.number,
          title: ch.title,
          summary: ch.summary,
          formulas: JSON.parse(ch.formulas_json || '[]'),
          notes: ch.notes_json ? JSON.parse(ch.notes_json) : null,
          questions: JSON.parse(ch.questions_json || '[]'),
          quiz: JSON.parse(ch.quiz_json || '[]'),
          hiData: ch.hi_json ? JSON.parse(ch.hi_json) : null
        });
      }

      store.classes = loadedClasses;
    }
  }
}

async function initDataStore() {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const dataMod = await import(pathToFileURL(path.join(ROOT, 'js/data/index.js')).href);
    const hiMod = await import(pathToFileURL(path.join(ROOT, 'js/data/hi/index.js')).href);

    store.hiClassMeta = hiMod.CLASS_META_HI || {};
    store.hiSubjectMeta = hiMod.SUBJECT_META_HI || {};
    store.hiSubjectOverrides = hiMod.SUBJECT_OVERRIDES_HI || {};
    store.featuredPicks = dataMod.getFeaturedChapters().map(({ cls, subj, ch }) => ({
      classId: cls.id,
      subjectId: subj.id,
      chapterId: ch.id
    }));

    store.classes = dataMod.CLASSES.map((cls) => ({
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
          ...ch,
          hiData: hiMod.HI_SUBJECT_MODULES?.[`${cls.id}/${subj.id}`]?.chapters?.[ch.id] || null
        }))
      }))
    }));

    const cfg = getDbConfig();
    if (cfg) {
      dbState.configured = true;
      try {
        pool = cfg.uri ? mysql.createPool(cfg.uri) : mysql.createPool(cfg);
        await seedMySqlSchemaAndData(pool);
        dbState.connected = true;
        dbState.error = null;
        console.log('Connected to Hostinger MySQL database.');
      } catch (err) {
        dbState.connected = false;
        dbState.error = err.message;
        console.warn('MySQL unavailable, running from in-memory fallback:', err.message);
      }
    }

    rebuildDerivedCache();
  })();

  return initPromise;
}

function getCatalogPayload(medium = 'en') {
  const classes = store.classes.map((rawCls) => {
    const cls = localizeClassObj(rawCls, medium);
    return {
      id: cls.id,
      name: cls.name,
      shortLabel: cls.shortLabel,
      tagline: cls.tagline,
      accent: cls.accent,
      soft: cls.soft,
      subjects: rawCls.subjects.map((rawSubj) => {
        const subj = localizeSubjectObj(rawCls.id, rawSubj, medium);
        return {
          id: subj.id,
          name: subj.name,
          book: subj.book,
          icon: subj.icon,
          description: subj.description,
          chapters: rawSubj.chapters.map((rawCh) => {
            const ch = localizeChapterObj(rawCh, medium);
            return {
              id: ch.id,
              number: ch.number,
              title: ch.title,
              summary: ch.summary,
              questionsCount: (rawCh.questions || []).length,
              quizCount: (rawCh.quiz || []).length,
              isTranslated: ch.isTranslated
            };
          })
        };
      })
    };
  });

  const featured = store.featuredPicks
    .map(({ classId, subjectId, chapterId }) => {
      const cls = classes.find((c) => c.id === classId);
      const subj = cls?.subjects.find((s) => s.id === subjectId);
      const ch = subj?.chapters.find((c) => c.id === chapterId);
      return cls && subj && ch
        ? {
            cls: { id: cls.id, name: cls.name },
            subj: { id: subj.id, name: subj.name },
            ch
          }
        : null;
    })
    .filter(Boolean);

  return {
    stats: store.stats,
    featured,
    classes
  };
}

function getChapterPayload(classId, subjectId, chapterId, medium = 'en') {
  const rawCls = store.classes.find((c) => c.id === String(classId));
  const rawSubj = rawCls?.subjects.find((s) => s.id === subjectId);
  const rawCh = rawSubj?.chapters.find((ch) => ch.id === chapterId);
  if (!rawCls || !rawSubj || !rawCh) return null;

  const cls = localizeClassObj(rawCls, medium);
  const subj = localizeSubjectObj(rawCls.id, rawSubj, medium);
  const chapter = localizeChapterObj(rawCh, medium);
  const chaptersNav = rawSubj.chapters.map((item) => {
    const loc = localizeChapterObj(item, medium);
    return {
      id: loc.id,
      number: loc.number,
      title: loc.title
    };
  });

  return {
    cls: { id: cls.id, name: cls.name, shortLabel: cls.shortLabel, tagline: cls.tagline, accent: cls.accent, soft: cls.soft },
    subj: { id: subj.id, name: subj.name, book: subj.book, icon: subj.icon, description: subj.description, chapters: chaptersNav },
    chapter
  };
}

function searchContent(query = '', classIdFilter = 'all', medium = 'en') {
  const q = String(query || '').trim().toLowerCase();
  const list = store.searchEntries[medium === 'hi' ? 'hi' : 'en'] || [];
  return list
    .filter((entry) => {
      if (classIdFilter && classIdFilter !== 'all' && entry.classId !== String(classIdFilter)) {
        return false;
      }
      if (!q) return entry.type === 'chapter';
      return entry.searchText.includes(q);
    })
    .slice(0, 20)
    .map(({ searchText, ...pub }) => pub);
}

async function saveContactMessage({ name, subject, message }) {
  if (!pool || !dbState.connected) {
    return { ok: true, savedToDb: false };
  }
  await pool.query(
    'INSERT INTO contact_messages (name, subject, message) VALUES (?, ?, ?)',
    [String(name).slice(0, 120), String(subject).slice(0, 255), String(message).slice(0, 5000)]
  );
  return { ok: true, savedToDb: true };
}

function getStatus() {
  return {
    ok: true,
    dbConfigured: dbState.configured,
    dbConnected: dbState.connected,
    dbError: dbState.error,
    ...store.stats
  };
}

module.exports = {
  initDataStore,
  getCatalogPayload,
  getChapterPayload,
  searchContent,
  saveContactMessage,
  getStatus
};
