/**
 * Проверка ответов с диагностикой ошибок.
 *
 * Не просто «верно/неверно»: модуль определяет тип ошибки и объясняет её по-русски:
 *  - долгота гласных (a/á, o/ó, ö/ő...) — меняет смысл слова (kar/kár);
 *  - перепутанные гласные ö/o, ü/u;
 *  - диграфы (sz/s, cs/c, zs/z, gy/g, ny/n, ty/t, ly/j);
 *  - двойные согласные (megy/meggy);
 *  - порядок слов, пропущенные и лишние слова;
 *  - опечатки.
 */
import {
  charDiff,
  levenshtein,
  LONG_TO_SHORT,
  normalizeHu,
  normalizeRu,
  stripDiacritics,
  type DiffOp,
} from './text';

export type Verdict = 'correct' | 'accent' | 'typo' | 'wrong';

export interface Diagnostic {
  kind:
    | 'vowel-length'
    | 'vowel-quality'
    | 'digraph'
    | 'double-consonant'
    | 'word-order'
    | 'missing-word'
    | 'extra-word'
    | 'typo'
    | 'other';
  message: string;
}

export interface CheckResult {
  correct: boolean;
  verdict: Verdict;
  /** Ближайший правильный вариант (в исходном написании). */
  expected: string;
  given: string;
  diagnostics: Diagnostic[];
  diff: DiffOp[];
  /** Теги навыков, в которых допущена ошибка (для статистики). */
  errorTags: string[];
}

const VOWEL_NAMES: Record<string, string> = {
  a: 'краткое a (звук между «а» и «о»)',
  á: 'долгое á (открытое «аа»)',
  e: 'краткое e (открытое «э»)',
  é: 'долгое é (узкое «ээ»)',
  i: 'краткое i',
  í: 'долгое í',
  o: 'краткое o',
  ó: 'долгое ó',
  ö: 'краткое ö',
  ő: 'долгое ő',
  u: 'краткое u',
  ú: 'долгое ú',
  ü: 'краткое ü',
  ű: 'долгое ű',
};

function describeVowelMismatch(given: string, expected: string): Diagnostic {
  const gShort = LONG_TO_SHORT[given] ?? given;
  const eShort = LONG_TO_SHORT[expected] ?? expected;
  if (gShort === eShort) {
    const expectedLong = expected in LONG_TO_SHORT;
    return {
      kind: 'vowel-length',
      message: expectedLong
        ? `Нужна долгая гласная «${expected}», а не «${given}». Долгота в венгерском — это другая буква и может менять смысл (kar «рука» — kár «жаль»).`
        : `Нужна краткая гласная «${expected}», а не долгая «${given}». ${VOWEL_NAMES[expected] ?? ''}.`,
    };
  }
  return {
    kind: 'vowel-quality',
    message: `Гласная «${given}» вместо «${expected}». Это разные звуки: ${VOWEL_NAMES[given] ?? given} и ${VOWEL_NAMES[expected] ?? expected}.`,
  };
}

/** Диагностика ошибок в диакритике при совпадении «голых» букв. */
function diagnoseAccents(given: string, expected: string): Diagnostic[] {
  const G = [...given];
  const E = [...expected];
  const out: Diagnostic[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < Math.min(G.length, E.length); i++) {
    if (G[i] !== E[i]) {
      const key = `${G[i]}>${E[i]}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(describeVowelMismatch(G[i], E[i]));
    }
  }
  return out;
}

const DIGRAPH_CONFUSIONS: { wrong: RegExp; right: string; message: string }[] = [
  { wrong: /s/, right: 'sz', message: 'В венгерском «sz» читается как русское «с», а одиночное «s» — как «ш». Перепутать их — значит сказать другое слово.' },
  { wrong: /sz/, right: 's', message: 'Одиночная «s» читается как «ш» (sör — «шёр», пиво), а «sz» — как «с».' },
  { wrong: /c/, right: 'cs', message: '«cs» читается как «ч», а одиночная «c» — как «ц».' },
  { wrong: /cs/, right: 'c', message: '«c» читается как «ц», а «cs» — как «ч».' },
  { wrong: /z/, right: 'zs', message: '«zs» читается как «ж», а «z» — как «з».' },
  { wrong: /g/, right: 'gy', message: '«gy» — один мягкий звук (как «дь» в «дядя»), а не «г».' },
  { wrong: /n/, right: 'ny', message: '«ny» — мягкий звук «нь», пишется двумя буквами.' },
  { wrong: /t/, right: 'ty', message: '«ty» — мягкий звук «ть», пишется двумя буквами.' },
  { wrong: /j/, right: 'ly', message: 'Звук «й» здесь пишется как «ly» — это историческое написание, произносится так же, как j.' },
  { wrong: /ly/, right: 'j', message: 'Здесь звук «й» пишется буквой «j», а не «ly». Написание нужно запоминать вместе со словом.' },
];

function diagnoseWord(given: string, expected: string): Diagnostic[] {
  const out: Diagnostic[] = [];
  if (given === expected) return out;

  // Диграфы: пытаемся заменить фрагмент и получить правильное слово.
  for (const c of DIGRAPH_CONFUSIONS) {
    const re = new RegExp(c.wrong.source, 'g');
    let m: RegExpExecArray | null;
    while ((m = re.exec(given))) {
      const candidate = given.slice(0, m.index) + c.right + given.slice(m.index + m[0].length);
      if (candidate === expected || stripDiacritics(candidate) === stripDiacritics(expected)) {
        out.push({ kind: 'digraph', message: c.message });
        return out;
      }
    }
  }

  // Двойные согласные.
  const collapse = (s: string) => s.replace(/([bcdfghjklmnprstvz])\1/g, '$1').replace(/(ssz|ccs|zzs|ggy|nny|tty|lly)/g, (d) => d.slice(1));
  if (collapse(given) === collapse(expected)) {
    out.push({
      kind: 'double-consonant',
      message:
        'Ошибка в долготе согласного. Двойная согласная произносится дольше и меняет смысл: megy «идёт» — meggy «вишня», hal «рыба» — hall «слышит».',
    });
    return out;
  }
  return out;
}

export interface CheckOptions {
  lang: 'hu' | 'ru';
  /** Строгая проверка диакритики (по умолчанию — да). */
  strictAccents?: boolean;
}

function bestMatch(givenN: string, accepted: string[], norm: (s: string) => string): { exp: string; expN: string } {
  let best = { exp: accepted[0], expN: norm(accepted[0]), d: Infinity };
  for (const a of accepted) {
    const n = norm(a);
    const d = levenshtein(givenN, n);
    if (d < best.d) best = { exp: a, expN: n, d };
  }
  return best;
}

export function checkAnswer(givenRaw: string, accepted: string[], opts: CheckOptions): CheckResult {
  const strict = opts.strictAccents ?? true;
  const norm = opts.lang === 'hu' ? normalizeHu : normalizeRu;
  const given = norm(givenRaw);

  for (const a of accepted) {
    if (norm(a) === given) {
      return { correct: true, verdict: 'correct', expected: a, given: givenRaw, diagnostics: [], diff: [{ op: 'same', text: given }], errorTags: [] };
    }
  }

  const { exp, expN } = bestMatch(given, accepted, norm);
  const diff = charDiff(given, expN);
  const diagnostics: Diagnostic[] = [];
  const errorTags: string[] = [];

  if (given.length === 0) {
    return { correct: false, verdict: 'wrong', expected: exp, given: givenRaw, diagnostics: [{ kind: 'other', message: 'Ответ пустой.' }], diff, errorTags };
  }

  if (opts.lang === 'hu') {
    // 1. Совпадение без диакритики → ошибка в долготе/качестве гласных.
    if (stripDiacritics(given) === stripDiacritics(expN) && [...given].length === [...expN].length) {
      const d = diagnoseAccents(given, expN);
      diagnostics.push(...d);
      if (d.some((x) => x.kind === 'vowel-length')) errorTags.push('pron.vowel-length');
      if (d.some((x) => x.kind === 'vowel-quality')) errorTags.push('pron.vowel-quality');
      return { correct: !strict, verdict: 'accent', expected: exp, given: givenRaw, diagnostics, diff, errorTags };
    }

    // 2. Пословный анализ.
    const gw = given.split(' ');
    const ew = expN.split(' ');
    const sorted = (a: string[]) => [...a].sort().join(' ');
    if (gw.length === ew.length && sorted(gw) === sorted(ew)) {
      diagnostics.push({
        kind: 'word-order',
        message:
          'Все слова верные, но порядок другой. В венгерском порядок слов гибкий, но перед глаголом стоит то, что выделяется по смыслу (фокус). Сравните с правильным вариантом.',
      });
      errorTags.push('grammar.word-order');
      return { correct: false, verdict: 'wrong', expected: exp, given: givenRaw, diagnostics, diff, errorTags };
    }

    if (gw.length === ew.length) {
      for (let i = 0; i < gw.length; i++) {
        if (gw[i] === ew[i]) continue;
        if (stripDiacritics(gw[i]) === stripDiacritics(ew[i]) && [...gw[i]].length === [...ew[i]].length) {
          const d = diagnoseAccents(gw[i], ew[i]);
          diagnostics.push(...d.map((x) => ({ ...x, message: `«${gw[i]}» → «${ew[i]}»: ${x.message}` })));
          if (d.some((x) => x.kind === 'vowel-length')) errorTags.push('pron.vowel-length');
        } else {
          const d = diagnoseWord(gw[i], ew[i]);
          diagnostics.push(...d.map((x) => ({ ...x, message: `«${gw[i]}» → «${ew[i]}»: ${x.message}` })));
          if (d.some((x) => x.kind === 'digraph')) errorTags.push('spelling.digraph');
          if (d.some((x) => x.kind === 'double-consonant')) errorTags.push('spelling.double-consonant');
        }
      }
    } else {
      const missing = ew.filter((w) => !gw.includes(w));
      const extra = gw.filter((w) => !ew.includes(w));
      if (missing.length) diagnostics.push({ kind: 'missing-word', message: `Не хватает: ${missing.map((w) => `«${w}»`).join(', ')}.` });
      if (extra.length) diagnostics.push({ kind: 'extra-word', message: `Лишнее: ${extra.map((w) => `«${w}»`).join(', ')}.` });
    }
  } else {
    const gw = given.split(' ');
    const ew = expN.split(' ');
    const missing = ew.filter((w) => !gw.includes(w));
    if (missing.length && missing.length < ew.length) {
      diagnostics.push({ kind: 'missing-word', message: `Не хватает: ${missing.map((w) => `«${w}»`).join(', ')}.` });
    }
  }

  // 3. Опечатка: очень близко к правильному ответу.
  const dist = levenshtein(given, expN);
  const len = [...expN].length;
  if (diagnostics.length === 0 && dist === 1 && len >= 5) {
    diagnostics.push({ kind: 'typo', message: 'Похоже на опечатку: отличается одна буква. В венгерском одна буква может изменить смысл, поэтому ответ не засчитан.' });
    errorTags.push('spelling.typo');
    return { correct: false, verdict: 'typo', expected: exp, given: givenRaw, diagnostics, diff, errorTags };
  }

  return { correct: false, verdict: 'wrong', expected: exp, given: givenRaw, diagnostics, diff, errorTags };
}

/** Проверка выбора варианта (для единообразия интерфейса). */
export function checkChoice(selected: number, answer: number, options: string[]): CheckResult {
  const correct = selected === answer;
  return {
    correct,
    verdict: correct ? 'correct' : 'wrong',
    expected: options[answer],
    given: options[selected] ?? '',
    diagnostics: [],
    diff: [],
    errorTags: [],
  };
}
