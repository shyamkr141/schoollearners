import { CATALOG_CLASSES, DATASET_STATS, FEATURED_PICKS, HI_CHAPTER_META } from './catalog.js';
import { localizeClass, localizeSubject, applyChapterTranslation } from './hi/meta.js';

export { localizeClass, localizeSubject };

const classCache = new Map();
const classPromises = new Map();
const hiModuleCache = new Map();
const hiModulePromises = new Map();

const CLASS_LOADERS = {
  '6': () => import('./class6.js').then((m) => m.class6Data),
  '7': () => import('./class7.js').then((m) => m.class7Data),
  '8': () => import('./class8.js').then((m) => m.class8Data),
  '9': () => import('./class9.js').then((m) => m.class9Data),
  '10': () => import('./class10.js').then((m) => m.class10Data)
};

const HI_MODULE_LOADERS = {
  '6/social': () => import('./hi/class6-social.js').then((m) => m.class6SocialHi)
};

export function getCatalogClasses() {
  return CATALOG_CLASSES;
}

export function getCatalogClassById(classId) {
  return CATALOG_CLASSES.find((c) => c.id === String(classId)) || null;
}

export function getCatalogSubjectById(classId, subjectId) {
  const cls = getCatalogClassById(classId);
  if (!cls) return null;
  return cls.subjects.find((s) => s.id === subjectId) || null;
}

export function getDatasetStats() {
  return DATASET_STATS;
}

export function getFeaturedChapters() {
  return FEATURED_PICKS.map(({ classId, subjectId, chapterId }) => {
    const cls = getCatalogClassById(classId);
    const subj = cls?.subjects.find((s) => s.id === subjectId);
    const ch = subj?.chapters.find((c) => c.id === chapterId);
    return cls && subj && ch ? { cls, subj, ch } : null;
  }).filter(Boolean);
}

export async function ensureClassLoaded(classId) {
  const id = String(classId);
  if (classCache.has(id)) return classCache.get(id);
  const loader = CLASS_LOADERS[id];
  if (!loader) return null;

  if (!classPromises.has(id)) {
    classPromises.set(
      id,
      loader().then((data) => {
        classCache.set(id, data);
        return data;
      }).catch((err) => {
        classPromises.delete(id);
        throw err;
      })
    );
  }
  return classPromises.get(id);
}

export async function ensureHindiModuleLoaded(classId, subjectId) {
  const key = `${classId}/${subjectId}`;
  if (hiModuleCache.has(key)) return hiModuleCache.get(key);
  const loader = HI_MODULE_LOADERS[key];
  if (!loader) return null;

  if (!hiModulePromises.has(key)) {
    hiModulePromises.set(
      key,
      loader().then((mod) => {
        hiModuleCache.set(key, mod);
        return mod;
      }).catch((err) => {
        hiModulePromises.delete(key);
        throw err;
      })
    );
  }
  return hiModulePromises.get(key);
}

export function getLoadedClassById(classId) {
  return classCache.get(String(classId)) || null;
}

export function getLoadedChapter(classId, subjectId, chapterId) {
  const cls = getLoadedClassById(classId);
  const subj = cls?.subjects.find((s) => s.id === subjectId);
  return subj?.chapters.find((ch) => ch.id === chapterId) || null;
}

export function localizeCatalogChapter(classId, subjectId, ch, medium = 'en') {
  if (!ch || medium !== 'hi') return { ...ch, isTranslated: true };
  const hiMeta = HI_CHAPTER_META[`${classId}/${subjectId}/${ch.id}`];
  if (!hiMeta) return { ...ch, isTranslated: false };
  return { ...ch, title: hiMeta.title || ch.title, summary: hiMeta.summary || ch.summary, isTranslated: true };
}

export function localizeLoadedChapter(classId, subjectId, ch, medium = 'en') {
  if (!ch || medium !== 'hi') return { ...ch, isTranslated: true };
  const hiMod = hiModuleCache.get(`${classId}/${subjectId}`);
  const chHi = hiMod?.chapters?.[ch.id];
  return applyChapterTranslation(ch, chHi, medium);
}

function extractStepsText(steps = []) {
  return steps
    .map((s) => (typeof s === 'string' ? s : [s.title, s.text, ...(s.math || [])].filter(Boolean).join(' ')))
    .join(' ');
}

function extractQuestionSearchText(q) {
  const partsText = (q.parts || [])
    .map((p) => `${p.label || ''} ${p.title || ''} ${extractStepsText(p.steps)} ${p.result || ''}`)
    .join(' ');
  const tfText = (q.trueFalse || []).map((t) => `${t.statement || ''} ${t.isTrue ? 'true' : 'false'}`).join(' ');
  return `${q.concept || ''} ${extractStepsText(q.steps)} ${partsText} ${tfText}`;
}

export function buildSearchIndex(medium = 'en') {
  const entries = [];
  const chPrefix = medium === 'hi' ? 'अध्याय' : 'Ch';

  for (const rawCls of CATALOG_CLASSES) {
    const cls = localizeClass(rawCls, medium);
    const clsHi = localizeClass(rawCls, 'hi');
    const loadedCls = getLoadedClassById(rawCls.id);

    for (const rawSubj of rawCls.subjects) {
      const subj = localizeSubject(rawCls.id, rawSubj, medium);
      const subjHi = localizeSubject(rawCls.id, rawSubj, 'hi');
      const loadedSubj = loadedCls?.subjects.find((s) => s.id === rawSubj.id);
      const hiMod = hiModuleCache.get(`${rawCls.id}/${rawSubj.id}`);

      for (const rawCh of rawSubj.chapters) {
        const ch = localizeCatalogChapter(rawCls.id, rawSubj.id, rawCh, medium);
        const chHi = localizeCatalogChapter(rawCls.id, rawSubj.id, rawCh, 'hi');
        const chapterRoute = `/class/${rawCls.id}/${rawSubj.id}/${rawCh.id}`;

        entries.push({
          type: 'chapter',
          classId: rawCls.id,
          className: cls.name,
          subjectId: rawSubj.id,
          subjectName: subj.name,
          chapterId: rawCh.id,
          title: `${chPrefix} ${ch.number}: ${ch.title}`,
          subtitle: `${cls.name} • ${subj.name} — ${ch.summary}`,
          route: chapterRoute,
          searchText: `${rawCls.name} ${clsHi.name} ${rawSubj.name} ${subjHi.name} ${rawCh.title} ${chHi.title} ${rawCh.summary} ${chHi.summary}`.toLowerCase()
        });

        const loadedCh = loadedSubj?.chapters.find((c) => c.id === rawCh.id);
        if (loadedCh) {
          const chHiFull = hiMod?.chapters?.[rawCh.id];
          const qHiMap = new Map((chHiFull?.questions || []).map((qh) => [qh.id, qh]));
          for (const rawQ of loadedCh.questions || []) {
            const qHi = qHiMap.get(rawQ.id);
            const q = medium === 'hi' && qHi ? { ...rawQ, ...qHi } : rawQ;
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
              route: chapterRoute,
              searchText: `${rawCls.name} ${clsHi.name} ${rawSubj.name} ${subjHi.name} ${rawCh.title} ${chHi.title} ${rawQ.exercise} ${rawQ.question} ${qHi?.question || ''} ${rawQ.answer} ${qHi?.answer || ''} ${extractQuestionSearchText(rawQ)} ${qHi ? extractQuestionSearchText(qHi) : ''}`.toLowerCase()
            });
          }
        }
      }
    }
  }

  return entries;
}

export async function preloadAllForSearch(medium = 'en') {
  await Promise.all(Object.keys(CLASS_LOADERS).map((id) => ensureClassLoaded(id).catch(() => null)));
  if (medium === 'hi') {
    await Promise.all(
      Object.keys(HI_MODULE_LOADERS).map((key) => {
        const [cId, sId] = key.split('/');
        return ensureHindiModuleLoaded(cId, sId).catch(() => null);
      })
    );
  }
}
