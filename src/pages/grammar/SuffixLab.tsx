import { useMemo, useRef, useState } from 'react';
import { harmonyOf, vowelClass } from '@/hungarian/harmony';
import { attachSuffix, SUFFIXES, superessiveUncertain, type SuffixId } from '@/hungarian/suffixes';
import { findWord } from '@/content/dictionary';
import { Hu, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Badge, Card, Notice, PageHeader, cx, inputClass } from '@/components/ui';

const ORDER: SuffixId[] = ['ban', 'ba', 'bol', 'on', 'ra', 'rol', 'nal', 'hoz', 'tol', 'nak', 'val', 'ert', 'ig'];
const EXAMPLES = ['ház', 'kert', 'sör', 'kávé', 'iskola', 'busz', 'híd', 'fotel', 'számítógép', 'tűz'];

const VOWEL_CLS: Record<string, string> = {
  задняя: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
  'передняя огублённая': 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200',
  нейтральная: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
};

export default function SuffixLab() {
  const [word, setWord] = useState('ház');
  const [open, setOpen] = useState<SuffixId | null>('ban');
  const ref = useRef<HTMLInputElement>(null);
  const clean = word.trim();
  const valid = /^[a-záéíóöőúüű]+$/i.test(clean);
  const h = useMemo(() => (valid ? harmonyOf(clean) : null), [clean, valid]);
  const dict = valid ? findWord(clean) : undefined;

  return (
    <div className="space-y-6">
      <PageHeader back="/grammar" title="Конструктор окончаний" subtitle="Введите венгерское существительное — движок MagyarVerse разберёт гласные и построит все падежные формы с объяснением." />
      <Card className="space-y-3">
        <input ref={ref} value={word} onChange={(e) => setWord(e.target.value)} className={cx(inputClass, 'text-xl')} placeholder="Например: ház" lang="hu" autoComplete="off" spellCheck={false} autoCapitalize="off" />
        <HuKeyboard onInsert={(ch) => insertAtCursor(ref.current, word, ch, setWord)} />
        <div className="flex flex-wrap gap-1.5">
          {EXAMPLES.map((e) => (
            <button key={e} onClick={() => setWord(e)} className="rounded-lg bg-slate-100 px-2 py-1 text-sm hover:bg-brand-100 dark:bg-slate-800" lang="hu">
              {e}
            </button>
          ))}
        </div>
      </Card>

      {!valid && clean && <Notice kind="warning">Введите одно слово венгерскими буквами (без цифр и пробелов).</Notice>}

      {h && (
        <>
          <Card className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xl font-bold">
                <Hu>{clean}</Hu>
              </span>
              {dict && <span className="text-slate-500">— {dict.ru}</span>}
              <Badge color={h.harmony === 'back' ? 'brand' : 'violet'}>{h.harmony === 'back' ? 'задний ряд' : h.rounded ? 'передний огублённый' : 'передний ряд'}</Badge>
              {h.alternative && <Badge color="amber">колебание</Badge>}
              {h.exception === 'neutral-back' && <Badge color="red">исключение</Badge>}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {h.vowels.map((v, i) => (
                <span key={i} className={cx('rounded-lg px-2 py-1 text-sm font-semibold', VOWEL_CLS[vowelClass(v)] ?? '')}>
                  {v} · {vowelClass(v)}
                </span>
              ))}
            </div>
            <p className="text-[15px]">{h.reason}</p>
            {!dict && <p className="text-xs text-slate-500">Этого слова нет в словаре MagyarVerse — формы построены по общим правилам. У слов с чередованием основы (например, ló → lovat, tó → tavak) возможны исключения.</p>}
          </Card>

          <Card className="overflow-hidden p-0">
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {ORDER.map((id) => {
                const def = SUFFIXES[id];
                const uncertain = id === 'on' && superessiveUncertain(clean);
                const r = attachSuffix(clean, id);
                return (
                  <li key={id}>
                    <button className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50" onClick={() => setOpen(open === id ? null : id)}>
                      <span className="w-36 shrink-0 text-sm text-slate-500">
                        {def.label}
                        <br />
                        <span className="text-xs">{def.questionRu}</span>
                      </span>
                      <span className="flex-1 text-lg font-semibold" lang="hu">
                        {uncertain ? <span className="text-base font-normal text-amber-600">возможна беглая гласная — проверьте по словарю</span> : r.form}
                        {!uncertain && r.alternatives.length > 0 && <span className="text-base font-normal text-slate-500"> / {r.alternatives.join(' / ')}</span>}
                      </span>
                    </button>
                    {open === id && !uncertain && (
                      <div className="space-y-2 bg-slate-50 px-4 py-3 text-[15px] dark:bg-slate-800/40">
                        <ol className="ml-5 list-decimal space-y-0.5">
                          {r.steps.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ol>
                        <p className="text-sm text-slate-500">
                          Значение: {def.meaning}. Пример: <Hu>{def.example.hu}</Hu> — {def.example.ru}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Card>
        </>
      )}
    </div>
  );
}
