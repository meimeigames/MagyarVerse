import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Layers, Sparkles, Target, CaseSensitive, Puzzle, Headphones, Mic, Hash, MessageCircle, Plus, Check } from 'lucide-react';
import { useStore, todayStats } from '@/core/store';
import { computeStreak, levelFromXp } from '@/core/stats';
import { isDue, State } from '@/core/srs';
import { dayKey, pluralRu } from '@/core/dates';
import { weakSkills } from '@/core/skills';
import { LESSONS, getLesson, getModule, firstUnfinishedLesson, LESSON_ORDER } from '@/content/course';
import { DICTIONARY } from '@/content/dictionary';
import { useAiConfigured } from '@/ai/config';
import { AudioButton } from '@/components/Hu';
import { Badge, Button, ButtonLink, Card, ProgressBar } from '@/components/ui';

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function WordOfDay() {
  const cards = useStore((s) => s.cards);
  const addCards = useStore((s) => s.addCards);
  const word = useMemo(() => {
    const pool = DICTIONARY.filter((w) => (w.level === 'A1' || w.level === 'A2') && w.example);
    return pool[hashString(dayKey()) % pool.length];
  }, []);
  if (!word) return null;
  const inCards = !!cards[word.id];
  return (
    <Card>
      <div className="mb-2 text-sm font-semibold text-slate-500">Слово дня</div>
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold" lang="hu">
          {word.hu}
        </span>
        <AudioButton text={word.hu} />
      </div>
      <div className="text-slate-600 dark:text-slate-300">{word.ru}</div>
      {word.example && (
        <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
          <div className="flex items-center gap-1 font-medium" lang="hu">
            {word.example.hu} <AudioButton text={word.example.hu} size={15} />
          </div>
          <div className="text-slate-500">{word.example.ru}</div>
        </div>
      )}
      <Button className="mt-3" size="sm" variant={inCards ? 'ghost' : 'secondary'} disabled={inCards} onClick={() => addCards([word.id], 'dictionary')}>
        {inCards ? (
          <>
            <Check size={15} /> В карточках
          </>
        ) : (
          <>
            <Plus size={15} /> Добавить в карточки
          </>
        )}
      </Button>
    </Card>
  );
}

const QUICK = [
  { to: '/alphabet', icon: CaseSensitive, title: 'Алфавит', desc: '44 буквы и звуки' },
  { to: '/grammar/harmony', icon: Puzzle, title: 'Гармония гласных', desc: 'адаптивный тренажёр' },
  { to: '/grammar/numbers', icon: Hash, title: 'Числа', desc: 'от 0 до миллиарда' },
  { to: '/listening', icon: Headphones, title: 'Аудирование', desc: 'слова и фразы на слух' },
  { to: '/speaking', icon: Mic, title: 'Произношение', desc: 'говорите и проверяйте' },
  { to: '/tutor/scenarios', icon: MessageCircle, title: 'Диалоги с ИИ', desc: 'кафе, знакомство, врач…' },
];

export function Home() {
  const s = useStore();
  const today = todayStats(s);
  const streak = computeStreak(s.daily);
  const lvl = levelFromXp(s.xp);
  const aiReady = useAiConfigured();

  const due = Object.values(s.cards).filter((c) => isDue(c) && c.state !== State.New).length;
  const newAvailable = Math.max(0, s.settings.newCardsPerDay - today.newCards);
  const newCards = Math.min(newAvailable, Object.values(s.cards).filter((c) => c.state === State.New).length);

  const inProgress = Object.entries(s.lessons)
    .filter(([id, lp]) => lp.status === 'in_progress' && lp.pos > 0 && getLesson(id))
    .sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt))[0];
  const nextId = inProgress?.[0] ?? firstUnfinishedLesson((id) => s.lessons[id]?.status === 'completed');
  const next = nextId ? getLesson(nextId) : undefined;
  const nextModule = next ? getModule(next.moduleId) : undefined;
  const completed = LESSON_ORDER.filter((id) => s.lessons[id]?.status === 'completed').length;
  const weak = weakSkills(s.skills, 3);
  const hour = new Date().getHours();
  const greeting = hour < 10 ? 'Jó reggelt' : hour < 18 ? 'Jó napot' : 'Jó estét';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <span lang="hu">
            {greeting}
            {s.profile.name ? `, ${s.profile.name}` : ''}!
          </span>
          <AudioButton text={`${greeting}!`} />
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Уровень {lvl.level} · {s.xp} XP · {completed} из {LESSONS.length} уроков A0 пройдено
        </p>
      </div>

      {/* Продолжить обучение */}
      {next ? (
        <Card className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 text-white ring-0 dark:from-brand-700 dark:to-brand-900">
          <div className="absolute -top-6 -right-6 text-[120px] leading-none font-black opacity-10 select-none" aria-hidden>
            ő
          </div>
          <div className="relative space-y-3">
            <div className="text-sm font-medium text-brand-100">
              {inProgress ? 'Продолжить урок' : completed ? 'Следующий урок' : 'Ваш первый урок'} · {nextModule?.title}
            </div>
            <div>
              <div className="text-2xl font-bold">
                {next.number}. {next.title}
              </div>
              <div className="text-brand-100">{next.subtitle}</div>
            </div>
            {inProgress && <ProgressBar value={inProgress[1].pos / Math.max(1, inProgress[1].queue.length)} className="bg-white/20" color="bg-white" />}
            <ButtonLink to={`/lesson/${next.id}`} variant="secondary" size="lg" className="mt-1">
              {inProgress ? 'Продолжить' : 'Начать'} <ArrowRight size={18} />
            </ButtonLink>
          </div>
        </Card>
      ) : (
        <Card className="bg-gradient-to-br from-amber-400 to-orange-500 text-white ring-0">
          <div className="text-2xl font-bold">Уровень A0 пройден! 🎉</div>
          <p className="mt-1 text-amber-50">Уровень A1 появится на следующем этапе разработки. Пока закрепляйте знания: повторение, тренажёры и разговоры с ИИ.</p>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Target size={16} /> Цель на сегодня
          </div>
          <div className="mt-1 text-2xl font-bold">
            {today.xp} / {s.settings.dailyGoalXp} XP
          </div>
          <ProgressBar value={today.xp / s.settings.dailyGoalXp} className="mt-2" />
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Flame size={16} className="text-orange-500" /> Серия
          </div>
          <div className="mt-1 text-2xl font-bold">
            {streak.current} {pluralRu(streak.current, 'день', 'дня', 'дней')}
          </div>
          <div className="text-xs text-slate-500">{streak.activeToday ? 'Сегодня вы уже занимались 👍' : 'Позанимайтесь сегодня, чтобы не прервать серию'}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Layers size={16} /> Повторение
          </div>
          <div className="mt-1 text-2xl font-bold">
            {due + newCards} {pluralRu(due + newCards, 'карточка', 'карточки', 'карточек')}
          </div>
          <Link to="/review" className="text-sm font-medium text-brand-600 hover:underline dark:text-brand-400">
            {due + newCards ? 'Повторить сейчас →' : 'Открыть карточки →'}
          </Link>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <WordOfDay />
        <Card>
          <div className="mb-3 text-sm font-semibold text-slate-500">Слабые места</div>
          {weak.length ? (
            <ul className="space-y-3">
              {weak.map((w) => (
                <li key={w.tag}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{w.label}</span>
                    <span className="tabular-nums text-slate-500">{Math.round(w.accuracy * 100)}%</span>
                  </div>
                  <ProgressBar value={w.accuracy} color={w.accuracy < 0.5 ? 'bg-rose-500' : 'bg-amber-500'} className="mt-1" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">Пока недостаточно данных. После нескольких уроков здесь появятся темы, которые стоит повторить.</p>
          )}
          <Link to="/mistakes" className="mt-3 inline-block text-sm font-medium text-brand-600 hover:underline dark:text-brand-400">
            Мои ошибки →
          </Link>
        </Card>
      </div>

      {!aiReady && (
        <Card className="flex flex-wrap items-center justify-between gap-3 ring-violet-200 dark:ring-violet-900">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 shrink-0 text-violet-500" />
            <div>
              <div className="font-semibold">ИИ-преподаватель не подключён</div>
              <div className="text-sm text-slate-500">Подключите Claude своим ключом API, чтобы получать подробные объяснения ошибок и разговаривать в ролевых сценариях.</div>
            </div>
          </div>
          <ButtonLink to="/settings#ai" variant="secondary">
            Подключить
          </ButtonLink>
        </Card>
      )}

      <div>
        <h2 className="mb-3 text-lg font-semibold">Практика</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {QUICK.map((q) => (
            <Link key={q.to} to={q.to} className="focus-ring rounded-2xl">
              <Card className="h-full p-4 transition hover:-translate-y-0.5 hover:ring-brand-300">
                <q.icon className="mb-2 text-brand-600 dark:text-brand-400" size={24} />
                <div className="font-semibold">{q.title}</div>
                <div className="text-sm text-slate-500">{q.desc}</div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-sm text-slate-500">
        <Badge color="brand">Сегодня: уроков {today.lessons}</Badge>
        <Badge color="brand">повторений {today.reviews}</Badge>
        <Badge color="brand">ответов {today.total}</Badge>
        {today.total > 0 && <Badge color="green">точность {Math.round((today.correct / today.total) * 100)}%</Badge>}
      </div>
    </div>
  );
}
