import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, X, Timer, Eye } from 'lucide-react';
import type { Exercise } from '@/content/types';
import { checkAnswer, type CheckResult } from '@/hungarian/check';
import { attachSuffix, SUFFIXES } from '@/hungarian/suffixes';
import { shuffle, type DiffOp } from '@/hungarian/text';
import { useStore } from '@/core/store';
import { speak } from '@/speech/tts';
import { AudioButton, HuKeyboard, insertAtCursor, Md } from '../Hu';
import { AiExplain } from '../AiExplain';
import { SpeakPractice } from '../SpeakPractice';
import { Button, cx, inputClass } from '../ui';

/** Результат упражнения. */
export interface ExerciseOutcome {
  correct: boolean;
  /** false — упражнение не влияет на оценку урока (произношение, пропуск). */
  scored: boolean;
  given: string;
  expected: string;
  /** Говорит ли правильный ответ по-венгерски (для озвучки). */
  expectedHu: boolean;
  diagnostics: string[];
  diff?: DiffOp[];
  steps?: string[];
  verdict?: CheckResult['verdict'];
  errorTags: string[];
}

interface ExProps<T extends Exercise> {
  ex: T;
  answered: boolean;
  onAnswer: (o: ExerciseOutcome) => void;
}

const hasCyrillic = (s: string) => /[а-яё]/i.test(s);

function fromCheck(r: CheckResult, expectedHu: boolean, extra: Partial<ExerciseOutcome> = {}): ExerciseOutcome {
  return {
    correct: r.correct,
    scored: true,
    given: r.given,
    expected: r.expected,
    expectedHu,
    diagnostics: r.diagnostics.map((d) => d.message),
    diff: r.verdict === 'correct' ? undefined : r.diff,
    verdict: r.verdict,
    errorTags: r.errorTags,
    ...extra,
  };
}

/* ───────────── Выбор варианта (choice, listen, qte) ───────────── */

function Options({
  options,
  answer,
  selected,
  hu,
  onSelect,
  disabled,
}: {
  options: string[];
  answer: number;
  selected: number | null;
  hu: boolean;
  onSelect: (i: number) => void;
  disabled: boolean;
}) {
  useEffect(() => {
    if (disabled) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) onSelect(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [disabled, options.length, onSelect]);

  return (
    <div className={cx('grid gap-2.5', options.length > 2 && options.every((o) => o.length < 28) ? 'sm:grid-cols-2' : '')}>
      {options.map((o, i) => {
        const isAnswer = i === answer;
        const isSelected = i === selected;
        return (
          <button
            key={i}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(i)}
            lang={hu && !hasCyrillic(o) ? 'hu' : undefined}
            className={cx(
              'focus-ring flex items-center gap-3 rounded-xl px-4 py-3 text-left text-base font-medium ring-1 transition-all',
              !disabled && 'bg-white ring-slate-200 hover:-translate-y-0.5 hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700',
              disabled && isAnswer && 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-950/50',
              disabled && isSelected && !isAnswer && 'animate-shake bg-rose-50 ring-2 ring-rose-500 dark:bg-rose-950/50',
              disabled && !isAnswer && !isSelected && 'bg-white opacity-60 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800',
            )}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs text-slate-500 dark:bg-slate-800">
              {disabled && isAnswer ? <Check size={14} className="text-emerald-600" /> : disabled && isSelected ? <X size={14} className="text-rose-600" /> : i + 1}
            </span>
            <span>{o}</span>
          </button>
        );
      })}
    </div>
  );
}

function ChoiceEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'choice' }>>) {
  const [sel, setSel] = useState<number | null>(null);
  const autoplay = useStore((s) => s.settings.autoplayAudio);
  useEffect(() => {
    if (ex.hu && autoplay) void speak(ex.hu);
  }, [ex.hu, autoplay]);
  const select = (i: number) => {
    if (answered) return;
    setSel(i);
    const correct = i === ex.answer;
    const huOptions = ex.optionsLang === 'hu';
    if (huOptions && autoplay && !hasCyrillic(ex.options[ex.answer])) void speak(ex.options[ex.answer]);
    onAnswer({ correct, scored: true, given: ex.options[i], expected: ex.options[ex.answer], expectedHu: huOptions && !hasCyrillic(ex.options[ex.answer]), diagnostics: [], errorTags: [] });
  };
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{ex.prompt}</h2>
      {ex.hu && (
        <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800/60">
          <AudioButton text={ex.hu} />
          <span className="text-2xl font-bold" lang="hu">
            {ex.hu}
          </span>
        </div>
      )}
      <Options options={ex.options} answer={ex.answer} selected={sel} hu={ex.optionsLang === 'hu'} onSelect={select} disabled={answered} />
    </div>
  );
}

function ListenEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'listen' }>>) {
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => {
    const t = setTimeout(() => void speak(ex.audio), 250);
    return () => clearTimeout(t);
  }, [ex.audio]);
  const select = (i: number) => {
    if (answered) return;
    setSel(i);
    onAnswer({
      correct: i === ex.answer,
      scored: true,
      given: ex.options[i],
      expected: ex.options[ex.answer],
      expectedHu: ex.optionsLang === 'hu',
      diagnostics: i === ex.answer ? [] : [`Прозвучало: «${ex.audio}».`],
      errorTags: [],
    });
  };
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{ex.prompt ?? 'Что вы услышали?'}</h2>
      <div className="flex items-center justify-center gap-3 py-2">
        <button
          type="button"
          onClick={() => void speak(ex.audio)}
          className="focus-ring flex h-20 w-20 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition hover:bg-brand-700 active:scale-95"
          aria-label="Прослушать"
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M11 5 6 9H2v6h4l5 4V5z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        </button>
        <AudioButton text={ex.audio} slow size={22} className="h-12 w-12 bg-slate-100 dark:bg-slate-800" />
      </div>
      {answered && (
        <p className="text-center text-lg font-semibold" lang="hu">
          {ex.audio}
        </p>
      )}
      <Options options={ex.options} answer={ex.answer} selected={sel} hu={ex.optionsLang === 'hu'} onSelect={select} disabled={answered} />
    </div>
  );
}

function QteEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'qte' }>>) {
  const [sel, setSel] = useState<number | null>(null);
  const [left, setLeft] = useState(ex.seconds);
  const [showRu, setShowRu] = useState(false);
  const order = useMemo(() => shuffle(ex.options.map((_, i) => i)), [ex]);
  const options = order.map((i) => ex.options[i]);
  const answerPos = order.indexOf(ex.answer);
  const done = useRef(false);
  const answerRef = useRef(onAnswer);
  answerRef.current = onAnswer;

  useEffect(() => {
    void speak(ex.line);
  }, [ex.line]);

  useEffect(() => {
    if (answered) return;
    const started = Date.now();
    const t = setInterval(() => {
      const rest = Math.max(0, ex.seconds - (Date.now() - started) / 1000);
      setLeft(rest);
      if (rest <= 0 && !done.current) {
        done.current = true;
        clearInterval(t);
        answerRef.current({
          correct: false,
          scored: true,
          given: '(время вышло)',
          expected: ex.options[ex.answer],
          expectedHu: true,
          diagnostics: ['Время вышло. В живом разговоре важно реагировать быстро — повторите эту ситуацию ещё раз.'],
          errorTags: ['qte'],
        });
      }
    }, 100);
    return () => clearInterval(t);
  }, [answered, ex]);

  const select = (pos: number) => {
    if (answered || done.current) return;
    done.current = true;
    setSel(pos);
    const correct = pos === answerPos;
    onAnswer({ correct, scored: true, given: options[pos], expected: ex.options[ex.answer], expectedHu: true, diagnostics: [], errorTags: [] });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-sm font-bold text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
          <Timer size={16} /> Быстрая реакция
        </span>
        <span className={cx('text-lg font-bold tabular-nums', left < 3 && 'text-rose-600')}>{left.toFixed(1)} с</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div className="h-full bg-rose-500 transition-[width] duration-100 ease-linear" style={{ width: `${(left / ex.seconds) * 100}%` }} />
      </div>
      <p className="text-slate-600 dark:text-slate-300">{ex.situation}</p>
      <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
        <AudioButton text={ex.line} />
        <div>
          <div className="text-lg font-semibold" lang="hu">
            «{ex.line}»
          </div>
          {showRu || answered ? (
            <div className="text-sm text-slate-500">{ex.lineRu}</div>
          ) : (
            <button className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200" onClick={() => setShowRu(true)}>
              <Eye size={14} /> перевод
            </button>
          )}
        </div>
      </div>
      <Options options={options} answer={answerPos} selected={sel} hu onSelect={select} disabled={answered} />
    </div>
  );
}

/* ───────────── Ввод текста (input, dictation, ending) ───────────── */

function TextAnswer({
  lang,
  placeholder,
  disabled,
  onSubmit,
  hint,
}: {
  lang: 'hu' | 'ru';
  placeholder?: string;
  disabled: boolean;
  onSubmit: (v: string) => void;
  hint?: string;
}) {
  const [value, setValue] = useState('');
  const [showHint, setShowHint] = useState(false);
  const hintsEnabled = useStore((s) => s.settings.showHints);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!disabled) ref.current?.focus();
  }, [disabled]);
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (!disabled && value.trim()) onSubmit(value);
      }}
    >
      <input
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        lang={lang}
        placeholder={placeholder ?? (lang === 'hu' ? 'Напишите по-венгерски…' : 'Напишите по-русски…')}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        className={cx(inputClass, 'text-lg')}
      />
      {lang === 'hu' && !disabled && <HuKeyboard onInsert={(ch) => insertAtCursor(ref.current, value, ch, setValue)} />}
      <div className="flex flex-wrap items-center gap-2">
        {!disabled && (
          <Button type="submit" disabled={!value.trim()}>
            Проверить
          </Button>
        )}
        {hintsEnabled && hint && !disabled && (
          <Button variant="ghost" size="sm" onClick={() => setShowHint(true)}>
            Подсказка
          </Button>
        )}
        {showHint && hint && <span className="text-sm text-slate-500">💡 {hint}</span>}
      </div>
    </form>
  );
}

function InputEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'input' }>>) {
  const strict = useStore((s) => s.settings.strictAccents);
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{ex.prompt}</h2>
      {ex.hu && (
        <div className="flex items-center gap-2">
          <AudioButton text={ex.hu} />
          <span className="text-2xl font-bold" lang="hu">
            {ex.hu}
          </span>
        </div>
      )}
      <TextAnswer
        lang={ex.lang}
        placeholder={ex.placeholder}
        hint={ex.hint}
        disabled={answered}
        onSubmit={(v) => onAnswer(fromCheck(checkAnswer(v, ex.answers, { lang: ex.lang, strictAccents: strict }), ex.lang === 'hu'))}
      />
    </div>
  );
}

function DictationEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'dictation' }>>) {
  const strict = useStore((s) => s.settings.strictAccents);
  useEffect(() => {
    const t = setTimeout(() => void speak(ex.audio), 250);
    return () => clearTimeout(t);
  }, [ex.audio]);
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">Напишите, что услышали</h2>
      <div className="flex items-center gap-3">
        <AudioButton text={ex.audio} size={26} className="h-14 w-14 bg-brand-50 dark:bg-brand-900/40" />
        <AudioButton text={ex.audio} slow size={22} className="h-12 w-12 bg-slate-100 dark:bg-slate-800" />
        {ex.ru && <span className="text-slate-500">Подсказка: «{ex.ru}»</span>}
      </div>
      <TextAnswer lang="hu" disabled={answered} onSubmit={(v) => onAnswer(fromCheck(checkAnswer(v, ex.answers, { lang: 'hu', strictAccents: strict }), true))} />
    </div>
  );
}

function EndingEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'ending' }>>) {
  const strict = useStore((s) => s.settings.strictAccents);
  const r = useMemo(() => attachSuffix(ex.word, ex.suffix), [ex.word, ex.suffix]);
  const def = SUFFIXES[ex.suffix];
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{ex.prompt ?? `${def.questionRu} Добавьте окончание ${def.label}`}</h2>
      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800/60">
        <AudioButton text={ex.word} />
        <span className="text-2xl font-bold" lang="hu">
          {ex.word}
        </span>
        <span className="text-slate-500">— {ex.ru}</span>
        <span className="ml-auto rounded-lg bg-brand-100 px-2 py-1 text-sm font-semibold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">+ {def.label}</span>
      </div>
      <TextAnswer
        lang="hu"
        placeholder="Напишите слово с окончанием…"
        disabled={answered}
        onSubmit={(v) => {
          const res = checkAnswer(v, [r.form, ...r.alternatives], { lang: 'hu', strictAccents: strict });
          onAnswer(fromCheck(res, true, { steps: r.steps, errorTags: [...res.errorTags, ...(res.correct ? [] : ['grammar.harmony'])] }));
        }}
      />
    </div>
  );
}

/* ───────────── Сопоставление ───────────── */

function MatchEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'match' }>>) {
  const left = useMemo(() => shuffle(ex.pairs.map((p, i) => ({ i, text: p[0] }))), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((p, i) => ({ i, text: p[1] }))), [ex]);
  const [selL, setSelL] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<number | null>(null);
  const mistakes = useRef<string[]>([]);

  const tryMatch = (l: number, r: number) => {
    if (l === r) {
      const next = new Set(matched).add(l);
      setMatched(next);
      setSelL(null);
      if (next.size === ex.pairs.length) {
        const m = mistakes.current;
        onAnswer({
          correct: m.length === 0,
          scored: true,
          given: m.length ? `ошибок: ${m.length}` : 'все пары верно',
          expected: 'все пары',
          expectedHu: false,
          diagnostics: m.length ? [`Перепутано: ${[...new Set(m)].join('; ')}.`] : [],
          errorTags: [],
        });
      }
    } else {
      mistakes.current.push(`${ex.pairs[l][0]} — это «${ex.pairs[l][1]}»`);
      setWrong(r);
      setTimeout(() => setWrong(null), 500);
      setSelL(null);
    }
  };

  const cell = 'focus-ring w-full rounded-xl px-3 py-2.5 text-left font-medium ring-1 transition-all';
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{ex.prompt ?? 'Соедините пары'}</h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {left.map(({ i, text }) => (
            <button
              key={i}
              type="button"
              disabled={answered || matched.has(i)}
              lang="hu"
              onClick={() => {
                setSelL(i);
                if (!hasCyrillic(text)) void speak(text);
              }}
              className={cx(
                cell,
                matched.has(i)
                  ? 'bg-emerald-50 text-emerald-700 opacity-70 ring-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800'
                  : selL === i
                    ? 'bg-brand-50 ring-2 ring-brand-500 dark:bg-brand-900/40'
                    : 'bg-white ring-slate-200 hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700',
              )}
            >
              {text}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map(({ i, text }) => (
            <button
              key={i}
              type="button"
              disabled={answered || matched.has(i) || selL === null}
              onClick={() => selL !== null && tryMatch(selL, i)}
              className={cx(
                cell,
                matched.has(i)
                  ? 'bg-emerald-50 text-emerald-700 opacity-70 ring-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800'
                  : wrong === i
                    ? 'animate-shake bg-rose-50 ring-2 ring-rose-500 dark:bg-rose-950/40'
                    : 'bg-white ring-slate-200 enabled:hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700',
              )}
            >
              {text}
            </button>
          ))}
        </div>
      </div>
      {!answered && <p className="text-sm text-slate-500">Выберите слово слева, затем перевод справа.</p>}
    </div>
  );
}

/* ───────────── Сборка предложения ───────────── */

function BuildEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'build' }>>) {
  const tiles = useMemo(() => shuffle([...ex.answer.split(/\s+/), ...(ex.distractors ?? [])].map((text, id) => ({ id, text }))), [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  const byId = (id: number) => tiles.find((t) => t.id === id)!;
  const sentence = picked.map((id) => byId(id).text).join(' ');
  return (
    <div className="space-y-5">
      <div>
        <div className="text-sm font-medium text-slate-500">Составьте предложение по-венгерски</div>
        <h2 className="text-xl font-semibold">«{ex.prompt}»</h2>
      </div>
      <div className="flex min-h-16 flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-3 dark:border-slate-700">
        {picked.length === 0 && <span className="text-sm text-slate-400">Нажимайте на слова ниже</span>}
        {picked.map((id) => (
          <button
            key={id}
            type="button"
            disabled={answered}
            onClick={() => setPicked((p) => p.filter((x) => x !== id))}
            className="focus-ring rounded-lg bg-brand-600 px-3 py-1.5 font-medium text-white shadow-sm"
            lang="hu"
          >
            {byId(id).text}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {tiles.map((t) => (
          <button
            key={t.id}
            type="button"
            disabled={answered || picked.includes(t.id)}
            onClick={() => setPicked((p) => [...p, t.id])}
            className="focus-ring rounded-lg bg-white px-3 py-1.5 font-medium ring-1 ring-slate-300 transition hover:ring-brand-400 disabled:opacity-30 dark:bg-slate-900 dark:ring-slate-700"
            lang="hu"
          >
            {t.text}
          </button>
        ))}
      </div>
      {!answered && (
        <div className="flex gap-2">
          <Button disabled={picked.length === 0} onClick={() => onAnswer(fromCheck(checkAnswer(sentence, [ex.answer, ...(ex.alternatives ?? [])], { lang: 'hu', strictAccents: true }), true))}>
            Проверить
          </Button>
          {picked.length > 0 && (
            <Button variant="ghost" onClick={() => setPicked([])}>
              Очистить
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

/* ───────────── Произношение ───────────── */

function SpeakEx({ ex, answered, onAnswer }: ExProps<Extract<Exercise, { type: 'speak' }>>) {
  const [tries, setTries] = useState(0);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Произнесите вслух</h2>
      <SpeakPractice
        text={ex.text}
        ru={ex.ru}
        onResult={(r) => {
          setTries((t) => t + 1);
          if (answered) return;
          if (r === null) {
            onAnswer({ correct: true, scored: false, given: '', expected: ex.text, expectedHu: true, diagnostics: [], errorTags: [] });
          } else if (r.score >= 70 || tries >= 1) {
            onAnswer({
              correct: r.score >= 70,
              scored: false,
              given: r.heard,
              expected: ex.text,
              expectedHu: true,
              diagnostics: r.score >= 70 ? [] : r.diagnostics.map((d) => d.message),
              errorTags: r.score >= 70 ? [] : ['speaking'],
            });
          }
        }}
      />
      {!answered && (
        <div className="text-center">
          <button
            className="text-sm text-slate-500 underline-offset-2 hover:underline"
            onClick={() => onAnswer({ correct: true, scored: false, given: '', expected: ex.text, expectedHu: true, diagnostics: [], errorTags: [] })}
          >
            Сейчас не могу говорить — пропустить
          </button>
        </div>
      )}
    </div>
  );
}

/* ───────────── Обратная связь ───────────── */

function DiffView({ diff }: { diff: DiffOp[] }) {
  return (
    <span className="font-mono text-base" lang="hu">
      {diff.map((d, i) => (
        <span
          key={i}
          className={cx(
            d.op === 'missing' && 'rounded bg-emerald-200 px-0.5 text-emerald-900 dark:bg-emerald-800 dark:text-emerald-100',
            d.op === 'extra' && 'rounded bg-rose-200 px-0.5 text-rose-900 line-through dark:bg-rose-800 dark:text-rose-100',
          )}
        >
          {d.text}
        </span>
      ))}
    </span>
  );
}

export function Feedback({ ex, outcome, onContinue, continueLabel = 'Продолжить' }: { ex: Exercise; outcome: ExerciseOutcome; onContinue: () => void; continueLabel?: string }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
  }, []);
  const ok = outcome.correct;
  const accentOnly = ok && outcome.verdict === 'accent';
  const title = !outcome.scored && ex.type === 'speak' ? (ok ? 'Отлично звучит!' : 'Продолжайте тренироваться') : ok ? (accentOnly ? 'Засчитано, но проверьте диакритику' : 'Верно!') : outcome.verdict === 'accent' ? 'Почти! Ошибка в долготе или качестве гласной' : outcome.verdict === 'typo' ? 'Почти! Опечатка' : 'Неверно';
  const showExpected = !ok || accentOnly || outcome.verdict === 'accent';
  const promptText = 'prompt' in ex && typeof ex.prompt === 'string' ? ex.prompt : ex.type === 'dictation' ? `Диктант: «${ex.audio}»` : ex.type === 'qte' ? ex.situation : ex.type === 'speak' ? ex.text : '';

  return (
    <div
      className={cx(
        'animate-pop space-y-3 rounded-2xl p-4 ring-1',
        ok ? 'bg-emerald-50 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900' : 'bg-rose-50 ring-rose-200 dark:bg-rose-950/40 dark:ring-rose-900',
      )}
      role="status"
    >
      <div className={cx('flex items-center gap-2 text-lg font-bold', ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300')}>
        {ok ? <Check size={22} /> : <X size={22} />}
        {title}
      </div>

      {showExpected && outcome.expected && ex.type !== 'match' && (
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-600 dark:text-slate-300">Правильно:</span>
            <span className="text-lg font-semibold" lang={outcome.expectedHu ? 'hu' : undefined}>
              {outcome.expected}
            </span>
            {outcome.expectedHu && <AudioButton text={outcome.expected} />}
          </div>
          {outcome.diff && outcome.given && outcome.diff.length > 1 && (
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Ваш ответ с исправлениями: <DiffView diff={outcome.diff} />
            </div>
          )}
        </div>
      )}

      {outcome.diagnostics.length > 0 && (
        <ul className="ml-5 list-disc space-y-1 text-[15px]">
          {outcome.diagnostics.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      )}

      {outcome.steps && outcome.steps.length > 0 && (
        <div className="rounded-xl bg-white/70 p-3 text-[15px] dark:bg-slate-900/50">
          <div className="mb-1 text-sm font-semibold text-slate-600 dark:text-slate-300">Как образуется форма:</div>
          <ol className="ml-5 list-decimal space-y-0.5">
            {outcome.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}

      {ex.explanation && (
        <div className="text-[15px] text-slate-700 dark:text-slate-200">
          <Md text={ex.explanation} />
        </div>
      )}

      {!ok && outcome.scored && (
        <AiExplain
          ctx={{
            task: promptText,
            expected: outcome.expected,
            given: outcome.given,
            diagnostics: outcome.diagnostics,
            explanation: ex.explanation,
          }}
        />
      )}

      <Button ref={btn} block size="lg" variant={ok ? 'success' : 'danger'} onClick={onContinue}>
        {continueLabel}
      </Button>
    </div>
  );
}

/* ───────────── Диспетчер ───────────── */

export function ExerciseBody({ ex, answered, onAnswer }: ExProps<Exercise>) {
  switch (ex.type) {
    case 'choice':
      return <ChoiceEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'listen':
      return <ListenEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'qte':
      return <QteEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'input':
      return <InputEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'dictation':
      return <DictationEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'ending':
      return <EndingEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'match':
      return <MatchEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'build':
      return <BuildEx ex={ex} answered={answered} onAnswer={onAnswer} />;
    case 'speak':
      return <SpeakEx ex={ex} answered={answered} onAnswer={onAnswer} />;
  }
}

/**
 * Упражнение целиком: задание → проверка → обратная связь → «Продолжить».
 * Ответ записывается в статистику навыков; `onComplete` получает итог.
 */
export function ExerciseView({ ex, source, onComplete, continueLabel, xpForCorrect = 2 }: { ex: Exercise; source: string; onComplete: (o: ExerciseOutcome) => void; continueLabel?: string; xpForCorrect?: number }) {
  const [outcome, setOutcome] = useState<ExerciseOutcome | null>(null);
  const recordAnswer = useStore((s) => s.recordAnswer);

  const handleAnswer = (o: ExerciseOutcome) => {
    if (outcome) return;
    setOutcome(o);
    if (o.scored || ex.type === 'speak') {
      const promptText = 'prompt' in ex && typeof ex.prompt === 'string' ? ex.prompt : ex.type === 'dictation' ? 'Диктант' : ex.type === 'qte' ? ex.situation : ex.type === 'speak' ? `Произнести: ${ex.text}` : '';
      recordAnswer({
        source,
        tags: [...new Set([...ex.tags, ...(o.correct ? [] : o.errorTags)])],
        correct: o.correct,
        prompt: promptText,
        given: o.given,
        expected: o.expected,
        note: o.diagnostics[0],
        xp: o.scored ? xpForCorrect : 0,
      });
    }
  };

  return (
    <div className="space-y-6">
      <ExerciseBody ex={ex} answered={!!outcome} onAnswer={handleAnswer} />
      {outcome && <Feedback ex={ex} outcome={outcome} onContinue={() => onComplete(outcome)} continueLabel={continueLabel} />}
    </div>
  );
}
