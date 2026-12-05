import type { CefrLevel, CourseModule, Lesson, LevelInfo } from './types';
import { L01, L02 } from './a0/m1-intro';
import { L03, L04, L05, L06, L07, L08 } from './a0/m2-alphabet';
import { L09, L10, L11 } from './a0/m3-conversation';
import { L12, L13, L14 } from './a0/m4-numbers-time';
import { L15, L16, L17, L18 } from './a0/m5-sentences';

/**
 * Программа курса A0–C2.
 *
 * Уровень считается доступным, только если его уроки реально написаны.
 * Для остальных уровней показывается честная программа тем и этап, на котором они появятся.
 */
export const LEVELS: LevelInfo[] = [
  {
    id: 'A0',
    title: 'A0 — Старт с нуля',
    subtitle: 'Звуки, буквы, первые фразы',
    description:
      'Знакомство с языком, полный алфавит и произношение, приветствия и знакомство, числа и время, первые предложения и гармония гласных.',
    topics: ['Что такое венгерский', 'Алфавит и 14 гласных', 'Долгота звуков', 'Приветствия, «ты» и «вы»', 'Знакомство', 'Числа, цены, время', 'Артикли и глагол «быть»', 'Гармония гласных'],
    available: true,
  },
  {
    id: 'A1',
    title: 'A1 — Первые шаги',
    subtitle: 'Простое общение в быту',
    description: 'Основные падежи, настоящее время, множественное число, притяжательные формы и повседневные ситуации.',
    topics: [
      'Множественное число (-k)',
      'Винительный падеж (-t)',
      'Настоящее время: неопределённое спряжение',
      'Глаголы на -ik',
      'Пространственные падежи: где? куда? откуда?',
      'Притяжательные окончания (házam, házad…)',
      '«У меня есть» — van nekem',
      'Магазин, кафе, транспорт, квартира',
    ],
    available: false,
    plannedStage: 2,
  },
  {
    id: 'A2',
    title: 'A2 — Базовый уровень',
    subtitle: 'Уверенно в повседневной жизни',
    description: 'Прошедшее время, определённое спряжение, глагольные приставки, работа с документами и жизнь в Венгрии.',
    topics: [
      'Определённое и неопределённое спряжение',
      'Прошедшее время',
      'Глагольные приставки (meg-, el-, ki-, be-…)',
      'Будущее время с fog',
      'Повелительное наклонение',
      'Послелоги',
      'Врач, аптека, банк, документы',
    ],
    available: false,
    plannedStage: 3,
  },
  {
    id: 'B1',
    title: 'B1 — Средний уровень',
    subtitle: 'Свободное общение на знакомые темы',
    description: 'Условное наклонение, сложные предложения, порядок слов и фокус, работа и учёба.',
    topics: ['Условное наклонение (-na/-ne)', 'Сложноподчинённые предложения', 'Фокус и порядок слов', 'Причастия', 'Работа и собеседование', 'Учёба в Венгрии'],
    available: false,
    plannedStage: 4,
  },
  {
    id: 'B2',
    title: 'B2 — Выше среднего',
    subtitle: 'Сложные темы и аргументация',
    description: 'Деепричастия, каузативы, пассивные конструкции, публицистика и деловой язык.',
    topics: ['Каузативные глаголы (-at/-et, -tat/-tet)', 'Деепричастия (-va/-ve)', 'Безличные конструкции', 'Деловая переписка', 'Новости и публицистика'],
    available: false,
    plannedStage: 5,
  },
  {
    id: 'C1',
    title: 'C1 — Продвинутый',
    subtitle: 'Свободное владение',
    description: 'Стилистика, идиомы, литература, академический венгерский.',
    topics: ['Идиомы и фразеология', 'Стилистические регистры', 'Академическое письмо', 'Венгерская литература'],
    available: false,
    plannedStage: 6,
  },
  {
    id: 'C2',
    title: 'C2 — Уровень носителя',
    subtitle: 'Magyarul gondolkodom',
    description: 'Диалекты, архаизмы, юмор, игра слов и тонкие нюансы языка.',
    topics: ['Диалекты', 'Архаизмы и старый венгерский', 'Юмор и игра слов', 'Редкие грамматические конструкции'],
    available: false,
    plannedStage: 7,
  },
];

export const MODULES: CourseModule[] = [
  {
    id: 'a0-m1',
    level: 'A0',
    title: 'Знакомство с венгерским',
    description: 'Откуда взялся язык, чем он отличается от русского и первые фразы.',
    lessonIds: ['a0-01', 'a0-02'],
  },
  {
    id: 'a0-m2',
    level: 'A0',
    title: 'Алфавит и произношение',
    description: 'Все 44 буквы, 14 гласных, долгие звуки, буквосочетания и ударение.',
    lessonIds: ['a0-03', 'a0-04', 'a0-05', 'a0-06', 'a0-07', 'a0-08'],
  },
  {
    id: 'a0-m3',
    level: 'A0',
    title: 'Первые разговоры',
    description: 'Приветствия, вежливость, знакомство и фразы-спасатели.',
    lessonIds: ['a0-09', 'a0-10', 'a0-11'],
  },
  {
    id: 'a0-m4',
    level: 'A0',
    title: 'Числа и время',
    description: 'Числа до тысячи, цены, время и дни недели.',
    lessonIds: ['a0-12', 'a0-13', 'a0-14'],
  },
  {
    id: 'a0-m5',
    level: 'A0',
    title: 'Первые предложения',
    description: 'Артикли, глагол «быть», гармония гласных и итоговый тест.',
    lessonIds: ['a0-15', 'a0-16', 'a0-17', 'a0-18'],
  },
];

export const LESSONS: Lesson[] = [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14, L15, L16, L17, L18];

const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]));
const MODULE_BY_ID = new Map(MODULES.map((m) => [m.id, m]));

export function getLesson(id: string): Lesson | undefined {
  return LESSON_BY_ID.get(id);
}

export function getModule(id: string): CourseModule | undefined {
  return MODULE_BY_ID.get(id);
}

export function getLevel(id: CefrLevel): LevelInfo | undefined {
  return LEVELS.find((l) => l.id === id);
}

export function getModulesOfLevel(level: CefrLevel): CourseModule[] {
  return MODULES.filter((m) => m.level === level);
}

export function getLevelLessonIds(level: CefrLevel): string[] {
  return getModulesOfLevel(level).flatMap((m) => m.lessonIds);
}

export function getModuleLessonIds(moduleId: string): string[] {
  return MODULE_BY_ID.get(moduleId)?.lessonIds ?? [];
}

/** Порядок всех уроков курса. */
export const LESSON_ORDER: string[] = MODULES.flatMap((m) => m.lessonIds);

export function nextLessonId(id: string): string | undefined {
  const i = LESSON_ORDER.indexOf(id);
  return i >= 0 ? LESSON_ORDER[i + 1] : undefined;
}

/** Порог прохождения итогового теста (доля верных с первой попытки). */
export const TEST_PASS_PERCENT = 70;

/**
 * Первый урок, который ещё не завершён.
 * `isCompleted` передаётся снаружи, чтобы курс не зависел от хранилища.
 */
export function firstUnfinishedLesson(isCompleted: (id: string) => boolean): string | undefined {
  return LESSON_ORDER.find((id) => !isCompleted(id));
}

export function totalExercises(lesson: Lesson): number {
  return lesson.steps.filter((s) => s.kind === 'exercise').length;
}
