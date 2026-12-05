import type { SuffixId } from '@/hungarian/suffixes';

export type CefrLevel = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

/* ───────────── Теоретические блоки ───────────── */

export interface ExampleItem {
  hu: string;
  ru: string;
  note?: string;
}

export type Block =
  /** Текст с мини-разметкой: **жирный**, *курсив*, [[венгерское слово]] (кликабельно — озвучка), списки «- ». */
  | { type: 'text'; md: string }
  | { type: 'examples'; title?: string; items: ExampleItem[] }
  | { type: 'tip'; variant: 'info' | 'warning' | 'russian' | 'culture'; title: string; md: string }
  | { type: 'table'; title?: string; headers: string[]; rows: string[][]; huColumns?: number[] }
  | { type: 'letters'; letters: string[] }
  | { type: 'minimalPairs'; title?: string; pairs: { a: ExampleItem; b: ExampleItem }[] }
  | { type: 'dialogue'; title?: string; lines: { speaker: string; hu: string; ru: string }[] }
  | { type: 'suffixDemo'; suffix: SuffixId; words: string[] };

/* ───────────── Упражнения ───────────── */

interface ExerciseBase {
  /** Теги навыков для статистики слабых мест (напр. 'greetings', 'pron.vowel-length'). */
  tags: string[];
  /** Объяснение, которое показывается после ответа. */
  explanation?: string;
}

export interface ChoiceExercise extends ExerciseBase {
  type: 'choice';
  prompt: string;
  /** Венгерский текст в задании (озвучивается). */
  hu?: string;
  options: string[];
  answer: number;
  /** Язык вариантов — для озвучки венгерских вариантов. */
  optionsLang?: 'hu' | 'ru';
}

export interface InputExercise extends ExerciseBase {
  type: 'input';
  prompt: string;
  hu?: string;
  /** Все допустимые ответы. */
  answers: string[];
  lang: 'hu' | 'ru';
  placeholder?: string;
  hint?: string;
}

export interface ListenExercise extends ExerciseBase {
  type: 'listen';
  /** Что звучит (венгерский). */
  audio: string;
  prompt?: string;
  options: string[];
  answer: number;
  optionsLang?: 'hu' | 'ru';
}

export interface DictationExercise extends ExerciseBase {
  type: 'dictation';
  audio: string;
  answers: string[];
  ru?: string;
}

export interface MatchExercise extends ExerciseBase {
  type: 'match';
  prompt?: string;
  /** Пары [венгерский, русский]. */
  pairs: [string, string][];
}

export interface BuildExercise extends ExerciseBase {
  type: 'build';
  /** Русское предложение. */
  prompt: string;
  /** Правильный венгерский вариант. */
  answer: string;
  /** Другие допустимые порядки слов. */
  alternatives?: string[];
  /** Слова-ловушки. */
  distractors?: string[];
}

export interface SpeakExercise extends ExerciseBase {
  type: 'speak';
  text: string;
  ru: string;
}

export interface EndingExercise extends ExerciseBase {
  type: 'ending';
  word: string;
  ru: string;
  suffix: SuffixId;
  /** Контекст задания: «Где? В ...». */
  prompt?: string;
}

export interface QteExercise extends ExerciseBase {
  type: 'qte';
  /** Описание ситуации на русском. */
  situation: string;
  /** Реплика собеседника на венгерском (озвучивается). */
  line: string;
  lineRu: string;
  options: string[];
  answer: number;
  seconds: number;
}

export type Exercise =
  | ChoiceExercise
  | InputExercise
  | ListenExercise
  | DictationExercise
  | MatchExercise
  | BuildExercise
  | SpeakExercise
  | EndingExercise
  | QteExercise;

export type ExerciseType = Exercise['type'];

/* ───────────── Уроки и курс ───────────── */

export type Step =
  | { kind: 'theory'; title: string; blocks: Block[] }
  | { kind: 'exercise'; exercise: Exercise };

export interface Lesson {
  id: string;
  level: CefrLevel;
  moduleId: string;
  /** Номер урока внутри уровня. */
  number: number;
  title: string;
  subtitle: string;
  goals: string[];
  /** Венгерские слова (как в словаре), которые попадают в карточки после урока. */
  vocab: string[];
  /** Примерная длительность в минутах. */
  minutes: number;
  steps: Step[];
  /** Итоговый тест модуля/уровня. */
  isTest?: boolean;
}

export interface CourseModule {
  id: string;
  level: CefrLevel;
  title: string;
  description: string;
  lessonIds: string[];
}

export interface LevelInfo {
  id: CefrLevel;
  title: string;
  subtitle: string;
  description: string;
  topics: string[];
  /** Доступен ли уровень в текущей версии. */
  available: boolean;
  /** На каком этапе разработки появится. */
  plannedStage?: number;
}

/* ───────────── Словарь ───────────── */

export type PartOfSpeech =
  | 'n'
  | 'v'
  | 'adj'
  | 'adv'
  | 'num'
  | 'pron'
  | 'interj'
  | 'phr'
  | 'conj'
  | 'post'
  | 'part';

export interface WordEntry {
  /** Уникальный идентификатор: «венгерское слово#часть речи». */
  id: string;
  hu: string;
  ru: string;
  pos: PartOfSpeech;
  level: CefrLevel;
  categories: string[];
  example?: ExampleItem;
  /** Грамматические формы (мн. ч., вин. п., спряжение) — вручную выверенные. */
  forms?: string;
  note?: string;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
}
