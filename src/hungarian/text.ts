/**
 * Базовые утилиты для работы с венгерским и русским текстом:
 * нормализация, снятие диакритики, расстояние Левенштейна, посимвольный diff.
 */

export const HU_VOWELS = 'aáeéiíoóöőuúüű';
export const BACK_VOWELS = 'aáoóuú';
export const FRONT_ROUNDED_VOWELS = 'öőüű';
export const NEUTRAL_VOWELS = 'eéií';

/** Долгая гласная → соответствующая краткая. */
export const LONG_TO_SHORT: Record<string, string> = {
  á: 'a',
  é: 'e',
  í: 'i',
  ó: 'o',
  ő: 'ö',
  ú: 'u',
  ű: 'ü',
};
export const SHORT_TO_LONG: Record<string, string> = Object.fromEntries(
  Object.entries(LONG_TO_SHORT).map(([long, short]) => [short, long]),
);

/** Полное снятие диакритики (для «мягкого» сравнения). */
const STRIP_MAP: Record<string, string> = {
  á: 'a',
  é: 'e',
  í: 'i',
  ó: 'o',
  ö: 'o',
  ő: 'o',
  ú: 'u',
  ü: 'u',
  ű: 'u',
};

/**
 * Частые подмены символов при наборе без венгерской раскладки
 * (Latin-1 вместо Latin-2): õ/ô → ő, û → ű.
 */
const KEYBOARD_FIXES: Record<string, string> = {
  õ: 'ő',
  ô: 'ő',
  û: 'ű',
  ũ: 'ű',
  à: 'á',
  è: 'é',
  ì: 'í',
  ò: 'ó',
  ù: 'ú',
};

export function isVowel(ch: string): boolean {
  return HU_VOWELS.includes(ch.toLowerCase());
}

export function stripDiacritics(s: string): string {
  let out = '';
  for (const ch of s) out += STRIP_MAP[ch] ?? ch;
  return out;
}

/** Нормализация венгерского ответа: регистр, пробелы, пунктуация, ошибки раскладки. */
export function normalizeHu(s: string): string {
  let t = s.normalize('NFC').toLowerCase().trim();
  let fixed = '';
  for (const ch of t) fixed += KEYBOARD_FIXES[ch] ?? ch;
  t = fixed
    .replace(/[.,!?;:"“”„«»()…]/g, ' ')
    .replace(/[‐‑–—]/g, '-')
    .replace(/\s*-\s*/g, '-')
    .replace(/'/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return t.replace(/^-+|-+$/g, '');
}

/** Нормализация русского ответа: ё→е, регистр, пунктуация. */
export function normalizeRu(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[.,!?;:"“”„«»()…—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  const A = [...a];
  const B = [...b];
  if (A.length === 0) return B.length;
  if (B.length === 0) return A.length;
  let prev = Array.from({ length: B.length + 1 }, (_, i) => i);
  for (let i = 1; i <= A.length; i++) {
    const cur = [i];
    for (let j = 1; j <= B.length; j++) {
      const cost = A[i - 1] === B[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[B.length];
}

/** Похожесть строк 0..1 на основе расстояния Левенштейна. */
export function similarity(a: string, b: string): number {
  const max = Math.max([...a].length, [...b].length);
  if (max === 0) return 1;
  return 1 - levenshtein(a, b) / max;
}

export type DiffOp = { op: 'same' | 'missing' | 'extra'; text: string };

/**
 * Посимвольный diff (LCS). `missing` — есть в ожидаемом, нет у пользователя;
 * `extra` — лишнее у пользователя.
 */
export function charDiff(given: string, expected: string): DiffOp[] {
  const G = [...given];
  const E = [...expected];
  const n = G.length;
  const m = E.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = G[i] === E[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ops: DiffOp[] = [];
  const push = (op: DiffOp['op'], ch: string) => {
    const last = ops[ops.length - 1];
    if (last && last.op === op) last.text += ch;
    else ops.push({ op, text: ch });
  };
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (G[i] === E[j]) {
      push('same', G[i]);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      push('extra', G[i]);
      i++;
    } else {
      push('missing', E[j]);
      j++;
    }
  }
  while (i < n) push('extra', G[i++]);
  while (j < m) push('missing', E[j++]);
  return ops;
}

/** Разбивка венгерского слова на буквы алфавита с учётом диграфов и триграфа dzs. */
export function splitLetters(word: string): string[] {
  const w = word.toLowerCase();
  const out: string[] = [];
  let i = 0;
  while (i < w.length) {
    const three = w.slice(i, i + 3);
    const two = w.slice(i, i + 2);
    if (three === 'dzs') {
      out.push(three);
      i += 3;
    } else if (['cs', 'dz', 'gy', 'ly', 'ny', 'sz', 'ty', 'zs'].includes(two)) {
      out.push(two);
      i += 2;
    } else {
      out.push(w[i]);
      i += 1;
    }
  }
  return out;
}

/** Венгерское ударение: всегда на первый слог. Возвращает слоги по гласным (упрощённо). */
export function countSyllables(word: string): number {
  let n = 0;
  for (const ch of word.toLowerCase()) if (isVowel(ch)) n++;
  return n;
}

export function shuffle<T>(arr: readonly T[], rnd: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickRandom<T>(arr: readonly T[], rnd: () => number = Math.random): T {
  return arr[Math.floor(rnd() * arr.length)];
}
