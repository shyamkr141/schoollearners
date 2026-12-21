import { localizeClass, localizeSubject } from './hi/meta.js?v=21';

export { localizeClass, localizeSubject };

const catalogCache = new Map();
const chapterCache = new Map();

function readInitialPayload() {
  try {
    const el = document.getElementById('initialPayload');
    if (!el || !el.textContent) return null;
    const parsed = JSON.parse(el.textContent);
    return parsed;
  } catch {
    return null;
  }
}

const initial = readInitialPayload();
let latestStats = initial?.stats || initial?.data?.stats || {
  classesCount: 5,
  subjectsCount: 31,
  chaptersCount: 242,
  questionsCount: 337
};

if ((initial?.type === 'catalog' || initial?.type === 'doubts' || initial?.type === 'doubt-detail') && initial.data) {
  catalogCache.set(initial.medium || 'en', initial.data);
} else if (initial?.type === 'chapter' && initial.data && initial.key) {
  chapterCache.set(initial.key, initial.data);
}

export function getInitialDoubtsPayload() {
  return initial || null;
}

export function getDatasetStats() {
  return latestStats;
}

export function getCachedCatalog(medium = 'en') {
  return catalogCache.get(medium === 'hi' ? 'hi' : 'en') || null;
}

export async function ensureCatalogLoaded(medium = 'en') {
  const m = medium === 'hi' ? 'hi' : 'en';
  if (catalogCache.has(m)) return catalogCache.get(m);

  const res = await fetch(`/api/catalog?medium=${m}&v=45`, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Failed to load catalog (${res.status})`);
  const data = await res.json();
  if (data.stats) latestStats = data.stats;
  catalogCache.set(m, data);
  return data;
}

export function getCachedChapter(classId, subjectId, chapterId, medium = 'en') {
  const m = medium === 'hi' ? 'hi' : 'en';
  return chapterCache.get(`${m}:${classId}/${subjectId}/${chapterId}`) || null;
}

export async function ensureChapterLoaded(classId, subjectId, chapterId, medium = 'en') {
  const m = medium === 'hi' ? 'hi' : 'en';
  const key = `${m}:${classId}/${subjectId}/${chapterId}`;
  if (chapterCache.has(key)) return chapterCache.get(key);

  const res = await fetch(`/api/chapter/${encodeURIComponent(classId)}/${encodeURIComponent(subjectId)}/${encodeURIComponent(chapterId)}?medium=${m}&v=43`, { cache: 'no-cache' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Failed to load chapter (${res.status})`);
  const data = await res.json();
  chapterCache.set(key, data);
  return data;
}

export async function searchRemote(query, classId = 'all', medium = 'en') {
  const m = medium === 'hi' ? 'hi' : 'en';
  const params = new URLSearchParams({
    q: query || '',
    classId: classId || 'all',
    medium: m
  });
  const res = await fetch(`/api/search?${params.toString()}`);
  if (!res.ok) return [];
  const data = await res.json();
  return data.results || [];
}
