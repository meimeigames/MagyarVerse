import { useState, type ReactNode } from 'react';
import { Volume2, Snail } from 'lucide-react';
import { speak, ttsSupported } from '@/speech/tts';
import { cx } from './ui';

/** Кнопка озвучки венгерского текста. */
export function AudioButton({ text, rate, size = 18, className, label, slow }: { text: string; rate?: number; size?: number; className?: string; label?: string; slow?: boolean }) {
  const [playing, setPlaying] = useState(false);
  if (!ttsSupported()) return null;
  const Icon = slow ? Snail : Volume2;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        setPlaying(true);
        void speak(text, { rate: rate ?? (slow ? 0.6 : 1) }).then(() => setPlaying(false));
      }}
      className={cx(
        'focus-ring inline-flex shrink-0 items-center justify-center gap-1 rounded-full p-1.5 text-brand-600 transition-colors hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-brand-900/40',
        playing && 'bg-brand-100 dark:bg-brand-900/60',
        className,
      )}
      aria-label={label ?? (slow ? `Медленно: ${text}` : `Озвучить: ${text}`)}
      title={slow ? 'Медленно' : 'Озвучить'}
    >
      <Icon size={size} />
      {label && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
}

/** Венгерское слово/фраза: нажатие — озвучка. */
export function Hu({ children, text, className }: { children?: ReactNode; text?: string; className?: string }) {
  const value = text ?? (typeof children === 'string' ? children : '');
  return (
    <span
      role="button"
      tabIndex={0}
      lang="hu"
      className={cx('hu-word', className)}
      onClick={(e) => {
        e.stopPropagation();
        void speak(value);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          void speak(value);
        }
      }}
      title="Нажмите, чтобы послушать"
    >
      {children ?? value}
    </span>
  );
}

/* ───────────── Мини-разметка: **жирный**, *курсив*, [[венгерский]], списки «- » ───────────── */

const INLINE_RE = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\*[^*\s][^*]*\*)/g;

export function Inline({ text }: { text: string }) {
  const parts = text.split(INLINE_RE).filter((p) => p !== '');
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**') && p.endsWith('**')) return <strong key={i} className="font-semibold"><Inline text={p.slice(2, -2)} /></strong>;
        if (p.startsWith('[[') && p.endsWith(']]')) return <Hu key={i}>{p.slice(2, -2)}</Hu>;
        if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={i}><Inline text={p.slice(1, -1)} /></em>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

export function Md({ text, className }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <div className={cx('space-y-3 leading-relaxed', className)}>
      {blocks.map((block, bi) => {
        const lines = block.split('\n');
        const items: { list: boolean; text: string }[] = lines.map((l) => (/^\s*[-•]\s+/.test(l) ? { list: true, text: l.replace(/^\s*[-•]\s+/, '') } : { list: false, text: l }));
        // Группируем подряд идущие пункты списка.
        const out: ReactNode[] = [];
        let buf: string[] = [];
        let para: string[] = [];
        const flushList = () => {
          if (buf.length) {
            out.push(
              <ul key={`l${out.length}`} className="ml-5 list-disc space-y-1 marker:text-brand-500">
                {buf.map((t, i) => (
                  <li key={i}>
                    <Inline text={t} />
                  </li>
                ))}
              </ul>,
            );
            buf = [];
          }
        };
        const flushPara = () => {
          if (para.length) {
            out.push(
              <p key={`p${out.length}`}>
                <Inline text={para.join(' ')} />
              </p>,
            );
            para = [];
          }
        };
        for (const it of items) {
          if (it.list) {
            flushPara();
            buf.push(it.text);
          } else if (buf.length && /^\s{2,}/.test(it.text)) {
            buf[buf.length - 1] += ' ' + it.text.trim();
          } else {
            flushList();
            para.push(it.text);
          }
        }
        flushPara();
        flushList();
        return <div key={bi} className="space-y-2">{out}</div>;
      })}
    </div>
  );
}

/* ───────────── Клавиатура венгерских букв ───────────── */

const HU_LETTERS = ['á', 'é', 'í', 'ó', 'ö', 'ő', 'ú', 'ü', 'ű'];

export function HuKeyboard({ onInsert, className }: { onInsert: (ch: string) => void; className?: string }) {
  const [upper, setUpper] = useState(false);
  return (
    <div className={cx('flex flex-wrap gap-1.5', className)} aria-label="Венгерские буквы">
      {HU_LETTERS.map((ch) => {
        const c = upper ? ch.toUpperCase() : ch;
        return (
          <button
            key={ch}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onInsert(c)}
            className="focus-ring min-w-9 rounded-lg bg-slate-100 px-2 py-1.5 text-base font-semibold text-slate-700 hover:bg-brand-100 hover:text-brand-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-brand-900/50"
          >
            {c}
          </button>
        );
      })}
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setUpper((u) => !u)}
        className={cx('focus-ring rounded-lg px-2 py-1.5 text-sm font-semibold', upper ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300')}
        title="Заглавные буквы"
      >
        ⇧
      </button>
    </div>
  );
}

/** Вставка символа в позицию курсора поля ввода. */
export function insertAtCursor(el: HTMLInputElement | HTMLTextAreaElement | null, value: string, ch: string, set: (v: string) => void) {
  if (!el) {
    set(value + ch);
    return;
  }
  const start = el.selectionStart ?? value.length;
  const end = el.selectionEnd ?? value.length;
  const next = value.slice(0, start) + ch + value.slice(end);
  set(next);
  requestAnimationFrame(() => {
    el.focus();
    el.setSelectionRange(start + ch.length, start + ch.length);
  });
}
