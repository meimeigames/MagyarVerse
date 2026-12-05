import { DICTIONARY } from '@/content/dictionary';
import type { WordEntry } from '@/content/types';
import { harmonyOf } from '@/hungarian/harmony';
import { SUFFIXES, superessiveUncertain, type SuffixId } from '@/hungarian/suffixes';
import { BACK_VOWELS } from '@/hungarian/text';

/** Существительные из словаря, подходящие для тренажёров окончаний. */
export const NOUNS: WordEntry[] = (() => {
  const seen = new Set<string>();
  return DICTIONARY.filter((w) => {
    if (w.pos !== 'n' || !/^[a-záéíóöőúüű]+$/.test(w.hu) || w.hu.length > 12) return false;
    if (!['A0', 'A1', 'A2', 'B1'].includes(w.level) || seen.has(w.hu)) return false;
    seen.add(w.hu);
    return true;
  });
})();

export type HarmonyCat = 'back' | 'front' | 'rounded' | 'mixed' | 'exception' | 'lengthening';

export const HARMONY_CAT_LABELS: Record<HarmonyCat, string> = {
  back: 'Задние гласные (ház → házban)',
  front: 'Передние гласные (kert → kertben)',
  rounded: 'Огублённые ö, ő, ü, ű (sör → sörhöz)',
  mixed: 'Смешанные и нейтральные (kávé → kávéban)',
  exception: 'Исключения (híd → hídon)',
  lengthening: 'Удлинение a → á, e → é (iskola → iskolában)',
};

export function harmonyCategory(word: string, suffix: SuffixId): HarmonyCat {
  const h = harmonyOf(word);
  const last = word.slice(-1);
  if (last === 'a' || last === 'e') return 'lengthening';
  if (h.exception === 'neutral-back') return 'exception';
  if (h.exception === 'compound' || h.exception === 'mixed') return 'mixed';
  const hasBack = h.vowels.some((v) => BACK_VOWELS.includes(v));
  const hasNeutral = h.vowels.some((v) => 'eéií'.includes(v));
  if (hasBack && hasNeutral) return 'mixed';
  if (h.harmony === 'front' && h.rounded && SUFFIXES[suffix].rounded) return 'rounded';
  return h.harmony === 'back' ? 'back' : 'front';
}

/** Можно ли надёжно построить форму слова с этим окончанием. */
export function canBuild(word: string, suffix: SuffixId): boolean {
  return !(suffix === 'on' && superessiveUncertain(word));
}

/** Взвешенный случайный выбор. */
export function weightedPick<T>(items: T[], weight: (x: T) => number): T {
  const ws = items.map(weight);
  const total = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= ws[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}
