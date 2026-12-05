import { useMemo, useState, type CSSProperties } from 'react';
import { BookOpen, Brain, Flame, MessageCircle, Mic, Target, Trophy, Zap } from 'lucide-react';
import { useStore } from '@/core/store';
import { computeStreak, emptyDay, levelFromXp, type DayStats } from '@/core/stats';
import { lastDays, pluralRu, weekdayShort } from '@/core/dates';
import { isMastered, State, type SrsCard } from '@/core/srs';
import { getModulesOfLevel, getModuleLessonIds, getLevelLessonIds } from '@/content/course';
import { Card, PageHeader, ProgressBar, Segmented, Stat } from '@/components/ui';

type Range = 7 | 14 | 30;

const fmtDay = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
};

/** «Красивый» максимум оси: 10, 20, 25, 50, 100, 200… */
function niceMax(v: number): number {
  if (v <= 10) return 10;
  const pow = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * pow >= v) return m * pow;
  return 10 * pow;
}

export default function Stats() {
  const s = useStore();
  const [range, setRange] = useState<Range>(14);
  const days = useMemo(() => lastDays(range).map((key) => ({ key, ...(s.daily[key] ?? emptyDay()) })), [range, s.daily]);
  const streak = computeStreak(s.daily);
  const lvl = levelFromXp(s.xp);

  const period = days.reduce<DayStats>(
    (acc, d) => {
      (Object.keys(acc) as (keyof DayStats)[]).forEach((k) => (acc[k] += d[k]));
      return acc;
    },
    emptyDay(),
  );
  const accuracy = period.total ? Math.round((period.correct / period.total) * 100) : null;
  const a0Ids = getLevelLessonIds('A0');
  const completed = a0Ids.filter((id) => s.lessons[id]?.status === 'completed').length;
  const cards = Object.values(s.cards);
  const pronAvg = s.pronunciation.attempts ? Math.round(s.pronunciation.totalScore / s.pronunciation.attempts) : null;

  return (
    <div className="space-y-6">
      <PageHeader title="Статистика" subtitle="Все данные считаются по вашей реальной активности на этом устройстве." />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat icon={<Zap size={16} />} label="Всего XP" value={s.xp.toLocaleString('ru-RU')} hint={`Уровень ${lvl.level}`} />
        <Stat icon={<Flame size={16} />} label="Серия" value={`${streak.current} ${pluralRu(streak.current, 'день', 'дня', 'дней')}`} hint={`Рекорд: ${streak.best}`} />
        <Stat icon={<BookOpen size={16} />} label="Уроки A0" value={`${completed} / ${a0Ids.length}`} />
        <Stat icon={<Brain size={16} />} label="Слов в повторении" value={cards.length} hint={`Закреплено: ${cards.filter(isMastered).length}`} />
      </div>

      {/* Фильтр периода — один на все показатели ниже. */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-slate-500">Период:</span>
        <Segmented
          value={range}
          onChange={setRange}
          options={[
            { value: 7, label: '7 дней' },
            { value: 14, label: '14 дней' },
            { value: 30, label: '30 дней' },
          ]}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={<Zap size={16} />} label="XP за период" value={period.xp.toLocaleString('ru-RU')} hint={`Целей выполнено: ${days.filter((d) => d.xp >= s.settings.dailyGoalXp).length} из ${range}`} />
        <Stat icon={<Target size={16} />} label="Точность ответов" value={accuracy === null ? '—' : `${accuracy}%`} hint={`${period.correct} верных из ${period.total}`} />
        <Stat icon={<Trophy size={16} />} label="Уроков пройдено" value={period.lessons} hint={`Повторений карточек: ${period.reviews}`} />
        <Stat icon={<MessageCircle size={16} />} label="Голос и ИИ" value={`${period.speak} / ${period.aiMessages}`} hint="попыток произношения / запросов к ИИ" />
      </div>

      <Card className="space-y-3">
        <div>
          <h2 className="font-semibold">XP по дням</h2>
          <p className="text-sm text-slate-500">Линия — дневная цель ({s.settings.dailyGoalXp} XP). Наведите на столбец, чтобы увидеть детали.</p>
        </div>
        <XpChart days={days} goal={s.settings.dailyGoalXp} />
        <details className="text-sm">
          <summary className="cursor-pointer text-slate-500">Показать таблицей</summary>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[32rem] text-right tabular-nums">
              <thead className="text-slate-500">
                <tr>
                  <th className="py-1 text-left font-medium">День</th>
                  <th className="py-1 font-medium">XP</th>
                  <th className="py-1 font-medium">Уроки</th>
                  <th className="py-1 font-medium">Повторения</th>
                  <th className="py-1 font-medium">Ответы</th>
                  <th className="py-1 font-medium">Точность</th>
                  <th className="py-1 font-medium">Голос</th>
                  <th className="py-1 font-medium">ИИ</th>
                </tr>
              </thead>
              <tbody>
                {[...days].reverse().map((d) => (
                  <tr key={d.key} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="py-1 text-left">
                      {weekdayShort(d.key)}, {fmtDay(d.key)}
                    </td>
                    <td className="py-1">{d.xp}</td>
                    <td className="py-1">{d.lessons}</td>
                    <td className="py-1">{d.reviews}</td>
                    <td className="py-1">{d.total}</td>
                    <td className="py-1">{d.total ? `${Math.round((d.correct / d.total) * 100)}%` : '—'}</td>
                    <td className="py-1">{d.speak}</td>
                    <td className="py-1">{d.aiMessages}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="font-semibold">Слова в интервальном повторении</h2>
          <CardStates cards={cards} />
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold">Прогресс по модулям A0</h2>
          <ul className="space-y-3">
            {getModulesOfLevel('A0').map((m) => {
              const ids = getModuleLessonIds(m.id);
              const done = ids.filter((id) => s.lessons[id]?.status === 'completed').length;
              return (
                <li key={m.id} className="space-y-1">
                  <div className="flex justify-between gap-2 text-sm">
                    <span>{m.title}</span>
                    <span className="tabular-nums text-slate-500">
                      {done} / {ids.length}
                    </span>
                  </div>
                  <ProgressBar value={done / ids.length} />
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="flex items-center gap-2 font-semibold">
            <Mic size={18} /> Произношение
          </h2>
          {s.pronunciation.attempts === 0 ? (
            <p className="text-sm text-slate-500">Попыток пока нет. Потренируйтесь в разделе «Произношение» или в упражнениях «Скажите вслух».</p>
          ) : (
            <>
              <div className="flex gap-6 text-sm">
                <div>
                  <div className="text-2xl font-bold">{pronAvg}%</div>
                  <div className="text-slate-500">средняя оценка</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{s.pronunciation.attempts}</div>
                  <div className="text-slate-500">попыток</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{s.pronunciation.excellent}</div>
                  <div className="text-slate-500">на 90%+</div>
                </div>
              </div>
              <ul className="space-y-1 text-sm">
                {s.pronunciation.history.slice(0, 6).map((h, i) => (
                  <li key={i} className="flex justify-between gap-3 border-t border-slate-100 pt-1 dark:border-slate-800">
                    <span lang="hu" className="truncate">
                      {h.text}
                    </span>
                    <span className="tabular-nums text-slate-500">{h.score}%</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Card>

        <Card className="space-y-3">
          <h2 className="flex items-center gap-2 font-semibold">
            <MessageCircle size={18} /> ИИ-преподаватель
          </h2>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['Запросов всего', s.ai.messages],
              ['Реплик в диалогах', s.ai.scenarioTurns],
              ['Из них «Реальная жизнь»', s.ai.realLifeTurns],
              ['Проверок письма', s.ai.writingChecks],
            ].map(([label, v]) => (
              <div key={label as string}>
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-2xl font-bold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </div>
  );
}

/** Подсказка не выходит за края графика: у краёв она прижимается к столбцу изнутри. */
function tooltipPos(f: number): CSSProperties {
  const transform = f > 0.75 ? 'translateX(calc(-100% - 8px))' : f < 0.25 ? 'translateX(8px)' : 'translateX(-50%)';
  return { left: `${f * 100}%`, top: 0, transform };
}

function XpChart({ days, goal }: { days: (DayStats & { key: string })[]; goal: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = niceMax(Math.max(goal, ...days.map((d) => d.xp)));
  const ticks = [0, max / 2, max];
  const peak = days.reduce((best, d, i) => (d.xp > days[best].xp ? i : best), 0);
  const last = days.length - 1;
  const labelEvery = days.length > 14 ? 5 : 1;
  const H = 180;

  return (
    <div className="relative select-none" onPointerLeave={() => setHover(null)}>
      <div className="flex gap-2">
        {/* Ось Y */}
        <div className="relative w-8 shrink-0 text-right text-[11px] tabular-nums text-slate-500" style={{ height: H }}>
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: H - (t / max) * H }}>
              {t}
            </span>
          ))}
        </div>
        <div className="relative flex-1" style={{ height: H }}>
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0 h-px" style={{ top: H - (t / max) * H, background: 'var(--viz-grid)' }} />
          ))}
          {/* Линия цели */}
          <div className="absolute inset-x-0 z-10 h-px" style={{ top: H - (goal / max) * H, background: 'var(--viz-ref)' }}>
            <span className="absolute -top-4 right-0 bg-white px-1 text-[11px] text-slate-500 dark:bg-slate-900">цель</span>
          </div>
          <div className="absolute inset-0 flex items-end">
            {days.map((d, i) => {
              const h = (d.xp / max) * H;
              const showLabel = d.xp > 0 && (i === peak || i === last);
              return (
                <div
                  key={d.key}
                  tabIndex={0}
                  role="img"
                  aria-label={`${fmtDay(d.key)}: ${d.xp} XP`}
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className="focus-ring relative flex h-full flex-1 items-end justify-center outline-none"
                >
                  {showLabel && hover === null && (
                    <span className="absolute text-[11px] font-semibold tabular-nums text-slate-700 dark:text-slate-200" style={{ bottom: h + 4 }}>
                      {d.xp}
                    </span>
                  )}
                  <div
                    className="w-[70%] max-w-6 rounded-t transition-colors"
                    style={{ height: Math.max(d.xp > 0 ? 2 : 0, h), background: hover === i ? 'var(--viz-bar-hover)' : 'var(--viz-bar)' }}
                  />
                </div>
              );
            })}
          </div>
          {hover !== null && (
            <div
              className="pointer-events-none absolute z-20 rounded-lg bg-white px-3 py-2 text-xs shadow-lg ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700"
              style={tooltipPos((hover + 0.5) / days.length)}
            >
              <div className="text-sm font-semibold tabular-nums">{days[hover].xp} XP</div>
              <div className="whitespace-nowrap text-slate-500">
                {weekdayShort(days[hover].key)}, {fmtDay(days[hover].key)}
              </div>
              <div className="whitespace-nowrap text-slate-500">
                {days[hover].lessons} ур. · {days[hover].reviews} повт. · {days[hover].total ? `${Math.round((days[hover].correct / days[hover].total) * 100)}% верно` : 'нет ответов'}
              </div>
              {days[hover].xp >= goal && <div className="whitespace-nowrap text-emerald-600 dark:text-emerald-400">✓ цель выполнена</div>}
            </div>
          )}
        </div>
      </div>
      {/* Ось X */}
      <div className="ml-10 mt-1 flex text-[11px] text-slate-500">
        {days.map((d, i) => (
          <span key={d.key} className="flex-1 text-center">
            {(days.length - 1 - i) % labelEvery === 0 ? (days.length > 14 ? fmtDay(d.key) : weekdayShort(d.key)) : ''}
          </span>
        ))}
      </div>
    </div>
  );
}

const STATE_GROUPS: { id: string; label: string; color: string; test: (c: SrsCard) => boolean }[] = [
  { id: 'new', label: 'Новые', color: 'var(--viz-ord-1)', test: (c) => c.state === State.New },
  { id: 'learning', label: 'Изучаются', color: 'var(--viz-ord-2)', test: (c) => c.state === State.Learning || c.state === State.Relearning },
  { id: 'review', label: 'Выучены', color: 'var(--viz-ord-3)', test: (c) => c.state === State.Review && !isMastered(c) },
  { id: 'mastered', label: 'Закреплены (интервал 3+ недели)', color: 'var(--viz-ord-4)', test: isMastered },
];

function CardStates({ cards }: { cards: SrsCard[] }) {
  const [hover, setHover] = useState<string | null>(null);
  if (cards.length === 0) return <p className="text-sm text-slate-500">Пока нет слов. Они добавляются после уроков и из словаря.</p>;
  const groups = STATE_GROUPS.map((g) => ({ ...g, n: cards.filter(g.test).length }));
  return (
    <div className="space-y-3">
      <div className="flex h-6 gap-[2px] overflow-hidden rounded" onPointerLeave={() => setHover(null)}>
        {groups
          .filter((g) => g.n > 0)
          .map((g) => (
            <div
              key={g.id}
              tabIndex={0}
              role="img"
              aria-label={`${g.label}: ${g.n}`}
              title={`${g.label}: ${g.n}`}
              onPointerEnter={() => setHover(g.id)}
              onFocus={() => setHover(g.id)}
              onBlur={() => setHover(null)}
              className="focus-ring h-full outline-none transition-opacity"
              style={{ flexGrow: g.n, flexBasis: 0, background: g.color, opacity: hover && hover !== g.id ? 0.55 : 1 }}
            />
          ))}
      </div>
      <ul className="grid grid-cols-2 gap-2 text-sm">
        {groups.map((g) => (
          <li key={g.id} className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: g.color }} />
            <span className="text-slate-600 dark:text-slate-300">{g.label}</span>
            <span className="ml-auto font-semibold tabular-nums">{g.n}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
