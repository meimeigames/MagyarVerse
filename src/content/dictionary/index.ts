import type { WordEntry } from '../types';
import { mergeSections } from './parse';
import { BASICS } from './data-basics';
import { HOME } from './data-home';
import { TRAVEL } from './data-travel';
import { LIFE } from './data-life';
import { WORLD } from './data-world';
import { CORE } from './data-core';
import { normalizeRu, stripDiacritics } from '@/hungarian/text';

export { CATEGORIES, CATEGORY_BY_ID } from './categories';
export { POS_LABELS } from './parse';

export const DICTIONARY: WordEntry[] = mergeSections([...BASICS, ...HOME, ...TRAVEL, ...LIFE, ...WORLD, ...CORE]);

export const WORD_BY_ID: Map<string, WordEntry> = new Map(DICTIONARY.map((w) => [w.id, w]));

/** Поиск слова по венгерскому написанию (первое совпадение). */
const byHu = new Map<string, WordEntry>();
for (const w of DICTIONARY) {
  const k = w.hu.toLowerCase();
  if (!byHu.has(k)) byHu.set(k, w);
}
export function findWord(hu: string): WordEntry | undefined {
  return byHu.get(hu.toLowerCase());
}

export function wordsInCategory(categoryId: string): WordEntry[] {
  return DICTIONARY.filter((w) => w.categories.includes(categoryId));
}

const fold = (s: string) => stripDiacritics(s.toLowerCase());

/**
 * Поиск по словарю: по венгерскому (с диакритикой и без) и по русскому переводу.
 * Ранжирование: точное совпадение → начало слова → вхождение.
 */
export function searchDictionary(query: string, limit = 200): WordEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return DICTIONARY.slice(0, limit);
  const qFold = fold(q);
  const qRu = normalizeRu(q);
  const scored: { w: WordEntry; score: number }[] = [];
  for (const w of DICTIONARY) {
    const hu = w.hu.toLowerCase();
    const huFold = fold(hu);
    const ru = normalizeRu(w.ru);
    let score = 0;
    if (hu === q) score = 100;
    else if (huFold === qFold) score = 90;
    else if (hu.startsWith(q)) score = 80;
    else if (huFold.startsWith(qFold)) score = 70;
    else if (ru.split(/[;,(]\s*/).some((part) => part.trim() === qRu)) score = 75;
    else if (ru.split(/[\s;,()]+/).some((t) => t.startsWith(qRu))) score = 60;
    else if (huFold.includes(qFold)) score = 40;
    else if (ru.includes(qRu)) score = 30;
    if (score) scored.push({ w, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.w.hu.length - b.w.hu.length)
    .slice(0, limit)
    .map((x) => x.w);
}
