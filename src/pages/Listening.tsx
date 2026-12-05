import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, X, Gauge } from 'lucide-react';
import { DICTIONARY } from '@/content/dictionary';
import type { CefrLevel, WordEntry } from '@/content/types';
import { useStore } from '@/core/store';
import { checkAnswer, type CheckResult } from '@/hungarian/check';
import { pickRandom, shuffle } from '@/hungarian/text';
import { speak } from '@/speech/tts';
import { AudioButton, Hu, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Button, Card, PageHeader, Segmented, Toggle, cx, inputClass } from '@/components/ui';

type Mode = 'words' | 'phrases' | 'dictation';
const SPEEDS = [0.7, 0.85, 1, 1.15, 1.3];
const SPEED_LABELS = ['очень медленно', 'медленно', 'обычно', 'быстро', 'очень быстро'];
const LEVEL_SETS: Record<string, CefrLevel[]> = { A: ['A0', 'A1'], A2: ['A0', 'A1', 'A2'], B: ['A0', 'A1', 'A2', 'B1', 'B2'] };

interface Q {
  audio: string;
  ru: string;
  options?: string[];
  answer?: number;
}

export default function Listening() {
  const recordAnswer = useStore((s) => s.recordAnswer);
  const strict = useStore((s) => s.settings.strictAccents);
  const [mode, setMode] = useState<Mode>('words');
  const [lvl, setLvl] = useState<'A' | 'A2' | 'B'>('A');
  const [speedIdx, setSpeedIdx] = useState(1);
  const [auto, setAuto] = useState(true);
  const streak = useRef({ ok: 0, bad: 0 });

  const pools = useMemo(() => {
    const levels = LEVEL_SETS[lvl];
    const words = DICTIONARY.filter((w) => levels.includes(w.level) && w.hu.length < 25);
    const phrases = DICTIONARY.filter((w): w is WordEntry & { example: NonNullable<WordEntry['example']> } => !!w.example && levels.includes(w.level));
    return { words, phrases };
  }, [lvl]);

  const make = (): Q => {
    if (mode === 'words') {
      const target = pickRandom(pools.words);
      const distract = shuffle(pools.words.filter((w) => w.ru !== target.ru && w.pos === target.pos)).slice(0, 3);
      const opts = shuffle([target, ...distract]);
      return { audio: target.hu, ru: target.ru, options: opts.map((o) => o.ru), answer: opts.indexOf(target) };
    }
    const target = pickRandom(pools.phrases);
    if (mode === 'phrases') {
      const distract = shuffle(pools.phrases.filter((w) => w.example.ru !== target.example.ru)).slice(0, 3);
      const opts = shuffle([target, ...distract]);
      return { audio: target.example.hu, ru: target.example.ru, options: opts.map((o) => o.example.ru), answer: opts.indexOf(target) };
    }
    return { audio: target.example.hu, ru: target.example.ru };
  };

  const [q, setQ] = useState<Q>(make);
  const [chosen, setChosen] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [check, setCheck] = useState<CheckResult | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const rate = SPEEDS[speedIdx];
  const answered = chosen !== null || check !== null;

  useEffect(() => {
    setQ(make());
    setChosen(null);
    setCheck(null);
    setTyped('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, lvl]);

  useEffect(() => {
    const t = setTimeout(() => void speak(q.audio, { rate }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const register = (correct: boolean, given: string, expected: string) => {
    setStats((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    recordAnswer({ source: 'listening', tags: ['listening'], correct, prompt: `Аудирование: ${q.audio}`, given, expected, xp: mode === 'dictation' ? 3 : 1 });
    if (correct) {
      streak.current = { ok: streak.current.ok + 1, bad: 0 };
      if (auto && streak.current.ok >= 5 && speedIdx < SPEEDS.length - 1) {
        setSpeedIdx((i) => i + 1);
        streak.current.ok = 0;
      }
    } else {
      streak.current = { ok: 0, bad: streak.current.bad + 1 };
      if (auto && streak.current.bad >= 2 && speedIdx > 0) {
        setSpeedIdx((i) => i - 1);
        streak.current.bad = 0;
      }
    }
  };

  const next = () => {
    setQ(make());
    setChosen(null);
    setCheck(null);
    setTyped('');
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Аудирование"
        subtitle="Слушайте настоящие венгерские слова и фразы из словаря. В автоматическом режиме скорость растёт после 5 правильных ответов подряд."
        actions={
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: 'words', label: 'Слова' },
              { value: 'phrases', label: 'Фразы' },
              { value: 'dictation', label: 'Диктант' },
            ]}
          />
        }
      />
      <div className="flex flex-wrap items-center gap-3">
        <Segmented
          value={lvl}
          onChange={setLvl}
          options={[
            { value: 'A', label: 'A0–A1' },
            { value: 'A2', label: 'до A2' },
            { value: 'B', label: 'до B2' },
          ]}
        />
        <div className="flex items-center gap-2 text-sm">
          <Gauge size={18} className="text-brand-600" />
          <input type="range" min={0} max={SPEEDS.length - 1} value={speedIdx} onChange={(e) => setSpeedIdx(Number(e.target.value))} aria-label="Скорость речи" className="accent-brand-600" />
          <span className="w-28 text-slate-600 dark:text-slate-300">{SPEED_LABELS[speedIdx]}</span>
        </div>
        <div className="w-56">
          <Toggle checked={auto} onChange={setAuto} label="Автоскорость" />
        </div>
      </div>

      <Card className="mx-auto max-w-2xl space-y-5">
        <div className="text-right text-sm text-slate-500 tabular-nums">
          {stats.correct}/{stats.total}
        </div>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => void speak(q.audio, { rate })}
            className="focus-ring flex h-20 w-20 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg hover:bg-brand-700 active:scale-95"
            aria-label="Прослушать ещё раз"
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M11 5 6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          </button>
          <AudioButton text={q.audio} slow size={22} className="h-12 w-12 self-center bg-slate-100 dark:bg-slate-800" />
        </div>

        {q.options ? (
          <div className="grid gap-2">
            {q.options.map((o, i) => (
              <button
                key={i}
                disabled={answered}
                onClick={() => {
                  setChosen(i);
                  register(i === q.answer, o, q.options![q.answer!]);
                }}
                className={cx(
                  'focus-ring rounded-xl px-4 py-3 text-left font-medium ring-1 transition',
                  !answered && 'bg-white ring-slate-200 hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700',
                  answered && i === q.answer && 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-950/50',
                  answered && i === chosen && i !== q.answer && 'bg-rose-50 ring-2 ring-rose-500 dark:bg-rose-950/50',
                  answered && i !== q.answer && i !== chosen && 'opacity-50 ring-slate-200 dark:ring-slate-800',
                )}
              >
                {o}
              </button>
            ))}
          </div>
        ) : (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (answered || !typed.trim()) return;
              const r = checkAnswer(typed, [q.audio], { lang: 'hu', strictAccents: strict });
              setCheck(r);
              register(r.correct, typed, q.audio);
            }}
          >
            <input ref={inputRef} autoFocus value={typed} disabled={answered} onChange={(e) => setTyped(e.target.value)} className={inputClass} placeholder="Напишите услышанное…" lang="hu" autoComplete="off" spellCheck={false} autoCapitalize="off" />
            {!answered && (
              <>
                <HuKeyboard onInsert={(ch) => insertAtCursor(inputRef.current, typed, ch, setTyped)} />
                <Button type="submit" block disabled={!typed.trim()}>
                  Проверить
                </Button>
              </>
            )}
          </form>
        )}

        {answered && (
          <div className="animate-pop space-y-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <div className="flex items-center gap-2 font-semibold">
              {(check ? check.correct : chosen === q.answer) ? <Check className="text-emerald-600" /> : <X className="text-rose-600" />}
              <Hu>{q.audio}</Hu>
            </div>
            <div className="text-slate-600 dark:text-slate-300">{q.ru}</div>
            {check?.diagnostics.map((d, i) => (
              <p key={i} className="text-sm">
                {d.message}
              </p>
            ))}
            <Button block autoFocus onClick={next}>
              Дальше
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
