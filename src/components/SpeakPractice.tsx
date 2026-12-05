import { useEffect, useRef, useState } from 'react';
import { Mic, Square, RotateCcw } from 'lucide-react';
import { recognizeOnce, sttSupported, SttError, type SttSession } from '@/speech/stt';
import { scorePronunciation, type PronunciationResult } from '@/speech/pronunciation';
import { useStore } from '@/core/store';
import { AudioButton } from './Hu';
import { Button, cx } from './ui';

const VERDICT = {
  excellent: { title: 'Kiváló! Отлично!', cls: 'text-emerald-600 dark:text-emerald-400' },
  good: { title: 'Jó! Хорошо, но есть что улучшить', cls: 'text-amber-600 dark:text-amber-400' },
  retry: { title: 'Попробуйте ещё раз', cls: 'text-rose-600 dark:text-rose-400' },
};

/**
 * Тренировка произношения одной фразы: послушать → сказать → увидеть разбор.
 * `onResult` вызывается после каждой попытки (или с null, если распознавание недоступно и ученик повторил вслух).
 */
export function SpeakPractice({ text, ru, onResult, compact }: { text: string; ru?: string; onResult?: (r: PronunciationResult | null) => void; compact?: boolean }) {
  const recordPronunciation = useStore((s) => s.recordPronunciation);
  const [state, setState] = useState<'idle' | 'listening' | 'done' | 'error'>('idle');
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [error, setError] = useState('');
  const session = useRef<SttSession | null>(null);
  const supported = sttSupported();

  useEffect(() => () => session.current?.stop(), []);

  const start = () => {
    setError('');
    setState('listening');
    session.current = recognizeOnce('hu-HU', 5);
    session.current.result
      .then((r) => {
        const scored = scorePronunciation(text, r.alternatives);
        setResult(scored);
        setState('done');
        recordPronunciation(text, scored.score);
        onResult?.(scored);
      })
      .catch((e: unknown) => {
        setError(e instanceof SttError ? e.message : String(e));
        setState('error');
      });
  };

  return (
    <div className="space-y-4">
      <div className={cx('rounded-2xl bg-slate-50 p-5 text-center dark:bg-slate-800/60', compact && 'p-4')}>
        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl font-bold sm:text-3xl" lang="hu">
            {result ? (
              result.words.map((w, i) => (
                <span
                  key={i}
                  className={cx(
                    'mx-0.5',
                    w.status === 'ok' && 'text-emerald-600 dark:text-emerald-400',
                    w.status === 'close' && 'text-amber-600 underline decoration-wavy dark:text-amber-400',
                    w.status === 'missed' && 'text-rose-600 line-through dark:text-rose-400',
                  )}
                  title={w.heardAs ? `Распознано как «${w.heardAs}»` : undefined}
                >
                  {w.word}
                </span>
              ))
            ) : (
              text
            )}
          </span>
        </div>
        {ru && <div className="mt-1 text-slate-500 dark:text-slate-400">{ru}</div>}
        <div className="mt-3 flex justify-center gap-2">
          <AudioButton text={text} label="Послушать" />
          <AudioButton text={text} slow label="Медленно" />
        </div>
      </div>

      {supported ? (
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={state === 'listening' ? () => session.current?.stop() : start}
            className={cx(
              'focus-ring flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg transition-transform active:scale-95',
              state === 'listening' ? 'animate-pulse bg-rose-600' : 'bg-brand-600 hover:bg-brand-700',
            )}
            aria-label={state === 'listening' ? 'Остановить запись' : 'Начать запись'}
          >
            {state === 'listening' ? <Square size={28} /> : <Mic size={32} />}
          </button>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {state === 'listening' ? 'Говорите… (запись остановится сама после паузы)' : state === 'done' ? 'Нажмите, чтобы попробовать ещё раз' : 'Нажмите и произнесите фразу'}
          </p>
        </div>
      ) : (
        <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-900">
          Этот браузер не поддерживает распознавание речи, поэтому автоматическая оценка недоступна. Послушайте фразу и повторите её вслух несколько раз.
          Для автоматической проверки откройте MagyarVerse в Chrome, Edge или Safari.
          {onResult && (
            <div className="mt-3">
              <Button size="sm" variant="secondary" onClick={() => onResult(null)}>
                Я повторил(а) вслух
              </Button>
            </div>
          )}
        </div>
      )}

      {state === 'error' && <p className="text-center text-sm text-rose-600 dark:text-rose-400">{error}</p>}

      {result && state === 'done' && (
        <div className="animate-pop space-y-2 rounded-2xl bg-white p-4 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <div className="flex items-center justify-between gap-2">
            <span className={cx('font-semibold', VERDICT[result.verdict].cls)}>{VERDICT[result.verdict].title}</span>
            <span className="text-2xl font-bold tabular-nums">{result.score}%</span>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Распознано: <span className="font-medium text-slate-700 dark:text-slate-200">«{result.heard}»</span>
          </div>
          {result.diagnostics.length > 0 && (
            <ul className="ml-5 list-disc space-y-1 text-sm">
              {result.diagnostics.map((d, i) => (
                <li key={i}>{d.message}</li>
              ))}
            </ul>
          )}
          <p className="text-xs text-slate-400">
            Оценка основана на распознавании речи браузером: она показывает, насколько понятно вы говорите, но не является фонетическим анализом.
          </p>
          <Button size="sm" variant="ghost" onClick={start}>
            <RotateCcw size={14} /> Ещё раз
          </Button>
        </div>
      )}
    </div>
  );
}
