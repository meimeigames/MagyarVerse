import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useStore } from '@/core/store';
import { acceptedNumberSpellings, explainNumber, numberToHungarian } from '@/hungarian/numbers';
import { checkAnswer } from '@/hungarian/check';
import { speak } from '@/speech/tts';
import { AudioButton, Hu, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Button, Card, PageHeader, Segmented, cx, inputClass } from '@/components/ui';

type Mode = 'write' | 'listen' | 'read';
const RANGES = [
  { value: 20, label: '0–20' },
  { value: 100, label: 'до 100' },
  { value: 1000, label: 'до 1000' },
  { value: 10000, label: 'до 10 000' },
  { value: 1000000, label: 'до миллиона' },
];

function randomNumber(max: number): number {
  // Чаще «круглые» и характерные числа в больших диапазонах.
  if (max > 1000 && Math.random() < 0.3) return Math.round((Math.random() * max) / 100) * 100;
  return Math.floor(Math.random() * (max + 1));
}

export default function NumbersTrainer() {
  const recordAnswer = useStore((s) => s.recordAnswer);
  const strict = useStore((s) => s.settings.strictAccents);
  const [mode, setMode] = useState<Mode>('write');
  const [max, setMax] = useState(100);
  const [n, setN] = useState(() => randomNumber(100));
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<{ correct: boolean; notes: string[] } | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const words = numberToHungarian(n);

  useEffect(() => {
    if (mode === 'listen') {
      const t = setTimeout(() => void speak(words), 200);
      return () => clearTimeout(t);
    }
  }, [mode, n, words]);

  const next = (newMax = max) => {
    setN(randomNumber(newMax));
    setTyped('');
    setResult(null);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const submit = () => {
    if (result || !typed.trim()) return;
    let correct: boolean;
    let notes: string[] = [];
    if (mode === 'write') {
      const r = checkAnswer(typed, acceptedNumberSpellings(n), { lang: 'hu', strictAccents: strict });
      correct = r.correct;
      notes = r.diagnostics.map((d) => d.message);
    } else {
      const val = Number(typed.replace(/[\s.,]/g, ''));
      correct = val === n;
      if (!correct && !Number.isNaN(val)) notes = [`Вы ввели ${val.toLocaleString('ru-RU')}: по-венгерски это «${numberToHungarian(Math.min(Math.max(val, 0), 999_999_999))}».`];
    }
    setResult({ correct, notes });
    setStats((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    recordAnswer({ source: 'numbers-trainer', tags: ['numbers', ...(mode === 'listen' ? ['listening'] : [])], correct, prompt: mode === 'write' ? `Число ${n} словами` : `Число «${words}»`, given: typed, expected: mode === 'write' ? words : String(n), xp: 1 });
    if (mode !== 'listen') void speak(words);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        back="/grammar"
        title="Числа"
        subtitle="Венгерские числа строятся как конструктор. Тренируйте запись, понимание на слух и чтение."
        actions={
          <Segmented
            value={mode}
            onChange={(m) => {
              setMode(m);
              next();
            }}
            options={[
              { value: 'write', label: 'Написать' },
              { value: 'listen', label: 'На слух' },
              { value: 'read', label: 'Прочитать' },
            ]}
          />
        }
      />
      <Segmented
        value={max}
        onChange={(v) => {
          setMax(v);
          next(v);
        }}
        options={RANGES}
      />

      <Card className="mx-auto max-w-xl space-y-5">
        <div className="text-right text-sm text-slate-500 tabular-nums">
          {stats.correct}/{stats.total}
        </div>
        <div className="flex min-h-24 flex-col items-center justify-center gap-2 text-center">
          {mode === 'write' && <div className="text-5xl font-bold tabular-nums">{n.toLocaleString('ru-RU')}</div>}
          {mode === 'listen' && (
            <div className="flex gap-2">
              <AudioButton text={words} size={28} className="h-16 w-16 bg-brand-50 dark:bg-brand-900/40" />
              <AudioButton text={words} slow size={22} className="h-12 w-12 bg-slate-100 dark:bg-slate-800" />
            </div>
          )}
          {mode === 'read' && (
            <div className="text-2xl font-bold break-all" lang="hu">
              {words}
            </div>
          )}
          <div className="text-sm text-slate-500">{mode === 'write' ? 'Напишите число словами' : 'Введите число цифрами'}</div>
        </div>

        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            ref={inputRef}
            autoFocus
            value={typed}
            disabled={!!result}
            onChange={(e) => setTyped(e.target.value)}
            className={cx(inputClass, 'text-center text-xl')}
            inputMode={mode === 'write' ? 'text' : 'numeric'}
            lang={mode === 'write' ? 'hu' : undefined}
            placeholder={mode === 'write' ? 'например: huszonöt' : 'например: 25'}
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="off"
          />
          {!result && (
            <>
              {mode === 'write' && <HuKeyboard onInsert={(ch) => insertAtCursor(inputRef.current, typed, ch, setTyped)} className="justify-center" />}
              <Button type="submit" block disabled={!typed.trim()}>
                Проверить
              </Button>
            </>
          )}
        </form>

        {result && (
          <div className={cx('animate-pop space-y-2 rounded-2xl p-4 ring-1', result.correct ? 'bg-emerald-50 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900' : 'bg-rose-50 ring-rose-200 dark:bg-rose-950/40 dark:ring-rose-900')}>
            <div className="flex flex-wrap items-center gap-2 text-lg font-bold">
              {result.correct ? <Check className="text-emerald-600" /> : <X className="text-rose-600" />}
              <span className="tabular-nums">{n.toLocaleString('ru-RU')}</span> = <Hu>{words}</Hu>
            </div>
            {result.notes.map((t, i) => (
              <p key={i} className="text-sm">
                {t}
              </p>
            ))}
            <div className="text-sm">
              <div className="font-semibold text-slate-600 dark:text-slate-300">Разбор:</div>
              <ul className="ml-5 list-disc">
                {explainNumber(n).map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
            <Button block autoFocus onClick={() => next()}>
              Следующее число
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
