import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { ALPHABET, KIND_LABELS, LETTER_BY_KEY, type LetterInfo } from '@/content/alphabet';
import { DICTIONARY } from '@/content/dictionary';
import { pickRandom, shuffle, splitLetters } from '@/hungarian/text';
import { useStore } from '@/core/store';
import { speak } from '@/speech/tts';
import { AudioButton } from '@/components/Hu';
import { SpeakPractice } from '@/components/SpeakPractice';
import { Badge, Button, Card, PageHeader, Segmented, cx } from '@/components/ui';

const GROUPS: { title: string; kinds: LetterInfo['kind'][] }[] = [
  { title: 'Гласные', kinds: ['short-vowel', 'long-vowel'] },
  { title: 'Согласные', kinds: ['consonant'] },
  { title: 'Буквосочетания', kinds: ['digraph', 'trigraph'] },
  { title: 'Только в заимствованиях и фамилиях', kinds: ['foreign'] },
];

function LetterTile({ l, active }: { l: LetterInfo; active: boolean }) {
  return (
    <Link
      to={`/alphabet/${encodeURIComponent(l.letter)}`}
      className={cx(
        'focus-ring flex flex-col items-center rounded-2xl bg-white px-2 py-3 ring-1 transition hover:-translate-y-0.5 dark:bg-slate-900',
        active ? 'ring-2 ring-brand-500' : 'ring-slate-200 hover:ring-brand-300 dark:ring-slate-800',
        l.kind === 'long-vowel' && 'bg-brand-50/60 dark:bg-brand-950/30',
      )}
    >
      <span className="text-2xl font-bold">
        {l.upper}
        <span className="ml-0.5 text-slate-400">{l.letter}</span>
      </span>
      <span className="text-xs text-slate-500">[{l.ipa}]</span>
    </Link>
  );
}

function LetterDetail({ l }: { l: LetterInfo }) {
  const navigate = useNavigate();
  const pair = l.pair ? LETTER_BY_KEY[l.pair] : undefined;
  const [practice, setPractice] = useState<string | null>(null);
  return (
    <Card className="animate-pop space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-600 text-4xl font-bold text-white">{l.upper}</div>
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              Название: <b lang="hu">{l.name}</b> <AudioButton text={l.name} size={16} />
            </div>
            <div className="text-sm text-slate-500">
              МФА: <b>[{l.ipa}]</b>
            </div>
            <Badge color="brand" className="mt-1">
              {KIND_LABELS[l.kind]}
            </Badge>
          </div>
        </div>
        <button onClick={() => navigate('/alphabet')} className="focus-ring rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Закрыть">
          <X size={20} />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <div className="text-xs font-semibold text-slate-500 uppercase">Звучит</div>
          <div className="mt-1">{l.ru}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <div className="text-xs font-semibold text-slate-500 uppercase">Язык</div>
          <div className="mt-1">{l.tongue}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <div className="text-xs font-semibold text-slate-500 uppercase">Губы</div>
          <div className="mt-1">{l.lips}</div>
        </div>
      </div>

      <div>
        <h3 className="mb-2 font-semibold">Примеры</h3>
        <div className="flex flex-wrap gap-2">
          {l.examples.map((e) => (
            <button
              key={e.hu}
              onClick={() => setPractice(e.hu)}
              className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-left ring-1 ring-slate-200 hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700"
            >
              <AudioButton text={e.hu} size={16} />
              <span>
                <b lang="hu">{e.hu}</b> <span className="text-sm text-slate-500">— {e.ru}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-1 text-xs text-slate-500">Нажмите на пример, чтобы потренировать его произношение.</p>
      </div>

      {l.mistakes.length > 0 && (
        <div className="rounded-xl bg-amber-50 p-3 ring-1 ring-amber-200 dark:bg-amber-950/30 dark:ring-amber-900">
          <h3 className="mb-1 font-semibold text-amber-900 dark:text-amber-200">Типичные ошибки русскоязычных</h3>
          <ul className="ml-5 list-disc space-y-1 text-sm">
            {l.mistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      {pair && (
        <p className="text-sm">
          Парная буква:{' '}
          <Link to={`/alphabet/${encodeURIComponent(pair.letter)}`} className="font-semibold text-brand-600 underline dark:text-brand-400">
            {pair.upper} {pair.letter}
          </Link>{' '}
          — сравните звучание: <AudioButton text={`${l.examples[0]?.hu ?? l.letter}, ${pair.examples[0]?.hu ?? pair.letter}`} size={16} />
        </p>
      )}

      {practice && (
        <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
          <SpeakPractice key={practice} text={practice} ru={l.examples.find((e) => e.hu === practice)?.ru} compact />
        </div>
      )}
    </Card>
  );
}

/* ───────────── Тренажёр «Какая буква пропущена?» ───────────── */

const CONFUSE: Record<string, string[]> = {
  a: ['á', 'o', 'e'], á: ['a', 'é', 'ó'], e: ['é', 'ö', 'a'], é: ['e', 'í', 'ő'], i: ['í', 'ü', 'e'], í: ['i', 'ű', 'é'],
  o: ['ó', 'ö', 'a'], ó: ['o', 'ő', 'ú'], ö: ['ő', 'o', 'ü'], ő: ['ö', 'ó', 'ű'], u: ['ú', 'ü', 'o'], ú: ['u', 'ű', 'ó'],
  ü: ['ű', 'u', 'ö'], ű: ['ü', 'ú', 'ő'],
  s: ['sz', 'zs', 'cs'], sz: ['s', 'z', 'c'], z: ['zs', 'sz', 's'], zs: ['z', 's', 'cs'], c: ['cs', 'sz', 'ty'], cs: ['c', 's', 'ty'],
  gy: ['g', 'd', 'ty'], ny: ['n', 'j', 'ly'], ty: ['t', 'gy', 'cs'], ly: ['j', 'l', 'ny'], j: ['ly', 'gy', 'ny'],
  g: ['gy', 'k', 'd'], n: ['ny', 'm', 'l'], t: ['ty', 'd', 'cs'], d: ['t', 'gy', 'dz'], l: ['ly', 'j', 'r'],
  k: ['g', 'h', 'c'], h: ['k', 'j', 'f'], v: ['f', 'b', 'w'], f: ['v', 'h', 'p'], b: ['p', 'v', 'd'], p: ['b', 'f', 't'], r: ['l', 'j', 'd'], m: ['n', 'ny', 'b'],
};
const TRAIN_LETTERS = Object.keys(CONFUSE);

/** Слова из словаря, разложенные на буквы. */
function buildWordIndex(): Map<string, string[]> {
  const idx = new Map<string, string[]>();
  for (const w of DICTIONARY) {
    if (w.hu.includes(' ') || w.hu.includes('-') || w.hu !== w.hu.toLowerCase() || w.hu.length > 10) continue;
    if (!['A0', 'A1', 'A2'].includes(w.level)) continue;
    for (const l of new Set(splitLetters(w.hu))) {
      if (!CONFUSE[l]) continue;
      const list = idx.get(l) ?? [];
      list.push(w.hu);
      idx.set(l, list);
    }
  }
  return idx;
}

interface Question {
  word: string;
  letter: string;
  masked: string;
  options: string[];
  ru: string;
}

function Trainer() {
  const idx = useMemo(buildWordIndex, []);
  const recordAnswer = useStore((s) => s.recordAnswer);
  const errors = useRef<Record<string, number>>({});
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [selected, setSelected] = useState<string | null>(null);

  const makeQuestion = (): Question => {
    // Адаптивность: буквы, в которых были ошибки, выпадают чаще.
    const weighted = TRAIN_LETTERS.filter((l) => idx.has(l)).flatMap((l) => Array(1 + (errors.current[l] ?? 0) * 3).fill(l) as string[]);
    const letter = pickRandom(weighted);
    const word = pickRandom(idx.get(letter)!);
    const letters = splitLetters(word);
    const at = letters.indexOf(letter);
    const masked = letters.map((x, i) => (i === at ? '＿' : x)).join('');
    const options = shuffle([letter, ...CONFUSE[letter].slice(0, 3)]);
    const ru = DICTIONARY.find((w) => w.hu === word)?.ru ?? '';
    return { word, letter, masked, options, ru };
  };

  const [q, setQ] = useState<Question>(makeQuestion);

  const answer = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const correct = opt === q.letter;
    if (!correct) errors.current[q.letter] = (errors.current[q.letter] ?? 0) + 1;
    else if (errors.current[q.letter]) errors.current[q.letter] = Math.max(0, errors.current[q.letter] - 1);
    setStats((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    const info = LETTER_BY_KEY[q.letter];
    const tags = ['alphabet', info.kind === 'digraph' ? 'spelling.digraph' : info.kind.includes('vowel') ? 'spelling.vowels' : 'alphabet.consonants'];
    recordAnswer({ source: 'alphabet-trainer', tags, correct, prompt: `Пропущенная буква: ${q.masked}`, given: opt, expected: q.letter, xp: 1 });
  };

  const next = () => {
    setSelected(null);
    const nq = makeQuestion();
    setQ(nq);
    void speak(nq.word);
  };

  return (
    <Card className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Какая буква пропущена?</h2>
        <span className="text-sm text-slate-500 tabular-nums">
          {stats.correct}/{stats.total}
        </span>
      </div>
      <p className="text-sm text-slate-500">Послушайте слово и выберите букву. Буквы, в которых вы ошибаетесь, будут попадаться чаще.</p>
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <AudioButton text={q.word} size={24} className="h-12 w-12 bg-brand-50 dark:bg-brand-900/40" />
          <AudioButton text={q.word} slow size={20} className="h-10 w-10 bg-slate-100 dark:bg-slate-800" />
        </div>
        <div className="text-4xl font-bold tracking-wide" lang="hu">
          {selected ? q.word : q.masked}
        </div>
        {selected && <div className="text-slate-500">{q.ru}</div>}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {q.options.map((o) => (
          <button
            key={o}
            disabled={!!selected}
            onClick={() => answer(o)}
            className={cx(
              'focus-ring rounded-xl py-3 text-2xl font-bold ring-1 transition',
              !selected && 'bg-white ring-slate-200 hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700',
              selected && o === q.letter && 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-950/50',
              selected && o === selected && o !== q.letter && 'bg-rose-50 ring-2 ring-rose-500 dark:bg-rose-950/50',
              selected && o !== q.letter && o !== selected && 'opacity-50 ring-slate-200 dark:ring-slate-800',
            )}
          >
            {o}
          </button>
        ))}
      </div>
      {selected && (
        <div className="space-y-2">
          {selected !== q.letter && (
            <p className="text-sm">
              Правильно: <b>{q.letter}</b> — {LETTER_BY_KEY[q.letter]?.ru}{' '}
              <Link to={`/alphabet/${encodeURIComponent(q.letter)}`} className="text-brand-600 underline dark:text-brand-400">
                подробнее о букве
              </Link>
            </p>
          )}
          <Button block onClick={next} autoFocus>
            Следующее слово
          </Button>
        </div>
      )}
    </Card>
  );
}

export default function Alphabet() {
  const { letter } = useParams();
  const current = letter ? LETTER_BY_KEY[decodeURIComponent(letter)] : undefined;
  const [mode, setMode] = useState<'letters' | 'trainer'>('letters');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Венгерский алфавит"
        subtitle="44 буквы: 14 гласных, 25 согласных и буквосочетаний, 4 буквы заимствований и 1 триграф dzs. Нажмите на букву, чтобы узнать, как она произносится."
        actions={
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: 'letters', label: 'Буквы' },
              { value: 'trainer', label: 'Тренажёр' },
            ]}
          />
        }
      />
      {mode === 'trainer' ? (
        <Trainer />
      ) : (
        <>
          {current && <LetterDetail key={current.letter} l={current} />}
          {GROUPS.map((g) => {
            const letters = ALPHABET.filter((l) => g.kinds.includes(l.kind));
            return (
              <section key={g.title}>
                <h2 className="mb-2 font-semibold text-slate-600 dark:text-slate-300">
                  {g.title} <span className="text-slate-400">· {letters.length}</span>
                </h2>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
                  {letters.map((l) => (
                    <LetterTile key={l.letter} l={l} active={current?.letter === l.letter} />
                  ))}
                </div>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
