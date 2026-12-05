import { Link } from 'react-router-dom';
import { Info, AlertTriangle, Landmark, Languages } from 'lucide-react';
import type { Block } from '@/content/types';
import { LETTER_BY_KEY } from '@/content/alphabet';
import { attachSuffix, SUFFIXES } from '@/hungarian/suffixes';
import { AudioButton, Hu, Inline, Md } from './Hu';
import { cx } from './ui';

const TIP_STYLE = {
  info: { icon: Info, cls: 'bg-sky-50 ring-sky-200 dark:bg-sky-950/40 dark:ring-sky-900', iconCls: 'text-sky-600 dark:text-sky-400' },
  warning: { icon: AlertTriangle, cls: 'bg-amber-50 ring-amber-200 dark:bg-amber-950/40 dark:ring-amber-900', iconCls: 'text-amber-600 dark:text-amber-400' },
  russian: { icon: Languages, cls: 'bg-violet-50 ring-violet-200 dark:bg-violet-950/40 dark:ring-violet-900', iconCls: 'text-violet-600 dark:text-violet-400' },
  culture: { icon: Landmark, cls: 'bg-emerald-50 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900', iconCls: 'text-emerald-600 dark:text-emerald-400' },
};

/** Содержит ли строка кириллицу (тогда это не венгерский текст). */
const hasCyrillic = (s: string) => /[а-яё]/i.test(s);

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return <Md text={block.md} />;

    case 'tip': {
      const st = TIP_STYLE[block.variant];
      const Icon = st.icon;
      return (
        <div className={cx('rounded-xl p-4 ring-1', st.cls)}>
          <div className="mb-1.5 flex items-center gap-2 font-semibold">
            <Icon size={18} className={st.iconCls} />
            {block.title}
          </div>
          <Md text={block.md} className="text-[15px]" />
        </div>
      );
    }

    case 'examples':
      return (
        <div>
          {block.title && <h4 className="mb-2 font-semibold text-slate-600 dark:text-slate-300">{block.title}</h4>}
          <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl ring-1 ring-slate-200 dark:divide-slate-800 dark:ring-slate-800">
            {block.items.map((it, i) => (
              <li key={i} className="flex items-center gap-3 bg-white px-3 py-2.5 dark:bg-slate-900">
                <AudioButton text={it.hu} />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold" lang="hu">
                    {it.hu}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {it.ru}
                    {it.note && <span className="text-slate-400 dark:text-slate-500"> · {it.note}</span>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      );

    case 'table':
      return (
        <div>
          {block.title && <h4 className="mb-2 font-semibold text-slate-600 dark:text-slate-300">{block.title}</h4>}
          <div className="overflow-x-auto rounded-xl ring-1 ring-slate-200 dark:ring-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i} className="px-3 py-2 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {block.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 align-top">
                        {block.huColumns?.includes(ci) && cell && !hasCyrillic(cell) ? (
                          <Hu text={cell.replace(/\s*\/\s*/g, ', ')}>{cell}</Hu>
                        ) : (
                          <Inline text={cell} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'letters':
      return (
        <div className="flex flex-wrap gap-2">
          {block.letters.map((l) => {
            const info = LETTER_BY_KEY[l];
            return (
              <Link
                key={l}
                to={`/alphabet/${encodeURIComponent(l)}`}
                className="focus-ring flex min-w-14 flex-col items-center rounded-xl bg-white px-3 py-2 ring-1 ring-slate-200 transition hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700"
                title={info?.ru}
              >
                <span className="text-xl font-bold">
                  {info?.upper ?? l.toUpperCase()} {l}
                </span>
                {info && <span className="text-xs text-slate-500">[{info.ipa}]</span>}
              </Link>
            );
          })}
        </div>
      );

    case 'minimalPairs':
      return (
        <div>
          {block.title && <h4 className="mb-2 font-semibold text-slate-600 dark:text-slate-300">{block.title}</h4>}
          <div className="grid gap-2 sm:grid-cols-2">
            {block.pairs.map((p, i) => (
              <div key={i} className="flex items-stretch overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-800">
                {[p.a, p.b].map((x, j) => (
                  <div key={j} className={cx('flex flex-1 items-center gap-2 bg-white px-3 py-2 dark:bg-slate-900', j === 1 && 'border-l border-slate-200 dark:border-slate-800')}>
                    <AudioButton text={x.hu} />
                    <div>
                      <div className="font-semibold" lang="hu">
                        {x.hu}
                      </div>
                      <div className="text-xs text-slate-500">{x.ru}</div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );

    case 'dialogue':
      return (
        <div>
          {block.title && <h4 className="mb-2 font-semibold text-slate-600 dark:text-slate-300">💬 {block.title}</h4>}
          <div className="space-y-2">
            {block.lines.map((l, i) => {
              const right = i % 2 === 1;
              return (
                <div key={i} className={cx('flex', right && 'justify-end')}>
                  <div className={cx('max-w-[85%] rounded-2xl px-3.5 py-2', right ? 'bg-brand-50 dark:bg-brand-900/40' : 'bg-slate-100 dark:bg-slate-800')}>
                    <div className="text-xs font-semibold text-slate-500">{l.speaker}</div>
                    <div className="flex items-center gap-1">
                      <span className="font-medium" lang="hu">
                        {l.hu}
                      </span>
                      <AudioButton text={l.hu} size={16} />
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{l.ru}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2">
            <AudioButton text={block.lines.map((l) => l.hu).join(' ')} label="Прослушать весь диалог" />
          </div>
        </div>
      );

    case 'suffixDemo': {
      const def = SUFFIXES[block.suffix];
      return (
        <div className="overflow-x-auto rounded-xl ring-1 ring-slate-200 dark:ring-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2">Слово</th>
                <th className="px-3 py-2">+ {def.label}</th>
                <th className="px-3 py-2">Почему</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
              {block.words.map((w) => {
                const r = attachSuffix(w, block.suffix);
                return (
                  <tr key={w}>
                    <td className="px-3 py-2">
                      <Hu>{w}</Hu>
                    </td>
                    <td className="px-3 py-2 font-semibold">
                      <Hu>{r.form}</Hu>
                    </td>
                    <td className="px-3 py-2 text-slate-500 dark:text-slate-400">{r.steps[0]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }
  }
}
