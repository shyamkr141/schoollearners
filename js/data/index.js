import { class6Data } from './class6.js';
import { class7Data } from './class7.js';
import { class8Data } from './class8.js';
import { class9Data } from './class9.js';
import { class10Data } from './class10.js';
import { localizeClass, localizeSubject, localizeChapter } from './hi/index.js';

export const CLASSES = [class6Data, class7Data, class8Data, class9Data, class10Data];
export { localizeClass, localizeSubject, localizeChapter };

/**
 * Find a class object by id ('6'..'10').
 */
export function getClassById(classId) {
  return CLASSES.find((c) => c.id === String(classId)) || null;
}

/**
 * Find a subject object inside a class.
 */
export function getSubjectById(classId, subjectId) {
  const cls = getClassById(classId);
  if (!cls) return null;
  return cls.subjects.find((s) => s.id === subjectId) || null;
}

/**
 * Find a chapter object inside a class and subject.
 */
export function getChapterById(classId, subjectId, chapterId) {
  const subj = getSubjectById(classId, subjectId);
  if (!subj) return null;
  return subj.chapters.find((ch) => ch.id === chapterId) || null;
}

/**
 * Compute overall dataset statistics.
 */
export function getDatasetStats() {
  let subjectsCount = 0;
  let chaptersCount = 0;
  let questionsCount = 0;

  for (const cls of CLASSES) {
    subjectsCount += cls.subjects.length;
    for (const subj of cls.subjects) {
      chaptersCount += subj.chapters.length;
      for (const ch of subj.chapters) {
        questionsCount += ch.questions.length;
      }
    }
  }

  return {
    classesCount: CLASSES.length,
    subjectsCount,
    chaptersCount,
    questionsCount
  };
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

/**
 * Build a flat searchable list of chapters and questions for instant global search.
 */
export function buildSearchIndex(medium = 'en') {
  const entries = [];
  const chPrefix = medium === 'hi' ? 'अध्याय' : 'Ch';

  for (const rawCls of CLASSES) {
    const cls = localizeClass(rawCls, medium);
    const clsHi = localizeClass(rawCls, 'hi');
    for (const rawSubj of rawCls.subjects) {
      const subj = localizeSubject(rawCls.id, rawSubj, medium);
      const subjHi = localizeSubject(rawCls.id, rawSubj, 'hi');
      for (const rawCh of rawSubj.chapters) {
        const ch = localizeChapter(rawCls.id, rawSubj.id, rawCh, medium);
        const chHi = localizeChapter(rawCls.id, rawSubj.id, rawCh, 'hi');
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
          searchText: `${rawCls.name} ${clsHi.name} ${rawSubj.name} ${subjHi.name} ${rawCh.title} ${chHi.title} ${rawCh.summary} ${chHi.summary} ${(rawCh.formulas || []).join(' ')} ${(chHi.formulas || []).join(' ')}`.toLowerCase()
        });

        const qHiMap = new Map((chHi.questions || []).map((qh) => [qh.id, qh]));
        for (let i = 0; i < (rawCh.questions || []).length; i++) {
          const rawQ = rawCh.questions[i];
          const q = (ch.questions || [])[i] || rawQ;
          const qHi = qHiMap.get(rawQ.id) || rawQ;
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
            searchText: `${rawCls.name} ${clsHi.name} ${rawSubj.name} ${subjHi.name} ${rawCh.title} ${chHi.title} ${rawQ.exercise} ${rawQ.question} ${qHi.question} ${rawQ.answer} ${qHi.answer} ${extractQuestionSearchText(rawQ)} ${extractQuestionSearchText(qHi)}`.toLowerCase()
          });
        }
      }
    }
  }

  return entries;
}

/**
 * Return featured chapters across Classes 6 to 10 for the homepage.
 */
export function getFeaturedChapters() {
  const picks = [
    { classId: '10', subjectId: 'maths', chapterId: 'ch4' },
    { classId: '10', subjectId: 'science', chapterId: 'ch11' },
    { classId: '9', subjectId: 'science', chapterId: 'ch7' },
    { classId: '8', subjectId: 'maths', chapterId: 'ch9' },
    { classId: '7', subjectId: 'science', chapterId: 'ch2' },
    { classId: '6', subjectId: 'maths', chapterId: 'ch6' }
  ];

  return picks
    .map((p) => {
      const cls = getClassById(p.classId);
      const subj = getSubjectById(p.classId, p.subjectId);
      const ch = getChapterById(p.classId, p.subjectId, p.chapterId);
      if (!cls || !subj || !ch) return null;
      return { cls, subj, ch };
    })
    .filter(Boolean);
}
