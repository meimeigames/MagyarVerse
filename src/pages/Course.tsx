import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, CircleDot, Clock, Lock, ClipboardCheck } from 'lucide-react';
import { useStore } from '@/core/store';
import { LEVELS, getModulesOfLevel, getLesson, TEST_PASS_PERCENT } from '@/content/course';
import { Badge, Card, PageHeader, ProgressBar, cx } from '@/components/ui';

export function Course() {
  const lessons = useStore((s) => s.lessons);

  return (
    <div>
      <PageHeader title="Программа курса" subtitle="От нуля (A0) до уровня носителя (C2). Уровни открываются по мере разработки — без пустых разделов." />

      <div className="space-y-8">
        {LEVELS.map((level) => {
          const modules = getModulesOfLevel(level.id);
          const ids = modules.flatMap((m) => m.lessonIds);
          const done = ids.filter((id) => lessons[id]?.status === 'completed').length;
          return (
            <section key={level.id}>
              <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold">{level.title}</h2>
                  <p className="text-sm text-slate-500">{level.subtitle}</p>
                </div>
                {level.available ? (
                  <Badge color="brand">
                    {done} / {ids.length} уроков
                  </Badge>
                ) : (
                  <Badge color="amber">
                    <Lock size={12} /> В разработке · этап {level.plannedStage}
                  </Badge>
                )}
              </div>

              {level.available ? (
                <div className="space-y-4">
                  <ProgressBar value={ids.length ? done / ids.length : 0} />
                  {modules.map((m, mi) => {
                    const mDone = m.lessonIds.filter((id) => lessons[id]?.status === 'completed').length;
                    return (
                      <Card key={m.id} className="p-0">
                        <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800">
                          <div>
                            <div className="text-xs font-semibold tracking-wider text-brand-600 uppercase dark:text-brand-400">Модуль {mi + 1}</div>
                            <h3 className="text-lg font-semibold">{m.title}</h3>
                            <p className="text-sm text-slate-500">{m.description}</p>
                          </div>
                          <span className="shrink-0 text-sm font-semibold text-slate-500 tabular-nums">
                            {mDone}/{m.lessonIds.length}
                          </span>
                        </div>
                        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                          {m.lessonIds.map((id) => {
                            const l = getLesson(id)!;
                            const lp = lessons[id];
                            const completed = lp?.status === 'completed';
                            const started = lp && lp.status === 'in_progress' && lp.pos > 0;
                            const Icon = completed ? CheckCircle2 : started ? CircleDot : l.isTest ? ClipboardCheck : Circle;
                            const passed = l.isTest && completed && (lp?.bestScore ?? 0) >= TEST_PASS_PERCENT;
                            return (
                              <li key={id}>
                                <Link to={`/lesson/${id}`} className="focus-ring flex items-center gap-3 px-4 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                  <Icon size={22} className={cx('shrink-0', completed ? 'text-emerald-500' : started ? 'text-brand-500' : 'text-slate-300 dark:text-slate-600')} />
                                  <div className="min-w-0 flex-1">
                                    <div className="font-medium">
                                      {l.number}. {l.title}
                                    </div>
                                    <div className="truncate text-sm text-slate-500">{l.subtitle}</div>
                                  </div>
                                  <div className="flex shrink-0 flex-col items-end gap-1 text-xs text-slate-500">
                                    <span className="inline-flex items-center gap-1">
                                      <Clock size={12} /> {l.minutes} мин
                                    </span>
                                    {completed && (
                                      <Badge color={l.isTest ? (passed ? 'green' : 'red') : 'green'}>
                                        {lp!.bestScore}%{l.isTest ? (passed ? ' · сдан' : ' · не сдан') : ''}
                                      </Badge>
                                    )}
                                    {started && <Badge color="brand">в процессе</Badge>}
                                  </div>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <Card className="bg-slate-50/60 dark:bg-slate-900/40">
                  <p className="text-sm text-slate-600 dark:text-slate-300">{level.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {level.topics.map((t) => (
                      <span key={t} className="rounded-lg bg-white px-2.5 py-1 text-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    Уроки этого уровня ещё не написаны. Они появятся на этапе {level.plannedStage} развития платформы. Пока доступны тренажёры, словарь и ИИ-преподаватель, которые работают на любом уровне.
                  </p>
                </Card>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
