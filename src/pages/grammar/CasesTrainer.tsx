import { useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useStore } from '@/core/store';
import { attachSuffix, SUFFIXES, type SuffixId } from '@/hungarian/suffixes';
import { checkAnswer, type CheckResult } from '@/hungarian/check';
import { pickRandom } from '@/hungarian/text';
import { speak } from '@/speech/tts';
import { AudioButton, Hu, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Button, Card, PageHeader, cx, inputClass } from '@/components/ui';
import { NOUNS, canBuild, harmonyCategory } from './pool';

const SPATIAL: SuffixId[] = ['ban', 'ba', 'bol', 'on', 'ra', 'rol', 'nal', 'hoz', 'tol'];
const PLACE_CATEGORIES = new Set(['city', 'home', 'furniture', 'travel', 'transport', 'shopping', 'supermarket', 'restaurant', 'education', 'school', 'university', 'work', 'office', 'hospital', 'nature', 'hotels', 'airport', 'trains']);
const PLACES = NOUNS.filter((w) => w.categories.some((c) => PLACE_CATEGORIES.has(c)));

const GROUPS: { id: 'inside' | 'surface' | 'near'; title: string; ids: SuffixId[] }[] = [
  { id: 'inside', title: 'Внутри', ids: ['ban', 'ba', 'bol'] },
  { id: 'surface', title: 'На поверхности', ids: ['on', 'ra', 'rol'] },
  { id: 'near', title: 'Возле', ids: ['nal', 'hoz', 'tol'] },
];

function TriadTable() {
  return (
    <div className="overflow-x-auto rounded-xl ring-1 ring-slate-200 dark:ring-slate-800">
      <table className="w-full text-center text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800/60">
          <tr>
            <th className="px-2 py-2" />
            <th className="px-2 py-2">Hol? Где?</th>
            <th className="px-2 py-2">Hová? Куда?</th>
            <th className="px-2 py-2">Honnan? Откуда?</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
          {GROUPS.map((g) => (
            <tr key={g.id}>
              <td className="px-2 py-2 text-left font-medium">{g.title}</td>
              {g.ids.map((id) => (
                <td key={id} className="px-2 py-2 font-semibold text-brand-700 dark:text-brand-300" lang="hu">
                  {SUFFIXES[id].label}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CasesTrainer() {
  const recordAnswer = useStore((s) => s.recordAnswer);
  const strict = useStore((s) => s.settings.strictAccents);
  const make = () => {
    for (;;) {
      const w = pickRandom(PLACES);
      const suffix = pickRandom(SPATIAL);
      if (canBuild(w.hu, suffix)) return { w, suffix, r: attachSuffix(w.hu, suffix) };
    }
  };
  const [q, setQ] = useState(make);
  const [typed, setTyped] = useState('');
  const [res, setRes] = useState<CheckResult | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const def = SUFFIXES[q.suffix];

  const submit = () => {
    if (res || !typed.trim()) return;
    const r = checkAnswer(typed, [q.r.form, ...q.r.alternatives], { lang: 'hu', strictAccents: strict });
    setRes(r);
    setStats((s) => ({ correct: s.correct + (r.correct ? 1 : 0), total: s.total + 1 }));
    recordAnswer({
      source: 'cases-trainer',
      tags: ['grammar.cases', 'grammar.harmony', `harmony.${harmonyCategory(q.w.hu, q.suffix)}`],
      correct: r.correct,
      prompt: `${def.questionRu} ${q.w.hu} + ${def.label}`,
      given: typed,
      expected: q.r.form,
      xp: 2,
    });
    void speak(q.r.form);
  };

  const next = () => {
    setQ(make());
    setTyped('');
    setRes(null);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <div className="space-y-6">
      <PageHeader back="/grammar" title="Где? Куда? Откуда?" subtitle="Девять пространственных падежей образуют три тройки. Напишите слово в нужной форме." />
      <TriadTable />
      <Card className="space-y-5">
        <div className="flex justify-between text-sm text-slate-500">
          <span>Задание</span>
          <span className="tabular-nums">
            {stats.correct}/{stats.total}
          </span>
        </div>
        <div className="text-center">
          <div className="text-lg">
            <b lang="hu">{def.questionHu}</b> {def.questionRu} — <span className="text-slate-500">{def.meaning}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-3xl font-bold" lang="hu">
              {q.w.hu}
            </span>
            <AudioButton text={q.w.hu} />
          </div>
          <div className="text-slate-500">{q.w.ru}</div>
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
            disabled={!!res}
            onChange={(e) => setTyped(e.target.value)}
            className={cx(inputClass, 'text-center text-xl')}
            placeholder="Форма слова…"
            lang="hu"
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="off"
          />
          {!res && (
            <>
              <HuKeyboard onInsert={(ch) => insertAtCursor(inputRef.current, typed, ch, setTyped)} className="justify-center" />
              <Button type="submit" block disabled={!typed.trim()}>
                Проверить
              </Button>
            </>
          )}
        </form>
        {res && (
          <div className={cx('animate-pop space-y-2 rounded-2xl p-4 ring-1', res.correct ? 'bg-emerald-50 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900' : 'bg-rose-50 ring-rose-200 dark:bg-rose-950/40 dark:ring-rose-900')}>
            <div className="flex items-center gap-2 text-lg font-bold">
              {res.correct ? <Check className="text-emerald-600" /> : <X className="text-rose-600" />}
              <Hu>{q.r.form}</Hu>
            </div>
            {res.diagnostics.map((d, i) => (
              <p key={i} className="text-sm">
                {d.message}
              </p>
            ))}
            <ol className="ml-5 list-decimal text-[15px]">
              {q.r.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <p className="text-sm text-slate-500">
              Пример: <Hu>{def.example.hu}</Hu> — {def.example.ru}
            </p>
            <Button block autoFocus onClick={next}>
              Дальше
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
