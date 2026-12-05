/**
 * Присоединение падежных окончаний к существительным с учётом:
 *  - гармонии гласных (2- и 3-вариантные окончания);
 *  - удлинения конечных a → á, e → é (alma → almában, kefe → kefében);
 *  - ассимиляции v в -val/-vel (ház → házzal, busz → busszal);
 *  - соединительной гласной в -on/-en/-ön (ház → házon, autó → autón).
 *
 * Основы с чередованием (ló → lovon, tükör → tükrön) учтены явным списком.
 */
import { harmonyOf, type HarmonyInfo } from './harmony';
import { countSyllables, isVowel } from './text';

export type SuffixId =
  | 'ban'
  | 'ba'
  | 'bol'
  | 'on'
  | 'ra'
  | 'rol'
  | 'nal'
  | 'hoz'
  | 'tol'
  | 'nak'
  | 'val'
  | 'ert'
  | 'ig';

export interface SuffixDef {
  id: SuffixId;
  /** Как окончание подписывается в учебнике. */
  label: string;
  back: string;
  front: string;
  /** Огублённый вариант (только у трёхвариантных). */
  rounded?: string;
  /** Вопрос по-венгерски и по-русски. */
  questionHu: string;
  questionRu: string;
  meaning: string;
  /** Группа пространственной тройки. */
  group: 'inside' | 'surface' | 'near' | 'other';
  direction: 'where' | 'to' | 'from' | 'none';
  example: { hu: string; ru: string };
}

export const SUFFIXES: Record<SuffixId, SuffixDef> = {
  ban: {
    id: 'ban', label: '-ban / -ben', back: 'ban', front: 'ben',
    questionHu: 'Hol?', questionRu: 'Где?', meaning: 'внутри чего-то', group: 'inside', direction: 'where',
    example: { hu: 'A könyv a táskában van.', ru: 'Книга в сумке.' },
  },
  ba: {
    id: 'ba', label: '-ba / -be', back: 'ba', front: 'be',
    questionHu: 'Hová?', questionRu: 'Куда?', meaning: 'внутрь чего-то', group: 'inside', direction: 'to',
    example: { hu: 'Megyek a boltba.', ru: 'Я иду в магазин.' },
  },
  bol: {
    id: 'bol', label: '-ból / -ből', back: 'ból', front: 'ből',
    questionHu: 'Honnan?', questionRu: 'Откуда?', meaning: 'изнутри чего-то', group: 'inside', direction: 'from',
    example: { hu: 'Jövök a boltból.', ru: 'Я иду из магазина.' },
  },
  on: {
    id: 'on', label: '-on / -en / -ön', back: 'on', front: 'en', rounded: 'ön',
    questionHu: 'Hol?', questionRu: 'Где?', meaning: 'на поверхности', group: 'surface', direction: 'where',
    example: { hu: 'A könyv az asztalon van.', ru: 'Книга на столе.' },
  },
  ra: {
    id: 'ra', label: '-ra / -re', back: 'ra', front: 're',
    questionHu: 'Hová?', questionRu: 'Куда?', meaning: 'на поверхность', group: 'surface', direction: 'to',
    example: { hu: 'Teszem a könyvet az asztalra.', ru: 'Я кладу книгу на стол.' },
  },
  rol: {
    id: 'rol', label: '-ról / -ről', back: 'ról', front: 'ről',
    questionHu: 'Honnan?', questionRu: 'Откуда?', meaning: 'с поверхности; о ком/чём', group: 'surface', direction: 'from',
    example: { hu: 'Leveszem a könyvet az asztalról.', ru: 'Я снимаю книгу со стола.' },
  },
  nal: {
    id: 'nal', label: '-nál / -nél', back: 'nál', front: 'nél',
    questionHu: 'Hol?', questionRu: 'Где?', meaning: 'возле, у (кого-то)', group: 'near', direction: 'where',
    example: { hu: 'Az ablaknál ülök.', ru: 'Я сижу у окна.' },
  },
  hoz: {
    id: 'hoz', label: '-hoz / -hez / -höz', back: 'hoz', front: 'hez', rounded: 'höz',
    questionHu: 'Hová?', questionRu: 'Куда? К кому?', meaning: 'к (кому-то, чему-то)', group: 'near', direction: 'to',
    example: { hu: 'Megyek az orvoshoz.', ru: 'Я иду к врачу.' },
  },
  tol: {
    id: 'tol', label: '-tól / -től', back: 'tól', front: 'től',
    questionHu: 'Honnan?', questionRu: 'Откуда? От кого?', meaning: 'от (кого-то, чего-то)', group: 'near', direction: 'from',
    example: { hu: 'Jövök az orvostól.', ru: 'Я иду от врача.' },
  },
  nak: {
    id: 'nak', label: '-nak / -nek', back: 'nak', front: 'nek',
    questionHu: 'Kinek? Minek?', questionRu: 'Кому? Чему?', meaning: 'дательный падеж', group: 'other', direction: 'none',
    example: { hu: 'Adok egy könyvet Annának.', ru: 'Я даю книгу Анне.' },
  },
  val: {
    id: 'val', label: '-val / -vel', back: 'val', front: 'vel',
    questionHu: 'Kivel? Mivel?', questionRu: 'С кем? Чем?', meaning: 'с кем-то; при помощи чего-то', group: 'other', direction: 'none',
    example: { hu: 'Busszal megyek.', ru: 'Я еду на автобусе.' },
  },
  ert: {
    id: 'ert', label: '-ért', back: 'ért', front: 'ért',
    questionHu: 'Kiért? Miért?', questionRu: 'За кого? За что? Ради чего?', meaning: 'за (чем-то), ради', group: 'other', direction: 'none',
    example: { hu: 'Megyek kenyérért.', ru: 'Я иду за хлебом.' },
  },
  ig: {
    id: 'ig', label: '-ig', back: 'ig', front: 'ig',
    questionHu: 'Meddig?', questionRu: 'До какого места/времени?', meaning: 'до (предела)', group: 'other', direction: 'none',
    example: { hu: 'Az állomásig gyalog megyek.', ru: 'До вокзала я иду пешком.' },
  },
};

/** Основы с чередованием в -on/-en/-ön (суперэссив). */
export const IRREGULAR_SUPERESSIVE: Record<string, string> = {
  ló: 'lovon',
  tó: 'tavon',
  kő: 'kövön',
  fű: 'füvön',
  cső: 'csövön',
  tükör: 'tükrön',
  bokor: 'bokron',
  eper: 'epren',
  majom: 'majmon',
  sátor: 'sátron',
  ököl: 'öklön',
  torony: 'tornyon',
  vödör: 'vödrön',
  szobor: 'szobron',
};

const DIGRAPHS = ['cs', 'dz', 'gy', 'ly', 'ny', 'sz', 'ty', 'zs'];

/** Удлинение конечной a/e перед окончанием. */
export function lengthenFinal(word: string): string {
  if (word.endsWith('a')) return word.slice(0, -1) + 'á';
  if (word.endsWith('e')) return word.slice(0, -1) + 'é';
  return word;
}

/** Удвоение последнего согласного (с учётом диграфов) для ассимиляции -val/-vel. */
export function doubleFinalConsonant(word: string): string {
  const lower = word.toLowerCase();
  if (lower.endsWith('dzs')) {
    // ddzs: briddzsel
    return lower.endsWith('ddzs') ? word : word.slice(0, -3) + 'ddzs';
  }
  const last2 = lower.slice(-2);
  if (DIGRAPHS.includes(last2)) {
    const before = lower.slice(-3, -2);
    // уже удвоенный диграф: ssz, ccs, ggy, nny, tty, lly, zzs
    if (before === last2[0]) return word;
    return word.slice(0, -2) + last2[0] + last2;
  }
  const last = lower.slice(-1);
  const prev = lower.slice(-2, -1);
  if (last === prev) return word; // уже двойной: toll → tollal
  return word + last;
}

export interface SuffixResult {
  form: string;
  /** Какой вариант окончания выбран. */
  variant: string;
  /** Все варианты окончания для упражнений с выбором. */
  options: string[];
  /** Допустимые альтернативные формы (при колебании гармонии). */
  alternatives: string[];
  harmony: HarmonyInfo;
  /** Пошаговое объяснение на русском. */
  steps: string[];
}

function variantFor(def: SuffixDef, h: { harmony: 'back' | 'front'; rounded: boolean }): string {
  if (h.harmony === 'back') return def.back;
  if (def.rounded && h.rounded) return def.rounded;
  return def.front;
}

function build(word: string, def: SuffixDef, h: { harmony: 'back' | 'front'; rounded: boolean }): { form: string; steps: string[] } {
  const steps: string[] = [];
  const lower = word.toLowerCase();
  const variant = variantFor(def, h);

  if (def.id === 'on' && IRREGULAR_SUPERESSIVE[lower]) {
    steps.push(`«${word}» — основа с чередованием: ${IRREGULAR_SUPERESSIVE[lower]}. Такие формы нужно запомнить.`);
    return { form: IRREGULAR_SUPERESSIVE[lower], steps };
  }

  const finalVowel = isVowel(lower.slice(-1));
  let stem = word;
  const lengthened = lengthenFinal(word);
  if (lengthened !== word) {
    steps.push(`Конечная «${word.slice(-1)}» удлиняется перед окончанием: ${word} → ${lengthened}-.`);
    stem = lengthened;
  }

  if (def.id === 'on') {
    if (finalVowel) {
      steps.push('Слово оканчивается на гласную — присоединяется просто -n.');
      return { form: stem + 'n', steps };
    }
    steps.push(`Слово оканчивается на согласную — нужна соединительная гласная: -${variant}.`);
    return { form: stem + variant, steps };
  }

  if (def.id === 'val') {
    if (finalVowel) {
      steps.push(`После гласной окончание присоединяется без изменений: -${variant}.`);
      return { form: stem + variant, steps };
    }
    const doubled = doubleFinalConsonant(stem);
    const tail = variant.slice(1); // al / el
    if (doubled === stem) {
      steps.push(`Звук v уподобляется последнему согласному, который уже двойной, поэтому пишется просто -${tail}.`);
    } else {
      steps.push(`Звук v в -${variant} уподобляется последнему согласному: он удваивается (${stem} → ${doubled}-${tail}).`);
    }
    return { form: doubled + tail, steps };
  }

  return { form: stem + variant, steps };
}

export function attachSuffix(word: string, id: SuffixId): SuffixResult {
  const def = SUFFIXES[id];
  const harmony = harmonyOf(word);
  const options = def.rounded ? [def.back, def.front, def.rounded] : def.back === def.front ? [def.back] : [def.back, def.front];
  const variant = variantFor(def, harmony);
  const main = build(word, def, harmony);
  const steps: string[] = [];
  if (def.back !== def.front) {
    steps.push(harmony.reason);
    steps.push(`Выбираем вариант -${variant}.`);
  } else {
    steps.push(`Окончание ${def.label} не меняется по гармонии гласных.`);
  }
  steps.push(...main.steps);

  const alternatives: string[] = [];
  if (harmony.alternative && def.back !== def.front) {
    const alt = build(word, def, { harmony: harmony.alternative, rounded: false });
    if (alt.form !== main.form) alternatives.push(alt.form);
  }

  return { form: main.form, variant, options, alternatives, harmony, steps };
}

/** Все пространственные формы слова — для карточки слова в словаре. */
export function spatialTable(word: string): { id: SuffixId; form: string }[] {
  const order: SuffixId[] = ['ban', 'ba', 'bol', 'on', 'ra', 'rol', 'nal', 'hoz', 'tol', 'nak', 'val'];
  return order.map((id) => ({ id, form: attachSuffix(word, id).form }));
}

/**
 * Слова с возможной беглой гласной (étterem → éttermen, álom → álmon): форму на -on/-en/-ön
 * по общему правилу построить нельзя, поэтому интерфейс не показывает её, если слово
 * не выверено вручную (см. IRREGULAR_SUPERESSIVE).
 */
export function superessiveUncertain(word: string): boolean {
  const w = word.toLowerCase();
  return !IRREGULAR_SUPERESSIVE[w] && /[^aáeéiíoóöőuúüű][oeö][mrlnkz]$/.test(w) && countSyllables(w) >= 2;
}
