import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Check, ChevronDown, Layers } from 'lucide-react';
import { CATEGORIES, CATEGORY_BY_ID, DICTIONARY, POS_LABELS, searchDictionary, wordsInCategory } from '@/content/dictionary';
import type { CefrLevel, WordEntry } from '@/content/types';
import { attachSuffix, superessiveUncertain, SUFFIXES, type SuffixId } from '@/hungarian/suffixes';
import { useStore } from '@/core/store';
import { AudioButton } from '@/components/Hu';
import { Badge, Button, Card, Empty, PageHeader, cx, inputClass } from '@/components/ui';
import { pluralRu } from '@/core/dates';

const LEVELS: (CefrLevel | 'all')[] = ['all', 'A0', 'A1', 'A2', 'B1', 'B2'];
const CASE_ORDER: SuffixId[] = ['ban', 'ba', 'bol', 'on', 'ra', 'rol', 'nal', 'hoz', 'tol', 'nak', 'val'];

function CaseForms({ word }: { word: string }) {
  const rows = CASE_ORDER.map((id) => {
    const r = attachSuffix(word, id);
    const uncertain = id === 'on' && superessiveUncertain(word);
    return { id, form: uncertain ? null : r.form, alt: r.alternatives };
  });
  return (
    <div>
      <div className="mb-1 text-xs font-semibold text-slate-500 uppercase">Падежные формы</div>
      <div className="grid grid-cols-2 gap-1 text-sm sm:grid-cols-3">
        {rows.map((r) => (
          <div key={r.id} className="rounded-lg bg-slate-50 px-2 py-1 dark:bg-slate-800/60">
            <span className="text-xs text-slate-500">{SUFFIXES[r.id].label}</span>
            <div className="font-medium" lang="hu">
              {r.form ? (
                <>
                  {r.form}
                  {r.alt.length > 0 && <span className="text-slate-500"> / {r.alt.join(' / ')}</span>}
                </>
              ) : (
                <span className="text-slate-400" title="У этого слова может быть беглая гласная — форма будет добавлена после ручной выверки">
                  требует выверки
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-1 text-xs text-slate-400">Формы построены по правилам гармонии гласных движком MagyarVerse.</p>
    </div>
  );
}

function WordRow({ w }: { w: WordEntry }) {
  const [open, setOpen] = useState(false);
  const inCards = useStore((s) => !!s.cards[w.id]);
  const addCards = useStore((s) => s.addCards);
  const removeCard = useStore((s) => s.removeCard);
  const showCases = w.pos === 'n' && !w.hu.includes(' ') && w.hu === w.hu.toLowerCase();

  return (
    <li className="bg-white dark:bg-slate-900">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <AudioButton text={w.hu} />
        <button className="min-w-0 flex-1 text-left" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-semibold" lang="hu">
              {w.hu}
            </span>
            <span className="text-xs text-slate-400">{POS_LABELS[w.pos]}</span>
          </div>
          <div className="truncate text-sm text-slate-600 dark:text-slate-300">{w.ru}</div>
        </button>
        <Badge color="slate" className="hidden sm:inline-flex">
          {w.level}
        </Badge>
        <button
          onClick={() => (inCards ? removeCard(w.id) : addCards([w.id], 'dictionary'))}
          className={cx(
            'focus-ring rounded-full p-1.5 transition-colors',
            inCards ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'text-slate-400 hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-800',
          )}
          title={inCards ? 'Убрать из карточек' : 'Добавить в карточки'}
          aria-label={inCards ? 'Убрать из карточек' : 'Добавить в карточки'}
        >
          {inCards ? <Check size={18} /> : <Plus size={18} />}
        </button>
        <button onClick={() => setOpen((o) => !o)} className="p-1 text-slate-400" aria-label="Подробнее">
          <ChevronDown size={18} className={cx('transition-transform', open && 'rotate-180')} />
        </button>
      </div>
      {open && (
        <div className="space-y-3 border-t border-slate-100 px-4 py-3 text-sm dark:border-slate-800">
          {w.example && (
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
              <div className="flex items-center gap-1 font-medium" lang="hu">
                {w.example.hu} <AudioButton text={w.example.hu} size={15} />
              </div>
              <div className="text-slate-500">{w.example.ru}</div>
            </div>
          )}
          {w.forms && (
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase">Формы: </span>
              <span lang="hu">{w.forms}</span>
            </div>
          )}
          {w.note && <div className="text-slate-600 dark:text-slate-300">💡 {w.note}</div>}
          {showCases && <CaseForms word={w.hu} />}
          <div className="flex flex-wrap gap-1">
            {w.categories.map((c) => (
              <Badge key={c} color="brand">
                {CATEGORY_BY_ID[c]?.icon} {CATEGORY_BY_ID[c]?.title ?? c}
              </Badge>
            ))}
            <Badge color="slate">Уровень {w.level}</Badge>
          </div>
        </div>
      )}
    </li>
  );
}

export default function Dictionary() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const category = params.get('cat') ?? '';
  const [level, setLevel] = useState<CefrLevel | 'all'>('all');
  const [limit, setLimit] = useState(60);
  const addCards = useStore((s) => s.addCards);

  const counts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c.id, wordsInCategory(c.id).length])), []);

  const results = useMemo(() => {
    let list = query.trim() ? searchDictionary(query, 2000) : category ? wordsInCategory(category) : DICTIONARY;
    if (query.trim() && category) list = list.filter((w) => w.categories.includes(category));
    if (level !== 'all') list = list.filter((w) => w.level === level);
    return list;
  }, [query, category, level]);

  const setCategory = (id: string) => {
    const p = new URLSearchParams(params);
    if (id) p.set('cat', id);
    else p.delete('cat');
    setParams(p, { replace: true });
    setLimit(60);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Словарь"
        subtitle={`${DICTIONARY.length} слов и выражений в ${CATEGORIES.length} темах — с переводом, примерами, формами и озвучкой. Словарь пополняется с каждым этапом (цель — 50 000+ слов).`}
      />

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" size={20} />
        <input
          className={cx(inputClass, 'pl-11')}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(60);
          }}
          placeholder="Поиск: по-венгерски (можно без диакритики) или по-русски"
          type="search"
          aria-label="Поиск по словарю"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={cx('rounded-full px-3 py-1 text-sm font-medium ring-1', level === l ? 'bg-brand-600 text-white ring-brand-600' : 'ring-slate-200 hover:ring-brand-300 dark:ring-slate-700')}
          >
            {l === 'all' ? 'Все уровни' : l}
          </button>
        ))}
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-1">
        <div className="flex gap-2">
          <button
            onClick={() => setCategory('')}
            className={cx('shrink-0 rounded-xl px-3 py-1.5 text-sm font-medium ring-1', !category ? 'bg-slate-900 text-white ring-slate-900 dark:bg-white dark:text-slate-900' : 'ring-slate-200 dark:ring-slate-700')}
          >
            Все темы
          </button>
          {CATEGORIES.filter((c) => counts[c.id] > 0).map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={cx(
                'shrink-0 rounded-xl px-3 py-1.5 text-sm font-medium whitespace-nowrap ring-1',
                category === c.id ? 'bg-slate-900 text-white ring-slate-900 dark:bg-white dark:text-slate-900' : 'ring-slate-200 hover:ring-brand-300 dark:ring-slate-700',
              )}
            >
              {c.icon} {c.title} <span className="opacity-60">{counts[c.id]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <span>
          Найдено: {results.length} {pluralRu(results.length, 'слово', 'слова', 'слов')}
        </span>
        {category && results.length > 0 && (
          <Button size="sm" variant="secondary" onClick={() => addCards(results.map((w) => w.id), 'dictionary')}>
            <Layers size={15} /> Добавить все в карточки
          </Button>
        )}
      </div>

      {results.length === 0 ? (
        <Empty icon="🔎" title="Ничего не найдено">
          Попробуйте другое написание. Венгерские слова можно искать без диакритики: «koszonom» найдёт «köszönöm».
        </Empty>
      ) : (
        <Card className="overflow-hidden p-0">
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {results.slice(0, limit).map((w) => (
              <WordRow key={w.id} w={w} />
            ))}
          </ul>
        </Card>
      )}
      {results.length > limit && (
        <Button variant="secondary" block onClick={() => setLimit((l) => l + 100)}>
          Показать ещё ({results.length - limit})
        </Button>
      )}
    </div>
  );
}
