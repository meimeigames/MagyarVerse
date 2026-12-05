import { useMemo, useState } from 'react';
import { ArrowRight, Target } from 'lucide-react';
import { LESSONS, getLesson } from '@/content/course';
import { useStore, type MistakeEntry } from '@/core/store';
import { skillAccuracy, skillLabel, weakSkills } from '@/core/skills';
import { AiExplain } from '@/components/AiExplain';
import { Badge, ButtonLink, Card, Empty, PageHeader, ProgressBar, Segmented } from '@/components/ui';

const SOURCE_LABELS: Record<string, string> = {
  'alphabet-trainer': 'Тренажёр алфавита',
  listening: 'Аудирование',
  'article-trainer': 'Тренажёр артиклей',
  'cases-trainer': 'Тренажёр падежей',
  'harmony-trainer': 'Тренажёр гармонии',
  'numbers-trainer': 'Тренажёр чисел',
  review: 'Повторение',
};

const sourceLabel = (s: string) => SOURCE_LABELS[s] ?? (getLesson(s) ? `Урок: ${getLesson(s)!.title}` : s);

/** Тренажёр, который прицельно отрабатывает навык. */
function trainerFor(tag: string): { to: string; label: string } | null {
  if (tag.startsWith('harmony.') || tag === 'grammar.harmony') return { to: '/grammar/harmony', label: 'Тренажёр гармонии' };
  if (tag === 'grammar.cases') return { to: '/grammar/cases', label: 'Тренажёр падежей' };
  if (tag === 'grammar.articles') return { to: '/grammar/articles', label: 'Тренажёр артиклей' };
  if (tag === 'numbers' || tag === 'grammar.numerals') return { to: '/grammar/numbers', label: 'Тренажёр чисел' };
  if (tag.startsWith('alphabet') || tag.startsWith('spelling')) return { to: '/alphabet', label: 'Тренажёр алфавита' };
  if (tag.startsWith('pron.') || tag === 'speaking') return { to: '/speaking', label: 'Произношение' };
  if (tag === 'listening') return { to: '/listening', label: 'Аудирование' };
  if (tag === 'vocab') return { to: '/review', label: 'Повторение слов' };
  return null;
}

/** Уроки, в упражнениях которых встречается навык. */
function lessonsFor(tag: string) {
  return LESSONS.filter((l) => l.steps.some((s) => s.kind === 'exercise' && s.exercise.tags.includes(tag))).slice(0, 3);
}

const fmt = (iso: string) => new Date(iso).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function Mistakes() {
  const skills = useStore((s) => s.skills);
  const mistakes = useStore((s) => s.mistakes);
  const lessons = useStore((s) => s.lessons);
  const weak = useMemo(() => weakSkills(skills, 6), [skills]);
  const [filter, setFilter] = useState<string>('all');
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    mistakes.forEach((m) => m.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [mistakes]);
  const shown = (filter === 'all' ? mistakes : mistakes.filter((m) => m.tags.includes(filter))).slice(0, 40);

  const allSkills = Object.entries(skills)
    .filter(([, s]) => s.total >= 3)
    .map(([tag, s]) => ({ tag, acc: skillAccuracy(s), total: s.total }))
    .sort((a, b) => a.acc - b.acc);

  if (mistakes.length === 0 && allSkills.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader title="Мои ошибки" subtitle="Здесь собираются ошибки из уроков и тренажёров и вычисляются слабые места." />
        <Empty icon={<Target size={40} />} title="Пока ошибок нет">
          Пройдите урок или тренажёр — система запомнит, где вы ошибаетесь, и подскажет, что повторить.
        </Empty>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Мои ошибки" subtitle="Слабые места считаются по последним 20 ответам на каждый навык. Ошибки из уроков, тренажёров и повторения." />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Что подтянуть в первую очередь</h2>
        {weak.length === 0 ? (
          <Card>
            <p className="text-slate-500">Явных слабых мест нет: по всем навыкам с 3+ ответами точность не ниже 80%. Так держать!</p>
          </Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {weak.map((w) => {
              const trainer = trainerFor(w.tag);
              const recLessons = lessonsFor(w.tag);
              return (
                <Card key={w.tag} className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{w.label}</h3>
                    <Badge color={w.accuracy < 0.5 ? 'red' : 'amber'}>{Math.round(w.accuracy * 100)}%</Badge>
                  </div>
                  <ProgressBar value={w.accuracy} color={w.accuracy < 0.5 ? 'bg-rose-500' : 'bg-amber-500'} />
                  <div className="flex flex-wrap gap-2 pt-1">
                    {trainer && (
                      <ButtonLink to={trainer.to} size="sm">
                        {trainer.label} <ArrowRight size={14} />
                      </ButtonLink>
                    )}
                    {recLessons.map((l) => (
                      <ButtonLink key={l.id} to={`/lesson/${l.id}`} size="sm" variant="secondary">
                        {lessons[l.id]?.status === 'completed' ? '↻ ' : ''}
                        {l.title}
                      </ButtonLink>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {allSkills.length > 0 && (
        <details className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <summary className="cursor-pointer font-semibold">Все навыки ({allSkills.length})</summary>
          <table className="mt-3 w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-1 font-medium">Навык</th>
                <th className="py-1 text-right font-medium">Ответов</th>
                <th className="py-1 text-right font-medium">Точность</th>
              </tr>
            </thead>
            <tbody>
              {allSkills.map((s) => (
                <tr key={s.tag} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="py-1.5">{skillLabel(s.tag)}</td>
                  <td className="py-1.5 text-right tabular-nums">{s.total}</td>
                  <td className="py-1.5 text-right tabular-nums">{Math.round(s.acc * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}

      {mistakes.length > 0 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Последние ошибки</h2>
            {tags.length > 1 && (
              <Segmented value={filter} onChange={setFilter} options={[{ value: 'all', label: 'Все' }, ...tags.map(([t]) => ({ value: t, label: skillLabel(t) }))]} />
            )}
          </div>
          <div className="space-y-3">
            {shown.map((m, i) => (
              <MistakeCard key={`${m.at}-${i}`} m={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function MistakeCard({ m }: { m: MistakeEntry }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>{sourceLabel(m.source)}</span>
        <span>{fmt(m.at)}</span>
      </div>
      {m.prompt && <p className="font-medium">{m.prompt}</p>}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span>
          Ваш ответ: <s className="text-rose-600">{m.given || '—'}</s>
        </span>
        <span>
          Правильно: <b className="text-emerald-700 dark:text-emerald-400">{m.expected}</b>
        </span>
      </div>
      {m.note && <p className="text-sm text-slate-600 dark:text-slate-300">{m.note}</p>}
      <div className="flex flex-wrap items-center gap-1.5">
        {m.tags.map((t) => (
          <Badge key={t}>{skillLabel(t)}</Badge>
        ))}
        {!open && (
          <button onClick={() => setOpen(true)} className="ml-auto text-sm text-brand-600 hover:underline dark:text-brand-400">
            Разобрать с ИИ
          </button>
        )}
      </div>
      {open && <AiExplain ctx={{ task: m.prompt, expected: m.expected, given: m.given, diagnostics: m.note ? [m.note] : [] }} />}
    </Card>
  );
}
