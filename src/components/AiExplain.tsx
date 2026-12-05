import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Square } from 'lucide-react';
import { useAiConfigured } from '@/ai/config';
import type { MistakeContext, StreamHandle } from '@/ai/tutor';
import { useStore } from '@/core/store';
import { Md } from './Hu';
import { Button } from './ui';

/** Кнопка «Объяснить подробнее» — потоковое объяснение ошибки от ИИ. */
export function AiExplain({ ctx }: { ctx: MistakeContext }) {
  const configured = useAiConfigured();
  const recordAi = useStore((s) => s.recordAi);
  const [text, setText] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const handle = useRef<StreamHandle | null>(null);

  useEffect(() => () => handle.current?.abort(), []);

  if (!configured) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        <Sparkles size={14} className="mr-1 inline" />
        Подробное объяснение от ИИ-преподавателя доступно после{' '}
        <Link to="/settings#ai" className="font-medium text-brand-600 underline dark:text-brand-400">
          подключения ИИ в настройках
        </Link>
        .
      </p>
    );
  }

  const start = async () => {
    setState('loading');
    setText('');
    setError('');
    // SDK загружается только при первом обращении к ИИ.
    const [{ streamExplainMistake }, { describeAiError }] = await Promise.all([import('@/ai/tutor'), import('@/ai/client')]);
    try {
      handle.current = streamExplainMistake(ctx, setText);
      const t = await handle.current.done;
      setText(t);
      setState('done');
      recordAi('message');
    } catch (e) {
      setError(describeAiError(e));
      setState('error');
    }
  };

  return (
    <div className="space-y-2">
      {state === 'idle' && (
        <Button variant="secondary" size="sm" onClick={() => void start()}>
          <Sparkles size={16} /> Объяснить подробнее (ИИ)
        </Button>
      )}
      {(state === 'loading' || state === 'done') && (
        <div className="rounded-xl bg-white/70 p-3 text-[15px] ring-1 ring-violet-200 dark:bg-slate-900/70 dark:ring-violet-900">
          <div className="mb-1 flex items-center justify-between gap-2 text-xs font-semibold text-violet-600 dark:text-violet-300">
            <span>
              <Sparkles size={14} className="mr-1 inline" />
              ИИ-преподаватель
            </span>
            {state === 'loading' && (
              <button onClick={() => handle.current?.abort()} className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800" aria-label="Остановить">
                <Square size={12} /> стоп
              </button>
            )}
          </div>
          {text ? <Md text={text} /> : <p className="animate-pulse text-slate-500">Думаю…</p>}
        </div>
      )}
      {state === 'error' && (
        <div className="space-y-2 text-sm text-rose-700 dark:text-rose-300">
          <p>{error}</p>
          <Button variant="secondary" size="sm" onClick={() => void start()}>
            Повторить
          </Button>
        </div>
      )}
    </div>
  );
}
