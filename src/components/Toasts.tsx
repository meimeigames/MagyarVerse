import { X } from 'lucide-react';
import { useToasts } from '@/core/toast';
import { cx } from './ui';

export function Toasts() {
  const { toasts, dismiss } = useToasts();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center gap-2 px-3" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cx(
            'animate-pop pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl px-4 py-3 shadow-lg ring-1',
            t.kind === 'achievement' && 'bg-gradient-to-r from-amber-400 to-orange-500 text-white ring-amber-500',
            t.kind === 'success' && 'bg-emerald-600 text-white ring-emerald-700',
            t.kind === 'info' && 'bg-white text-slate-900 ring-slate-200 dark:bg-slate-800 dark:text-white dark:ring-slate-700',
            t.kind === 'error' && 'bg-rose-600 text-white ring-rose-700',
          )}
          role="status"
        >
          <div className="min-w-0 flex-1">
            {t.kind === 'achievement' && <div className="text-xs font-semibold tracking-wider uppercase opacity-90">Новое достижение</div>}
            <div className="font-bold">{t.title}</div>
            {t.body && <div className="text-sm opacity-90">{t.body}</div>}
          </div>
          <button onClick={() => dismiss(t.id)} className="opacity-70 hover:opacity-100" aria-label="Закрыть">
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}
