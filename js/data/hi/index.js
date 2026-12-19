import { class6SocialHi } from './class6-social.js';
import { class6ScienceHi } from './class6-science.js';
import { class6EnglishHi } from './class6-english.js';
import {
  CLASS_META_HI,
  SUBJECT_META_HI,
  SUBJECT_OVERRIDES_HI,
  localizeClass,
  localizeSubject,
  applyChapterTranslation
} from './meta.js';

export {
  CLASS_META_HI,
  SUBJECT_META_HI,
  SUBJECT_OVERRIDES_HI,
  localizeClass,
  localizeSubject,
  applyChapterTranslation
};

export const HI_SUBJECT_MODULES = {
  '6/social': class6SocialHi,
  '6/science': class6ScienceHi,
  '6/english': class6EnglishHi
};

export function localizeChapter(classId, subjectId, ch, medium = 'en') {
  const chHi = HI_SUBJECT_MODULES[`${classId}/${subjectId}`]?.chapters?.[ch.id];
  return applyChapterTranslation(ch, chHi, medium);
}
