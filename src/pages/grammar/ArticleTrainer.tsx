import { useEffect, useState } from 'react';
import { DICTIONARY } from '@/content/dictionary';
import { useStore } from '@/core/store';
import { isVowel, pickRandom } from '@/hungarian/text';
import { speak } from '@/speech/tts';
import { Button, Card, PageHeader, cx } from '@/components/ui';
import { AudioButton } from '@/components/Hu';

const WORDS = DICTIONARY.filter((w) => ['n', 'adj'].includes(w.pos) && /^[a-záéíóöőúüű]+$/.test(w.hu) && w.level !== 'C1' && w.level !== 'C2');
const VOWEL_START = WORDS.filter((w) => isVowel(w.hu[0]));
const CONS_START = WORDS.filter((w) => !isVowel(w.hu[0]));

export default function ArticleTrainer() {
  const recordAnswer = useStore((s) => s.recordAnswer);
  // Половина слов — на гласную, чтобы az встречался достаточно часто.
  const make = () => pickRandom(Math.random() < 0.5 ? VOWEL_START : CONS_START);
  const [w, setW] = useState(make);
  const [chosen, setChosen] = useState<string | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0 });
  const answer = isVowel(w.hu[0]) ? 'az' : 'a';

  const choose = (a: string) => {
    if (chosen) return;
    setChosen(a);
    const ok = a === answer;
    setStats((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1, streak: ok ? s.streak + 1 : 0 }));
    recordAnswer({ source: 'article-trainer', tags: ['grammar.articles'], correct: ok, prompt: `___ ${w.hu}`, given: a, expected: answer, xp: 1 });
    void speak(`${answer} ${w.hu}`);
  };
  const next = () => {
    setChosen(null);
    setW(make());
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!chosen && (e.key === '1' || e.key === 'ArrowLeft')) choose('a');
      else if (!chosen && (e.key === '2' || e.key === 'ArrowRight')) choose('az');
      else if (chosen && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="space-y-6">
      <PageHeader back="/grammar" title="Артикль a или az" subtitle="a — перед согласным звуком, az — перед гласным. Отвечайте как можно быстрее: клавиши 1 и 2." />
      <Card className="mx-auto max-w-md space-y-6 text-center">
        <div className="text-sm text-slate-500 tabular-nums">
          {stats.correct}/{stats.total} {stats.streak >= 5 && `· серия ${stats.streak} 🔥`}
        </div>
        <div>
          <div className="text-4xl font-bold" lang="hu">
            <span className={cx('inline-block min-w-14', chosen ? (chosen === answer ? 'text-emerald-600' : 'text-rose-600') : 'text-slate-300')}>{chosen ? answer : '___'}</span> {w.hu}
          </div>
          <div className="mt-1 text-slate-500">{w.ru}</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {['a', 'az'].map((a) => (
            <button
              key={a}
              disabled={!!chosen}
              onClick={() => choose(a)}
              className={cx(
                'focus-ring rounded-2xl py-5 text-3xl font-bold ring-1 transition',
                !chosen && 'bg-white ring-slate-200 hover:ring-brand-400 dark:bg-slate-900 dark:ring-slate-700',
                chosen && a === answer && 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-950/50',
                chosen && a === chosen && a !== answer && 'bg-rose-50 ring-2 ring-rose-500 dark:bg-rose-950/50',
              )}
            >
              {a}
            </button>
          ))}
        </div>
        {chosen && (
          <div className="space-y-3">
            <p className="text-sm">
              <AudioButton text={`${answer} ${w.hu}`} size={16} /> {w.hu} начинается с {answer === 'az' ? 'гласной' : 'согласной'} «{w.hu[0]}» → <b>{answer}</b>
            </p>
            <Button block onClick={next} autoFocus>
              Дальше
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
