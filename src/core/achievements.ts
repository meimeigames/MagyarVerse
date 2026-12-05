/**
 * Достижения. Каждое достижение проверяется по реальным данным прогресса —
 * никаких «декоративных» наград. Достижения уровней A1–C2 появятся вместе с уровнями.
 */
import { getLevelLessonIds, getModuleLessonIds } from '@/content/course';
import type { ProgressData } from './store';
import { isLearned } from './srs';
import { computeStreak } from './stats';

export interface AchievementDef {
  id: string;
  /** Название по-венгерски. */
  hu: string;
  /** Перевод названия. */
  ru: string;
  description: string;
  icon: string;
  check: (s: ProgressData) => boolean;
  /** Прогресс к цели (для отображения). */
  progress?: (s: ProgressData) => { value: number; target: number };
}

const skillCorrect = (s: ProgressData, prefix: string) =>
  Object.entries(s.skills)
    .filter(([tag]) => tag.startsWith(prefix))
    .reduce((sum, [, v]) => sum + v.correct, 0);

const completedCount = (s: ProgressData, ids: string[]) => ids.filter((id) => s.lessons[id]?.status === 'completed').length;

const learnedCount = (s: ProgressData) => Object.values(s.cards).filter(isLearned).length;

const goalDays = (s: ProgressData) => Object.values(s.daily).filter((d) => d.xp >= s.settings.dailyGoalXp).length;

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'elso-lecke',
    hu: 'Első lecke',
    ru: 'Первый урок',
    description: 'Завершите первый урок.',
    icon: '🎓',
    check: (s) => Object.values(s.lessons).some((l) => l.status === 'completed'),
  },
  {
    id: 'elso-szo',
    hu: 'Első szó',
    ru: 'Первое слово',
    description: 'Повторите первую карточку со словом.',
    icon: '🃏',
    check: (s) => Object.values(s.cards).some((c) => c.reps > 0),
  },
  {
    id: 'elso-mondat',
    hu: 'Első mondat',
    ru: 'Первое предложение',
    description: 'Правильно соберите первое венгерское предложение.',
    icon: '🧩',
    check: (s) => (s.skills['type.build']?.correct ?? 0) > 0,
  },
  {
    id: 'elso-beszelgetes',
    hu: 'Első beszélgetés',
    ru: 'Первый разговор',
    description: 'Проведите разговор с ИИ-собеседником (не меньше 3 реплик).',
    icon: '💬',
    check: (s) => s.ai.scenarioTurns >= 3,
    progress: (s) => ({ value: Math.min(3, s.ai.scenarioTurns), target: 3 }),
  },
  {
    id: 'hibatlan',
    hu: 'Hibátlan',
    ru: 'Без ошибок',
    description: 'Пройдите урок без единой ошибки.',
    icon: '💎',
    check: (s) => Object.values(s.lessons).some((l) => l.bestScore >= 100),
  },
  {
    id: 'abc',
    hu: 'Az ábécé mestere',
    ru: 'Мастер алфавита',
    description: 'Пройдите все уроки модуля «Алфавит и произношение».',
    icon: '🔤',
    check: (s) => {
      const ids = getModuleLessonIds('a0-m2');
      return ids.length > 0 && completedCount(s, ids) === ids.length;
    },
    progress: (s) => {
      const ids = getModuleLessonIds('a0-m2');
      return { value: completedCount(s, ids), target: ids.length };
    },
  },
  {
    id: 'a0-mester',
    hu: 'A0 Mester',
    ru: 'Мастер A0',
    description: 'Завершите все уроки уровня A0, включая итоговый тест.',
    icon: '🏅',
    check: (s) => {
      const ids = getLevelLessonIds('A0');
      return ids.length > 0 && completedCount(s, ids) === ids.length;
    },
    progress: (s) => {
      const ids = getLevelLessonIds('A0');
      return { value: completedCount(s, ids), target: ids.length };
    },
  },
  {
    id: 'harom-nap',
    hu: 'Három nap',
    ru: 'Три дня подряд',
    description: 'Занимайтесь 3 дня подряд.',
    icon: '🔥',
    check: (s) => computeStreak(s.daily).best >= 3,
    progress: (s) => ({ value: Math.min(3, computeStreak(s.daily).best), target: 3 }),
  },
  {
    id: 'het-nap',
    hu: 'Egy hét',
    ru: 'Неделя подряд',
    description: 'Занимайтесь 7 дней подряд.',
    icon: '📅',
    check: (s) => computeStreak(s.daily).best >= 7,
    progress: (s) => ({ value: Math.min(7, computeStreak(s.daily).best), target: 7 }),
  },
  {
    id: 'harminc-nap',
    hu: 'Harminc nap',
    ru: '30 дней подряд',
    description: 'Занимайтесь 30 дней подряд.',
    icon: '🏆',
    check: (s) => computeStreak(s.daily).best >= 30,
    progress: (s) => ({ value: Math.min(30, computeStreak(s.daily).best), target: 30 }),
  },
  {
    id: 'napi-cel',
    hu: 'Napi cél',
    ru: 'Дневная цель',
    description: 'Выполните дневную цель по XP.',
    icon: '🎯',
    check: (s) => goalDays(s) >= 1,
  },
  {
    id: 'szorgalmas',
    hu: 'Szorgalmas',
    ru: 'Усердный',
    description: 'Выполните дневную цель в 10 разных дней.',
    icon: '🐝',
    check: (s) => goalDays(s) >= 10,
    progress: (s) => ({ value: Math.min(10, goalDays(s)), target: 10 }),
  },
  {
    id: 'otven-szo',
    hu: 'Ötven szó',
    ru: '50 слов',
    description: 'Выучите 50 слов (переведите их в долгосрочное повторение).',
    icon: '📗',
    check: (s) => learnedCount(s) >= 50,
    progress: (s) => ({ value: Math.min(50, learnedCount(s)), target: 50 }),
  },
  {
    id: 'szaz-szo',
    hu: 'Száz szó',
    ru: '100 слов',
    description: 'Выучите 100 слов.',
    icon: '📚',
    check: (s) => learnedCount(s) >= 100,
    progress: (s) => ({ value: Math.min(100, learnedCount(s)), target: 100 }),
  },
  {
    id: 'harmonia',
    hu: 'Harmónia',
    ru: 'Гармония',
    description: '50 правильных ответов в тренажёре гармонии гласных и падежей.',
    icon: '🎼',
    check: (s) => skillCorrect(s, 'grammar.harmony') >= 50,
    progress: (s) => ({ value: Math.min(50, skillCorrect(s, 'grammar.harmony')), target: 50 }),
  },
  {
    id: 'szamok-ura',
    hu: 'Számok ura',
    ru: 'Повелитель чисел',
    description: '30 правильных ответов в тренажёре чисел.',
    icon: '🔢',
    check: (s) => skillCorrect(s, 'numbers') >= 30,
    progress: (s) => ({ value: Math.min(30, skillCorrect(s, 'numbers')), target: 30 }),
  },
  {
    id: 'tiszta-kiejtes',
    hu: 'Tiszta kiejtés',
    ru: 'Чистое произношение',
    description: '10 раз получите оценку произношения 90+.',
    icon: '🎙️',
    check: (s) => s.pronunciation.excellent >= 10,
    progress: (s) => ({ value: Math.min(10, s.pronunciation.excellent), target: 10 }),
  },
  {
    id: 'jo-fulek',
    hu: 'Jó fül',
    ru: 'Хороший слух',
    description: '50 правильных ответов в режиме аудирования.',
    icon: '👂',
    check: (s) => skillCorrect(s, 'listening') >= 50,
    progress: (s) => ({ value: Math.min(50, skillCorrect(s, 'listening')), target: 50 }),
  },
  {
    id: 'ezer-pont',
    hu: 'Ezer pont',
    ru: '1000 XP',
    description: 'Наберите 1000 очков опыта.',
    icon: '⭐',
    check: (s) => s.xp >= 1000,
    progress: (s) => ({ value: Math.min(1000, s.xp), target: 1000 }),
  },
  {
    id: 'magyarul-gondolkodom',
    hu: 'Magyarul gondolkodom',
    ru: 'Я думаю по-венгерски',
    description: '100 реплик в разговорах с ИИ в режиме «Реальная жизнь» — без подсказок и перевода.',
    icon: '🧠',
    check: (s) => s.ai.realLifeTurns >= 100,
    progress: (s) => ({ value: Math.min(100, s.ai.realLifeTurns), target: 100 }),
  },
];

export function evaluateAchievements(s: ProgressData): string[] {
  return ACHIEVEMENTS.filter((a) => !s.achievements[a.id] && a.check(s)).map((a) => a.id);
}
