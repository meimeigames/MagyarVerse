import { useMemo, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useStore } from '@/core/store';
import { skillAccuracy } from '@/core/skills';
import { attachSuffix, SUFFIXES, type SuffixId, type SuffixResult } from '@/hungarian/suffixes';
import { checkAnswer } from '@/hungarian/check';
import { pickRandom } from '@/hungarian/text';
import { speak } from '@/speech/tts';
import { AudioButton, Hu, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Button, Card, PageHeader, ProgressBar, Segmented, cx, inputClass } from '@/components/ui';
import { NOUNS, HARMONY_CAT_LABELS, harmonyCategory, canBuild, weightedPick, type HarmonyCat } from './pool';

const SUFFIX_POOL: SuffixId[] = ['ban', 'ba', 'bol', 'on', 'ra', 'rol', 'nal', 'hoz', 'tol', 'nak', 'val'];
const CATS = Object.keys(HARMONY_CAT_LABELS) as HarmonyCat[];

interface Q {
  word: string;
  ru: string;
  suffix: SuffixId;
  cat: HarmonyCat;
  r: SuffixResult;
  accepted: string[];
}

export default function HarmonyTrainer() {
  const skills = useStore((s) => s.skills);
  const recordAnswer = useStore((s) => s.recordAnswer);
  const strict = useStore((s) => s.settings.strictAccents);
  const [mode, setMode] = useState<'choice' | 'type'>('choice');
  const cache = useRef(new Map<SuffixId, Map<HarmonyCat, typeof NOUNS>>());
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0 });

  const byCat = (suffix: SuffixId) => {
    let m = cache.current.get(suffix);
    if (!m) {
      m = new Map();
      for (const w of NOUNS) {
        if (!canBuild(w.hu, suffix)) continue;
        // После гласной -on/-en/-ön превращается в -n — выбор варианта не имеет смысла.
        if (suffix === 'on' && /[aáeéiíoóöőuúüű]$/.test(w.hu)) continue;
        const c = harmonyCategory(w.hu, suffix);
        m.set(c, [...(m.get(c) ?? []), w]);
      }
      cache.current.set(suffix, m);
    }
    return m;
  };

  const make = (): Q => {
    const skillsNow = useStore.getState().skills;
    const suffix = pickRandom(SUFFIX_POOL);
    const m = byCat(suffix);
    const cats = CATS.filter((c) => (m.get(c)?.length ?? 0) > 0);
    // Адаптивность: категории с низкой точностью выпадают чаще.
    const cat = weightedPick(cats, (c) => {
      const st = skillsNow[`harmony.${c}`];
      return st && st.total >= 2 ? 1 + 5 * (1 - skillAccuracy(st)) : 2.5;
    });
    const w = pickRandom(m.get(cat)!);
    const r = attachSuffix(w.hu, suffix);
    const def = SUFFIXES[suffix];
    const accepted = [r.variant];
    if (r.harmony.alternative) accepted.push(r.harmony.alternative === 'back' ? def.back : def.front);
    return { word: w.hu, ru: w.ru, suffix, cat, r, accepted };
  };

  const [q, setQ] = useState<Q>(make);
  const [answer, setAnswer] = useState<{ given: string; correct: boolean; diag: string[] } | null>(null);
  const [typed, setTyped] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const def = SUFFIXES[q.suffix];

  const submit = (given: string, correct: boolean, diag: string[] = []) => {
    setAnswer({ given, correct, diag });
    setStats((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1, streak: correct ? s.streak + 1 : 0 }));
    recordAnswer({
      source: 'harmony-trainer',
      tags: ['grammar.harmony', `harmony.${q.cat}`],
      correct,
      prompt: `${q.word} + ${def.label}`,
      given,
      expected: q.r.form,
      note: q.r.steps[0],
      xp: 1,
    });
    void speak(q.r.form);
  };

  const next = () => {
    setAnswer(null);
    setTyped('');
    setQ(make());
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const catStats = useMemo(
    () =>
      CATS.map((c) => {
        const st = skills[`harmony.${c}`];
        return { c, acc: st ? skillAccuracy(st) : null, total: st?.total ?? 0 };
      }),
    [skills],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        back="/grammar"
        title="Гармония гласных"
        subtitle="Окончание подстраивается под гласные слова. Тренажёр подбирает слова из словаря и чаще показывает те типы слов, в которых вы ошибаетесь."
        actions={
          <Segmented
            value={mode}
            onChange={(m) => {
              setMode(m);
              setAnswer(null);
              setTyped('');
            }}
            options={[
              { value: 'choice', label: 'Выбор окончания' },
              { value: 'type', label: 'Написать форму' },
            ]}
          />
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <Card className="space-y-5">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>
              {def.questionRu} <span className="text-slate-400">({def.meaning})</span>
            </span>
            <span className="tabular-nums">
              {stats.correct}/{stats.total} {stats.streak >= 3 && `· серия ${stats.streak} 🔥`}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1 py-2 text-center">
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold" lang="hu">
                {q.word}
              </span>
              <AudioButton text={q.word} />
            </div>
            <div className="text-slate-500">{q.ru}</div>
            <div className="mt-2 rounded-lg bg-brand-100 px-3 py-1 font-semibold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">+ {def.label}</div>
          </div>

          {mode === 'choice' ? (
            <div className={cx('grid gap-2', q.r.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2')}>
              {q.r.options.map((o) => {
                const isOk = q.accepted.includes(o);
                const chosen = answer?.given === o;
                return (
                  <button
                    key={o}
                    disabled={!!answer}
                    onClick={() => submit(o, isOk)}
                    className={cx(
                      'focus-ring rounded-xl py-4 text-2xl font-bold ring-1 transition',
                      !answer && 'bg-white ring-slate-200 hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700',
                      answer && isOk && 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-950/50',
                      answer && chosen && !isOk && 'animate-shake bg-rose-50 ring-2 ring-rose-500 dark:bg-rose-950/50',
                      answer && !isOk && !chosen && 'opacity-50 ring-slate-200 dark:ring-slate-800',
                    )}
                    lang="hu"
                  >
                    -{o}
                  </button>
                );
              })}
            </div>
          ) : (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (answer || !typed.trim()) return;
                const res = checkAnswer(typed, [q.r.form, ...q.r.alternatives], { lang: 'hu', strictAccents: strict });
                submit(typed, res.correct, res.diagnostics.map((d) => d.message));
              }}
            >
              <input
                ref={inputRef}
                autoFocus
                value={typed}
                disabled={!!answer}
                onChange={(e) => setTyped(e.target.value)}
                className={cx(inputClass, 'text-center text-xl')}
                placeholder={`${q.word}…`}
                lang="hu"
                autoComplete="off"
                spellCheck={false}
                autoCapitalize="off"
              />
              {!answer && (
                <>
                  <HuKeyboard onInsert={(ch) => insertAtCursor(inputRef.current, typed, ch, setTyped)} className="justify-center" />
                  <Button type="submit" block disabled={!typed.trim()}>
                    Проверить
                  </Button>
                </>
              )}
            </form>
          )}

          {answer && (
            <div
              className={cx(
                'animate-pop space-y-3 rounded-2xl p-4 ring-1',
                answer.correct ? 'bg-emerald-50 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900' : 'bg-rose-50 ring-rose-200 dark:bg-rose-950/40 dark:ring-rose-900',
              )}
            >
              <div className={cx('flex items-center gap-2 text-lg font-bold', answer.correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300')}>
                {answer.correct ? <Check /> : <X />}
                <Hu>{q.r.form}</Hu>
                {q.r.alternatives.length > 0 && <span className="text-base font-normal text-slate-500">(также: {q.r.alternatives.join(', ')})</span>}
              </div>
              {answer.diag.length > 0 && (
                <ul className="ml-5 list-disc text-sm">
                  {answer.diag.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              )}
              <ol className="ml-5 list-decimal space-y-0.5 text-[15px]">
                {q.r.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <div className="text-sm text-slate-500">
                Пример: <Hu>{def.example.hu}</Hu> — {def.example.ru}
              </div>
              <Button block onClick={next} autoFocus variant={answer.correct ? 'success' : 'primary'}>
                Дальше
              </Button>
            </div>
          )}
        </Card>

        <Card className="h-fit space-y-3">
          <h2 className="font-semibold">Ваши результаты по типам слов</h2>
          {catStats.map(({ c, acc, total }) => (
            <div key={c}>
              <div className="flex justify-between gap-2 text-xs">
                <span className="text-slate-600 dark:text-slate-300">{HARMONY_CAT_LABELS[c]}</span>
                <span className="shrink-0 text-slate-500 tabular-nums">{acc === null ? '—' : `${Math.round(acc * 100)}%`}</span>
              </div>
              <ProgressBar value={acc ?? 0} className="mt-1 h-1.5" color={acc === null ? 'bg-slate-300' : acc < 0.6 ? 'bg-rose-500' : acc < 0.85 ? 'bg-amber-500' : 'bg-emerald-500'} />
              {total > 0 && <div className="text-[11px] text-slate-400">ответов: {total}</div>}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
