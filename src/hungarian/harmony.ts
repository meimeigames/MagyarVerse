/**
 * Гармония гласных венгерского языка.
 *
 * Гласные делятся на:
 *  - задние (hátsó): a á o ó u ú
 *  - передние неогублённые (нейтральные): e é i í
 *  - передние огублённые: ö ő ü ű
 *
 * Правила выбора варианта окончания (упрощённая, но корректная для
 * подавляющего большинства слов модель, исключения перечислены явно):
 *  1. Если в слове последняя «ненейтральная» гласная задняя → задний вариант (-ban).
 *  2. Если последняя ненейтральная гласная передняя огублённая → передний (-ben),
 *     а у трёхвариантных окончаний огублённый (-höz, -ön).
 *  3. Если в слове только нейтральные гласные (e é i í) → передний вариант
 *     (кроме закрытого списка исключений: híd, cél, sír...).
 *  4. Задняя гласная + в конце только i/í/é → задний вариант (papír, kávé, taxi).
 *  5. Задняя гласная + в конце краткое e → колебание (fotel: fotelban/fotelben).
 *     Если после задней гласной два и более нейтральных слога → передний (október).
 *  6. В сложных словах решает последняя часть (számítógép → gép → -en).
 */
import { BACK_VOWELS, FRONT_ROUNDED_VOWELS, NEUTRAL_VOWELS, HU_VOWELS } from './text';

export type Harmony = 'back' | 'front';

export interface HarmonyInfo {
  harmony: Harmony;
  /** Для трёхвариантных окончаний (-hoz/-hez/-höz, -on/-en/-ön). */
  rounded: boolean;
  /** Допустимы оба варианта (колебание). */
  alternative?: Harmony;
  /** Слово-исключение или сложное слово из словаря переопределений. */
  exception?: 'neutral-back' | 'compound' | 'mixed';
  vowels: string[];
  /** Объяснение на русском. */
  reason: string;
}

/**
 * Слова только с нейтральными гласными, которые тем не менее
 * присоединяют ЗАДНИЕ окончания (исторически содержали заднюю гласную).
 */
export const NEUTRAL_BACK_EXCEPTIONS: Record<string, string> = {
  híd: 'мост',
  cél: 'цель',
  sír: 'могила',
  nyíl: 'стрела',
  zsír: 'жир',
  derék: 'талия, поясница',
  szíj: 'ремень',
  héj: 'кожура, скорлупа',
  kín: 'мука, мучение',
  csík: 'полоска',
  gyík: 'ящерица',
  íj: 'лук (оружие)',
  férfi: 'мужчина',
};

/** Слова, где норма колеблется: [основной вариант, допустимый]. */
export const VACILLATING: Record<string, [Harmony, Harmony]> = {
  húsvét: ['back', 'front'],
  fotel: ['back', 'front'],
  hotel: ['back', 'front'],
  farmer: ['back', 'front'],
};

/**
 * Сложные слова и названия, где решает последняя часть.
 * Значение — гармония последнего компонента.
 */
export const COMPOUND_OVERRIDES: Record<string, { harmony: Harmony; rounded: boolean; last: string }> = {
  számítógép: { harmony: 'front', rounded: false, last: 'gép' },
  anyanyelv: { harmony: 'front', rounded: false, last: 'nyelv' },
  nagynéni: { harmony: 'front', rounded: false, last: 'néni' },
  másodperc: { harmony: 'front', rounded: false, last: 'perc' },
  jókedv: { harmony: 'front', rounded: false, last: 'kedv' },
  pulóver: { harmony: 'front', rounded: false, last: 'pulóver' },
  halászlé: { harmony: 'front', rounded: false, last: 'lé' },
  szupermarket: { harmony: 'front', rounded: false, last: 'szupermarket' },
  aprópénz: { harmony: 'front', rounded: false, last: 'pénz' },
  bankjegy: { harmony: 'front', rounded: false, last: 'jegy' },
  retúrjegy: { harmony: 'front', rounded: false, last: 'jegy' },
  helyjegy: { harmony: 'front', rounded: false, last: 'jegy' },
  gyógyszer: { harmony: 'front', rounded: false, last: 'szer' },
  'e-mail': { harmony: 'front', rounded: false, last: 'e-mail' },
  irodaszer: { harmony: 'front', rounded: false, last: 'szer' },
  partner: { harmony: 'front', rounded: false, last: 'partner' },
  felhasználónév: { harmony: 'front', rounded: false, last: 'név' },
  parlament: { harmony: 'front', rounded: false, last: 'parlament' },
  koncert: { harmony: 'front', rounded: false, last: 'koncert' },
  hangszer: { harmony: 'front', rounded: false, last: 'szer' },
  haver: { harmony: 'back', rounded: false, last: 'haver' },
  mosógép: { harmony: 'front', rounded: false, last: 'gép' },
  mosogatógép: { harmony: 'front', rounded: false, last: 'gép' },
  kávéfőző: { harmony: 'front', rounded: true, last: 'főző' },
  budapest: { harmony: 'front', rounded: false, last: 'Pest' },
  autószerelő: { harmony: 'front', rounded: true, last: 'szerelő' },
  vasútállomás: { harmony: 'back', rounded: false, last: 'állomás' },
  hajszárító: { harmony: 'back', rounded: false, last: 'szárító' },
  diákigazolvány: { harmony: 'back', rounded: false, last: 'igazolvány' },
  rádióműsor: { harmony: 'back', rounded: false, last: 'műsor' },
  tévéműsor: { harmony: 'back', rounded: false, last: 'műsor' },
  zeneóra: { harmony: 'back', rounded: false, last: 'óra' },
  fogkefe: { harmony: 'front', rounded: false, last: 'kefe' },
  kulcscsomó: { harmony: 'back', rounded: false, last: 'csomó' },
  hétvége: { harmony: 'front', rounded: false, last: 'vége' },
  bevásárlóközpont: { harmony: 'back', rounded: false, last: 'központ' },
  autópálya: { harmony: 'back', rounded: false, last: 'pálya' },
  postafiók: { harmony: 'back', rounded: false, last: 'fiók' },
  nyelvkönyv: { harmony: 'front', rounded: true, last: 'könyv' },
  tankönyv: { harmony: 'front', rounded: true, last: 'könyv' },
  szakácskönyv: { harmony: 'front', rounded: true, last: 'könyv' },
  útlevél: { harmony: 'front', rounded: false, last: 'levél' },
  személyigazolvány: { harmony: 'back', rounded: false, last: 'igazolvány' },
  jogosítvány: { harmony: 'back', rounded: false, last: 'jogosítvány' },
  kávézó: { harmony: 'back', rounded: false, last: 'kávézó' },
  pályaudvar: { harmony: 'back', rounded: false, last: 'udvar' },
  focimeccs: { harmony: 'front', rounded: false, last: 'meccs' },
  október: { harmony: 'front', rounded: false, last: 'október' },
  szálloda: { harmony: 'back', rounded: false, last: 'szálloda' },
  ágynemű: { harmony: 'front', rounded: true, last: 'nemű' },
  telefonszám: { harmony: 'back', rounded: false, last: 'szám' },
  lakcím: { harmony: 'front', rounded: false, last: 'cím' },
  ebédlő: { harmony: 'front', rounded: true, last: 'ebédlő' },
  fürdőszoba: { harmony: 'back', rounded: false, last: 'szoba' },
  hálószoba: { harmony: 'back', rounded: false, last: 'szoba' },
  nappali: { harmony: 'back', rounded: false, last: 'nappali' },
  repülőtér: { harmony: 'front', rounded: false, last: 'tér' },
  repülőjegy: { harmony: 'front', rounded: false, last: 'jegy' },
  vonatjegy: { harmony: 'front', rounded: false, last: 'jegy' },
  buszjegy: { harmony: 'front', rounded: false, last: 'jegy' },
  menetjegy: { harmony: 'front', rounded: false, last: 'jegy' },
  hűtőszekrény: { harmony: 'front', rounded: false, last: 'szekrény' },
  ruhásszekrény: { harmony: 'front', rounded: false, last: 'szekrény' },
  sportcipő: { harmony: 'front', rounded: true, last: 'cipő' },
  porszívó: { harmony: 'back', rounded: false, last: 'szívó' },
  mobiltelefon: { harmony: 'back', rounded: false, last: 'telefon' },
  okostelefon: { harmony: 'back', rounded: false, last: 'telefon' },
  fagylalt: { harmony: 'back', rounded: false, last: 'fagylalt' },
  ásványvíz: { harmony: 'front', rounded: false, last: 'víz' },
  szódavíz: { harmony: 'front', rounded: false, last: 'víz' },
  csapvíz: { harmony: 'front', rounded: false, last: 'víz' },
  narancslé: { harmony: 'front', rounded: false, last: 'lé' },
  almalé: { harmony: 'front', rounded: false, last: 'lé' },
  marhahús: { harmony: 'back', rounded: false, last: 'hús' },
  sertéshús: { harmony: 'back', rounded: false, last: 'hús' },
  csirkehús: { harmony: 'back', rounded: false, last: 'hús' },
  házifeladat: { harmony: 'back', rounded: false, last: 'feladat' },
  egyetem: { harmony: 'front', rounded: false, last: 'egyetem' },
  osztálytárs: { harmony: 'back', rounded: false, last: 'társ' },
  munkahely: { harmony: 'front', rounded: false, last: 'hely' },
  munkatárs: { harmony: 'back', rounded: false, last: 'társ' },
  orvosi: { harmony: 'back', rounded: false, last: 'orvosi' },
  gyógyszertár: { harmony: 'back', rounded: false, last: 'tár' },
  rendőrség: { harmony: 'front', rounded: false, last: 'ség' },
  bankkártya: { harmony: 'back', rounded: false, last: 'kártya' },
  bankautomata: { harmony: 'back', rounded: false, last: 'automata' },
  villamosmegálló: { harmony: 'back', rounded: false, last: 'megálló' },
  buszmegálló: { harmony: 'back', rounded: false, last: 'megálló' },
  metróállomás: { harmony: 'back', rounded: false, last: 'állomás' },
  születésnap: { harmony: 'back', rounded: false, last: 'nap' },
  hétfő: { harmony: 'front', rounded: true, last: 'fő' },
  csütörtök: { harmony: 'front', rounded: true, last: 'csütörtök' },
  vasárnap: { harmony: 'back', rounded: false, last: 'nap' },
};

function vowelsOf(word: string): string[] {
  return [...word.toLowerCase()].filter((ch) => HU_VOWELS.includes(ch));
}

export function harmonyOf(wordRaw: string): HarmonyInfo {
  const word = wordRaw.toLowerCase().trim();
  const vowels = vowelsOf(word);

  if (NEUTRAL_BACK_EXCEPTIONS[word]) {
    return {
      harmony: 'back',
      rounded: false,
      exception: 'neutral-back',
      vowels,
      reason: `«${word}» — исключение: в слове только нейтральные гласные, но оно присоединяет задние окончания (как híd → hídon, cél → célba).`,
    };
  }

  const vac = VACILLATING[word];
  if (vac) {
    return {
      harmony: vac[0],
      rounded: false,
      alternative: vac[1],
      exception: 'mixed',
      vowels,
      reason: `«${word}» — смешанное слово, норма колеблется: допустимы оба варианта окончания.`,
    };
  }

  const compound = COMPOUND_OVERRIDES[word];
  if (compound) {
    const ru = compound.harmony === 'back' ? 'задние' : 'передние';
    const isRealCompound = compound.last.toLowerCase() !== word;
    return {
      harmony: compound.harmony,
      rounded: compound.rounded,
      exception: isRealCompound ? 'compound' : 'mixed',
      vowels,
      reason: isRealCompound
        ? `«${word}» — сложное слово. Окончание выбирается по последней части «${compound.last}», поэтому ${ru} окончания.`
        : `«${word}» — смешанное слово: окончание по устоявшейся норме — ${ru}.`,
    };
  }

  if (vowels.length === 0) {
    return {
      harmony: 'front',
      rounded: false,
      vowels,
      reason: 'В слове нет гласных (аббревиатура?) — обычно выбирают по произношению названия букв.',
    };
  }

  // Индекс последней ненейтральной гласной.
  let lastNonNeutral = -1;
  for (let i = vowels.length - 1; i >= 0; i--) {
    if (!NEUTRAL_VOWELS.includes(vowels[i])) {
      lastNonNeutral = i;
      break;
    }
  }

  if (lastNonNeutral === -1) {
    return {
      harmony: 'front',
      rounded: false,
      vowels,
      reason: `В слове только нейтральные гласные (${vowels.join(', ')}) — используется передний вариант.`,
    };
  }

  const v = vowels[lastNonNeutral];
  const trailing = vowels.slice(lastNonNeutral + 1);

  if (FRONT_ROUNDED_VOWELS.includes(v)) {
    const lastIsRounded = trailing.length === 0;
    return {
      harmony: 'front',
      rounded: lastIsRounded,
      vowels,
      reason: lastIsRounded
        ? `Последняя гласная «${v}» — передняя огублённая: передний вариант, а у трёхвариантных окончаний — огублённый (-höz, -ön).`
        : `Ведущая гласная «${v}» — передняя; последняя гласная «${trailing[trailing.length - 1]}» не огублённая, поэтому -hez, -en.`,
    };
  }

  // v — задняя гласная
  if (BACK_VOWELS.includes(v)) {
    if (trailing.length === 0) {
      return {
        harmony: 'back',
        rounded: false,
        vowels,
        reason: `Последняя гласная «${v}» — задняя, поэтому задний вариант окончания.`,
      };
    }
    const hasShortE = trailing.includes('e');
    if (!hasShortE) {
      return {
        harmony: 'back',
        rounded: false,
        vowels,
        reason: `В слове есть задняя гласная «${v}», а после неё только нейтральные (${trailing.join(', ')}). Нейтральные гласные «не голосуют» — решает задняя: задний вариант.`,
      };
    }
    if (trailing.length >= 2) {
      return {
        harmony: 'front',
        rounded: false,
        vowels,
        reason: `После задней гласной «${v}» идут два нейтральных слога (${trailing.join(', ')}) с кратким e — слово присоединяет передние окончания.`,
      };
    }
    return {
      harmony: 'back',
      rounded: false,
      alternative: 'front',
      vowels,
      reason: `Смешанное слово: задняя «${v}» + краткое e в конце. Для таких слов норма колеблется — допустимы оба варианта (например, fotelban и fotelben).`,
    };
  }

  return { harmony: 'front', rounded: false, vowels, reason: 'Передний вариант.' };
}

/** Человекочитаемое описание класса гласной. */
export function vowelClass(v: string): 'задняя' | 'передняя огублённая' | 'нейтральная' | 'не гласная' {
  if (BACK_VOWELS.includes(v)) return 'задняя';
  if (FRONT_ROUNDED_VOWELS.includes(v)) return 'передняя огублённая';
  if (NEUTRAL_VOWELS.includes(v)) return 'нейтральная';
  return 'не гласная';
}
