import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Eye } from 'lucide-react';
import { useStore, todayStats } from '@/core/store';
import { isDue, isLearned, isMastered, previewIntervals, Rating, State, type Grade, type SrsCard } from '@/core/srs';
import { formatInterval, pluralRu } from '@/core/dates';
import { WORD_BY_ID, POS_LABELS } from '@/content/dictionary';
import { checkAnswer, type CheckResult } from '@/hungarian/check';
import { speak } from '@/speech/tts';
import { AudioButton, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Button, ButtonLink, Card, Empty, PageHeader, ProgressBar, Segmented, Stat, cx, inputClass } from '@/components/ui';

type Mode = 'hu-ru' | 'ru-hu' | 'type';

const GRADES: { g: Grade; label: string; cls: string; key: string }[] = [
  { g: Rating.Again as Grade, label: 'Не помню', cls: 'bg-rose-600 hover:bg-rose-700 text-white', key: '1' },
  { g: Rating.Hard as Grade, label: 'Трудно', cls: 'bg-amber-500 hover:bg-amber-600 text-white', key: '2' },
  { g: Rating.Good as Grade, label: 'Помню', cls: 'bg-emerald-600 hover:bg-emerald-700 text-white', key: '3' },
  { g: Rating.Easy as Grade, label: 'Легко', cls: 'bg-sky-600 hover:bg-sky-700 text-white', key: '4' },
];

function buildQueue(cards: Record<string, SrsCard>, newLimit: number): string[] {
  const all = Object.values(cards).filter((c) => WORD_BY_ID.has(c.id));
  const due = all.filter((c) => isDue(c)).sort((a, b) => a.due.localeCompare(b.due));
  const fresh = all
    .filter((c) => c.state === State.New)
    .sort((a, b) => a.addedAt.localeCompare(b.addedAt))
    .slice(0, Math.max(0, newLimit));
  // Новые карточки вперемешку с повторением: одна новая на каждые три повторения.
  const out: string[] = [];
  let i = 0;
  let j = 0;
  while (i < due.length || j < fresh.length) {
    for (let k = 0; k < 3 && i < due.length; k++) out.push(due[i++].id);
    if (j < fresh.length) out.push(fresh[j++].id);
  }
  return out;
}

function Flashcard({ id, mode, onGraded }: { id: string; mode: Mode; onGraded: (correct: boolean) => void }) {
  const card = useStore((s) => s.cards[id]);
  const reviewCard = useStore((s) => s.reviewCard);
  const recordAnswer = useStore((s) => s.recordAnswer);
  const strict = useStore((s) => s.settings.strictAccents);
  const autoplay = useStore((s) => s.settings.autoplayAudio);
  const w = WORD_BY_ID.get(id)!;
  const [shown, setShown] = useState(false);
  const [typed, setTyped] = useState('');
  const [check, setCheck] = useState<CheckResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const intervals = useMemo(() => (card ? previewIntervals(card) : null), [card]);

  useEffect(() => {
    if (mode === 'hu-ru' && autoplay) void speak(w.hu);
    if (mode === 'type') inputRef.current?.focus();
  }, [mode, w.hu, autoplay]);

  const reveal = () => {
    setShown(true);
    if (mode !== 'hu-ru') void speak(w.hu);
  };

  const grade = (g: Grade) => {
    reviewCard(id, g);
    onGraded(g >= Rating.Good);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (!shown && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        reveal();
      } else if (shown) {
        const gr = GRADES.find((x) => x.key === e.key);
        if (gr) grade(gr.g);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!card) return null;
  const front = mode === 'hu-ru' ? w.hu : w.ru;
  const suggested: Grade | null = check ? (check.correct && check.verdict === 'correct' ? (Rating.Good as Grade) : check.verdict === 'accent' || check.verdict === 'typo' ? (Rating.Hard as Grade) : (Rating.Again as Grade)) : null;

  return (
    <Card className="animate-pop space-y-5 p-6">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{card.state === State.New ? '🆕 Новое слово' : `Повторение · ошибок: ${card.lapses}`}</span>
        <span>{POS_LABELS[w.pos]}</span>
      </div>
      <div className="flex min-h-28 flex-col items-center justify-center gap-2 text-center">
        <div className={cx('font-bold', front.length > 24 ? 'text-2xl' : 'text-4xl')} lang={mode === 'hu-ru' ? 'hu' : undefined}>
          {front}
        </div>
        {mode === 'hu-ru' && <AudioButton text={w.hu} size={22} />}
      </div>

      {mode === 'type' && !check && (
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!typed.trim()) return;
            const r = checkAnswer(typed, [w.hu], { lang: 'hu', strictAccents: strict });
            recordAnswer({ source: 'review', tags: ['vocab', 'writing', ...r.errorTags], correct: r.correct, prompt: `Напишите по-венгерски: ${w.ru}`, given: typed, expected: w.hu });
            setCheck(r);
            setShown(true);
            void speak(w.hu);
          }}
        >
          <input ref={inputRef} value={typed} onChange={(e) => setTyped(e.target.value)} className={inputClass} placeholder="Напишите по-венгерски…" lang="hu" autoComplete="off" spellCheck={false} autoCapitalize="off" />
          <HuKeyboard onInsert={(ch) => insertAtCursor(inputRef.current, typed, ch, setTyped)} />
          <div className="flex gap-2">
            <Button type="submit" disabled={!typed.trim()}>
              Проверить
            </Button>
            <Button variant="ghost" onClick={reveal}>
              Не знаю
            </Button>
          </div>
        </form>
      )}

      {shown && (
        <div className="space-y-3 border-t border-slate-100 pt-4 text-center dark:border-slate-800">
          {check && (
            <div className={cx('rounded-xl p-2 text-sm font-medium', check.correct ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300')}>
              {check.correct ? (check.verdict === 'accent' ? 'Засчитано, но проверьте диакритику' : 'Верно!') : `Ваш ответ: «${typed}»`}
              {check.diagnostics.map((d, i) => (
                <div key={i} className="font-normal">
                  {d.message}
                </div>
              ))}
            </div>
          )}
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl font-bold" lang={mode === 'hu-ru' ? undefined : 'hu'}>
              {mode === 'hu-ru' ? w.ru : w.hu}
            </span>
            {mode !== 'hu-ru' && <AudioButton text={w.hu} />}
          </div>
          {w.example && (
            <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
              <div className="flex items-center justify-center gap-1 font-medium" lang="hu">
                {w.example.hu} <AudioButton text={w.example.hu} size={15} />
              </div>
              <div className="text-slate-500">{w.example.ru}</div>
            </div>
          )}
          {w.forms && <div className="text-sm text-slate-500" lang="hu">{w.forms}</div>}
        </div>
      )}

      {!shown ? (
        mode !== 'type' && (
          <Button block size="lg" onClick={reveal}>
            <Eye size={18} /> Показать ответ
          </Button>
        )
      ) : (
        <div>
          <p className="mb-2 text-center text-xs text-slate-500">{suggested ? 'Рекомендуемая оценка выделена. ' : ''}Насколько легко вы вспомнили?</p>
          <div className="grid grid-cols-4 gap-2">
            {GRADES.map((gr) => (
              <button
                key={gr.g}
                onClick={() => grade(gr.g)}
                className={cx('focus-ring flex flex-col items-center rounded-xl px-1 py-2 text-sm font-semibold transition', gr.cls, suggested !== null && suggested !== gr.g && 'opacity-50')}
              >
                {gr.label}
                {intervals && <span className="text-xs font-normal opacity-90">{formatInterval(intervals[gr.g])}</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}

export default function Review() {
  const cards = useStore((s) => s.cards);
  const newPerDay = useStore((s) => s.settings.newCardsPerDay);
  const newToday = useStore((s) => todayStats(s).newCards);
  const [mode, setMode] = useState<Mode>('hu-ru');
  const [session, setSession] = useState(0);
  const queue = useMemo(() => buildQueue(useStore.getState().cards, newPerDay - newToday), [session]); // eslint-disable-line react-hooks/exhaustive-deps
  const [pos, setPos] = useState(0);
  const [results, setResults] = useState({ correct: 0, total: 0 });

  const all = Object.values(cards);
  const counts = {
    total: all.length,
    fresh: all.filter((c) => c.state === State.New).length,
    learning: all.filter((c) => c.state === State.Learning || c.state === State.Relearning).length,
    learned: all.filter(isLearned).length,
    mastered: all.filter(isMastered).length,
  };
  const nextDue = all
    .filter((c) => c.state !== State.New && !isDue(c))
    .map((c) => c.due)
    .sort()[0];

  const restart = () => {
    setSession((s) => s + 1);
    setPos(0);
    setResults({ correct: 0, total: 0 });
  };

  const done = pos >= queue.length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Повторение слов"
        subtitle="Интервальное повторение по алгоритму FSRS: каждое слово возвращается именно тогда, когда вы начинаете его забывать."
        actions={
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: 'hu-ru', label: 'HU → RU' },
              { value: 'ru-hu', label: 'RU → HU' },
              { value: 'type', label: 'Написание' },
            ]}
          />
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Всего карточек" value={counts.total} />
        <Stat label="Новые" value={counts.fresh} />
        <Stat label="Изучаются" value={counts.learning} />
        <Stat label="Выучено" value={counts.learned} hint={`из них освоено надолго: ${counts.mastered}`} />
      </div>

      {counts.total === 0 ? (
        <Empty icon="🗂️" title="Карточек пока нет">
          Слова попадают в карточки после каждого урока. Ещё можно добавить любые слова из{' '}
          <Link to="/dictionary" className="text-brand-600 underline">
            словаря
          </Link>
          .
        </Empty>
      ) : done ? (
        <Card className="space-y-4 text-center">
          <div className="text-5xl">{results.total ? '✅' : '🌿'}</div>
          <h2 className="text-xl font-bold">{results.total ? 'Сессия завершена!' : 'На сегодня всё повторено'}</h2>
          {results.total > 0 && (
            <p className="text-slate-500">
              Повторено {results.total} {pluralRu(results.total, 'карточка', 'карточки', 'карточек')}, вспомнили {results.correct} ({Math.round((results.correct / results.total) * 100)}%).
            </p>
          )}
          {nextDue && <p className="text-sm text-slate-500">Следующее повторение: {new Date(nextDue).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.</p>}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="secondary" onClick={restart}>
              <RotateCcw size={16} /> Проверить ещё раз
            </Button>
            <ButtonLink to="/dictionary">Добавить слова</ButtonLink>
          </div>
        </Card>
      ) : (
        <div className="mx-auto max-w-xl space-y-3">
          <div className="flex items-center gap-3">
            <ProgressBar value={pos / queue.length} />
            <span className="text-sm text-slate-500 tabular-nums">
              {pos + 1}/{queue.length}
            </span>
          </div>
          <Flashcard
            key={`${session}-${pos}-${mode}`}
            id={queue[pos]}
            mode={mode}
            onGraded={(ok) => {
              setResults((r) => ({ correct: r.correct + (ok ? 1 : 0), total: r.total + 1 }));
              setPos((p) => p + 1);
            }}
          />
          <p className="text-center text-xs text-slate-400">Клавиши: пробел — показать ответ, 1–4 — оценка.</p>
        </div>
      )}
    </div>
  );
}
