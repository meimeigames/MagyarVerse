/**
 * Венгерские количественные числительные (0 – 999 999 999).
 *
 * Правила:
 *  - 10 → tíz, но 11–19 → tizen- (tizenegy); 20 → húsz, 21–29 → huszon- (huszonegy);
 *  - 2 в конце числа → kettő (huszonkettő), а как множитель → két (kétszáz, kétezer);
 *  - до 2000 число пишется слитно (ezerkilencszázkilencvenkilenc);
 *  - больше 2000 группы по три цифры разделяются дефисом (kétezer-huszonöt).
 */

const UNITS = ['', 'egy', 'kettő', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc'];
/** Единицы как множитель (перед száz/ezer/millió). */
const UNITS_MULT = ['', 'egy', 'két', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc'];
const TENS_ALONE = ['', 'tíz', 'húsz', 'harminc', 'negyven', 'ötven', 'hatvan', 'hetven', 'nyolcvan', 'kilencven'];
const TENS_PREFIX = ['', 'tizen', 'huszon', 'harminc', 'negyven', 'ötven', 'hatvan', 'hetven', 'nyolcvan', 'kilencven'];

function below100(n: number): string {
  const t = Math.floor(n / 10);
  const u = n % 10;
  if (u === 0) return TENS_ALONE[t];
  return TENS_PREFIX[t] + UNITS[u];
}

function below1000(n: number): string {
  const h = Math.floor(n / 100);
  const rest = n % 100;
  let out = '';
  if (h === 1) out = 'száz';
  else if (h > 1) out = UNITS_MULT[h] + 'száz';
  if (rest > 0) out += below100(rest);
  return out;
}

/** Множитель для тысяч/миллионов: 2 → két, 12 → tizenkét, 22 → huszonkét. */
function multiplier(n: number): string {
  if (n === 1) return '';
  const words = below1000(n);
  return words.endsWith('kettő') ? words.slice(0, -'kettő'.length) + 'két' : words;
}

export function numberToHungarian(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999_999_999) {
    throw new RangeError('Поддерживаются целые числа от 0 до 999 999 999');
  }
  if (n === 0) return 'nulla';

  const millions = Math.floor(n / 1_000_000);
  const thousands = Math.floor((n % 1_000_000) / 1000);
  const rest = n % 1000;

  const groups: string[] = [];
  if (millions > 0) groups.push((millions === 1 ? 'egy' : multiplier(millions)) + 'millió');
  if (thousands > 0) groups.push(multiplier(thousands) + 'ezer');
  if (rest > 0) groups.push(below1000(rest));

  // До 2000 включительно — слитно, иначе группы через дефис.
  const separator = n > 2000 ? '-' : '';
  return groups.join(separator);
}

/** Допустимые варианты записи (egyszáz, egyezer — тоже правильно). */
export function acceptedNumberSpellings(n: number): string[] {
  const main = numberToHungarian(n);
  const variants = new Set([main]);
  if (main.startsWith('száz')) variants.add('egy' + main);
  if (main.startsWith('ezer')) variants.add('egy' + main);
  return [...variants];
}

/** Порядковые числительные 1–10 (для дат и этажей). */
export const ORDINALS: Record<number, string> = {
  1: 'első',
  2: 'második',
  3: 'harmadik',
  4: 'negyedik',
  5: 'ötödik',
  6: 'hatodik',
  7: 'hetedik',
  8: 'nyolcadik',
  9: 'kilencedik',
  10: 'tizedik',
};

/**
 * Разбор числа на части для объяснения: 1984 → ezer + kilencszáz + nyolcvan + négy.
 */
export function explainNumber(n: number): string[] {
  const parts: string[] = [];
  const millions = Math.floor(n / 1_000_000);
  const thousands = Math.floor((n % 1_000_000) / 1000);
  const rest = n % 1000;
  if (millions) parts.push(`${millions} млн → ${(millions === 1 ? 'egy' : multiplier(millions)) + 'millió'}`);
  if (thousands) parts.push(`${thousands * 1000} → ${multiplier(thousands) + 'ezer'}`);
  const h = Math.floor(rest / 100);
  const t = Math.floor((rest % 100) / 10);
  const u = rest % 10;
  if (h) parts.push(`${h * 100} → ${h === 1 ? 'száz' : UNITS_MULT[h] + 'száz'}`);
  if (t) parts.push(`${t * 10} → ${u ? TENS_PREFIX[t] + ' (перед единицами)' : TENS_ALONE[t]}`);
  if (u) parts.push(`${u} → ${UNITS[u]}`);
  if (n > 2000 && (millions || thousands) && (rest || (millions && thousands))) {
    parts.push('Число больше 2000 — группы тысяч разделяются дефисом.');
  }
  return parts;
}
