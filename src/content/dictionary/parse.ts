import type { CefrLevel, PartOfSpeech, WordEntry } from '../types';

/**
 * Компактный формат словаря — одна строка на слово:
 *
 *   венгерский | русский | часть речи | уровень | пример (венг = рус) | формы | примечание
 *
 * Поля после уровня необязательны; пустое поле можно оставить пустым между «|».
 * Строки, начинающиеся с «#», — комментарии.
 */
const POS: PartOfSpeech[] = ['n', 'v', 'adj', 'adv', 'num', 'pron', 'interj', 'phr', 'conj', 'post', 'part'];
const LEVELS: CefrLevel[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export interface RawSection {
  category: string;
  data: string;
}

export function parseSection({ category, data }: RawSection): WordEntry[] {
  const out: WordEntry[] = [];
  const seen = new Map<string, number>();
  for (const rawLine of data.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split('|').map((p) => p.trim());
    const [huRaw, ru, pos, level, example, forms, note] = parts;
    // Омонимы из разных категорий помечаются надстрочной цифрой: «kar²» (факультет) ≠ «kar» (рука).
    const hu = huRaw?.replace(/[¹²³⁴]$/, '');
    const homonymMark = huRaw && huRaw !== hu ? huRaw.slice(-1) : '';
    if (!hu || !ru || !POS.includes(pos as PartOfSpeech) || !LEVELS.includes(level as CefrLevel)) {
      throw new Error(`Некорректная строка словаря [${category}]: ${line}`);
    }
    let ex: WordEntry['example'];
    if (example) {
      const [exHu, exRu] = example.split('=').map((s) => s.trim());
      if (exHu && exRu) ex = { hu: exHu, ru: exRu };
    }
    // Омонимы с одинаковой частью речи в одной секции (mi «мы» / mi «что») получают суффикс.
    const baseId = `${hu}${homonymMark}#${pos}`;
    const n = (seen.get(baseId) ?? 0) + 1;
    seen.set(baseId, n);
    out.push({
      id: n === 1 ? baseId : `${baseId}#${n}`,
      hu,
      ru,
      pos: pos as PartOfSpeech,
      level: level as CefrLevel,
      categories: [category],
      example: ex,
      forms: forms || undefined,
      note: note || undefined,
    });
  }
  return out;
}

/** Объединение секций: одно слово в нескольких категориях хранится один раз. */
export function mergeSections(sections: RawSection[]): WordEntry[] {
  const map = new Map<string, WordEntry>();
  for (const section of sections) {
    for (const w of parseSection(section)) {
      const existing = map.get(w.id);
      if (existing) {
        if (!existing.categories.includes(section.category)) existing.categories.push(section.category);
        existing.example ??= w.example;
        existing.forms ??= w.forms;
        existing.note ??= w.note;
        if (LEVELS.indexOf(w.level) < LEVELS.indexOf(existing.level)) existing.level = w.level;
      } else {
        map.set(w.id, w);
      }
    }
  }
  return [...map.values()];
}

export const POS_LABELS: Record<PartOfSpeech, string> = {
  n: 'сущ.',
  v: 'глаг.',
  adj: 'прил.',
  adv: 'нареч.',
  num: 'числ.',
  pron: 'мест.',
  interj: 'межд.',
  phr: 'выражение',
  conj: 'союз',
  post: 'послелог',
  part: 'частица',
};
