/**
 * Единое хранилище прогресса пользователя.
 *
 * Данные сохраняются локально (localStorage) и работают офлайн. Формат версионирован
 * (поле `schema`) — это позволит подключить облачную синхронизацию (см. src/core/sync.ts)
 * без изменения остального кода.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { dayKey } from './dates';
import { emptyDay, type DayStats } from './stats';
import { newSrsCard, reviewSrsCard, State, type Grade, type SrsCard } from './srs';
import { evaluateAchievements, ACHIEVEMENTS } from './achievements';
import { notify } from './toast';

export const SCHEMA_VERSION = 1;
export const STORAGE_KEY = 'magyarverse:progress';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface AiSettings {
  apiKey: string;
  /** Необязательный адрес прокси, совместимого с Anthropic Messages API. */
  baseUrl: string;
  model: string;
}

export interface Settings {
  dailyGoalXp: number;
  strictAccents: boolean;
  ttsRate: number;
  voiceURI: string;
  autoplayAudio: boolean;
  newCardsPerDay: number;
  theme: ThemeMode;
  showHints: boolean;
  ai: AiSettings;
}

export interface LessonProgress {
  status: 'in_progress' | 'completed';
  /** Очередь шагов (индексы), включая повторно поставленные ошибочные упражнения. */
  queue: number[];
  pos: number;
  /** Результат первой попытки для каждого упражнения. */
  firstTry: Record<number, boolean>;
  bestScore: number;
  lastScore: number;
  attempts: number;
  completedAt?: string;
  updatedAt: string;
}

export interface MistakeEntry {
  at: string;
  source: string;
  tags: string[];
  prompt: string;
  given: string;
  expected: string;
  note?: string;
}

export interface SkillStat {
  correct: number;
  total: number;
  /** Последние 20 результатов: 1 — верно, 0 — ошибка. */
  recent: number[];
  last: string;
}

export interface ProgressData {
  schema: number;
  profile: { name: string; onboarded: boolean; createdAt: string };
  settings: Settings;
  xp: number;
  lessons: Record<string, LessonProgress>;
  cards: Record<string, SrsCard>;
  daily: Record<string, DayStats>;
  skills: Record<string, SkillStat>;
  mistakes: MistakeEntry[];
  pronunciation: { attempts: number; totalScore: number; excellent: number; history: { text: string; score: number; at: string }[] };
  ai: { messages: number; scenarioTurns: number; realLifeTurns: number; writingChecks: number };
  achievements: Record<string, string>;
  lastPath: string;
}

export interface AnswerRecord {
  source: string;
  tags: string[];
  correct: boolean;
  prompt?: string;
  given?: string;
  expected?: string;
  note?: string;
  xp?: number;
}

interface Actions {
  completeOnboarding: (name: string, dailyGoalXp: number) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  updateAiSettings: (patch: Partial<AiSettings>) => void;
  addXp: (amount: number) => void;
  recordAnswer: (r: AnswerRecord) => void;
  startLesson: (id: string, stepCount: number, restart?: boolean) => LessonProgress;
  advanceLesson: (id: string, stepIndex: number, result?: boolean) => void;
  finishLesson: (id: string, scorePercent: number, vocabIds: string[]) => { xp: number; newWords: number };
  addCards: (ids: string[], source: SrsCard['source']) => number;
  removeCard: (id: string) => void;
  reviewCard: (id: string, grade: Grade) => void;
  recordPronunciation: (text: string, score: number) => void;
  recordAi: (kind: 'message' | 'scenario' | 'real-life' | 'writing') => void;
  setLastPath: (path: string) => void;
  importData: (data: ProgressData) => void;
  resetProgress: () => void;
}

export const defaultSettings = (): Settings => ({
  dailyGoalXp: 50,
  strictAccents: true,
  ttsRate: 0.9,
  voiceURI: '',
  autoplayAudio: true,
  newCardsPerDay: 15,
  theme: 'system',
  showHints: true,
  ai: { apiKey: '', baseUrl: '', model: 'claude-opus-5-5' },
});

export const initialData = (): ProgressData => ({
  schema: SCHEMA_VERSION,
  profile: { name: '', onboarded: false, createdAt: new Date().toISOString() },
  settings: defaultSettings(),
  xp: 0,
  lessons: {},
  cards: {},
  daily: {},
  skills: {},
  mistakes: [],
  pronunciation: { attempts: 0, totalScore: 0, excellent: 0, history: [] },
  ai: { messages: 0, scenarioTurns: 0, realLifeTurns: 0, writingChecks: 0 },
  achievements: {},
  lastPath: '/',
});

export type AppStore = ProgressData & Actions;

type SetFn = (fn: (s: AppStore) => Partial<AppStore>) => void;

function today(s: ProgressData): DayStats {
  return s.daily[dayKey()] ?? emptyDay();
}

function withDay(s: ProgressData, patch: (d: DayStats) => DayStats): Record<string, DayStats> {
  return { ...s.daily, [dayKey()]: patch({ ...today(s) }) };
}

/** Проверка достижений после любого изменения прогресса. */
function checkAchievements(get: () => AppStore, set: SetFn) {
  const unlocked = evaluateAchievements(get());
  if (unlocked.length === 0) return;
  const now = new Date().toISOString();
  set((s) => ({ achievements: { ...s.achievements, ...Object.fromEntries(unlocked.map((id) => [id, now])) } }));
  for (const id of unlocked) {
    const a = ACHIEVEMENTS.find((x) => x.id === id);
    if (a) notify({ kind: 'achievement', title: `${a.icon} ${a.hu}`, body: `${a.ru} — ${a.description}` });
  }
}

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialData(),

      completeOnboarding: (name, dailyGoalXp) =>
        set((s) => ({
          profile: { ...s.profile, name: name.trim(), onboarded: true },
          settings: { ...s.settings, dailyGoalXp },
        })),

      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),

      updateAiSettings: (patch) => set((s) => ({ settings: { ...s.settings, ai: { ...s.settings.ai, ...patch } } })),

      addXp: (amount) => {
        if (amount <= 0) return;
        const before = today(get()).xp;
        set((s) => ({ xp: s.xp + amount, daily: withDay(s, (d) => ({ ...d, xp: d.xp + amount })) }));
        const goal = get().settings.dailyGoalXp;
        if (before < goal && before + amount >= goal) {
          notify({ kind: 'success', title: 'Napi cél teljesítve! 🎯', body: `Дневная цель ${goal} XP выполнена.` });
        }
        checkAchievements(get, set);
      },

      recordAnswer: (r) => {
        const now = new Date().toISOString();
        set((s) => {
          const skills = { ...s.skills };
          for (const tag of r.tags) {
            const prev = skills[tag] ?? { correct: 0, total: 0, recent: [], last: now };
            skills[tag] = {
              correct: prev.correct + (r.correct ? 1 : 0),
              total: prev.total + 1,
              recent: [...prev.recent, r.correct ? 1 : 0].slice(-20),
              last: now,
            };
          }
          const mistakes = r.correct
            ? s.mistakes
            : [
                { at: now, source: r.source, tags: r.tags, prompt: r.prompt ?? '', given: r.given ?? '', expected: r.expected ?? '', note: r.note },
                ...s.mistakes,
              ].slice(0, 500);
          return {
            skills,
            mistakes,
            daily: withDay(s, (d) => ({ ...d, correct: d.correct + (r.correct ? 1 : 0), total: d.total + 1 })),
          };
        });
        if (r.correct && r.xp) get().addXp(r.xp);
        else checkAchievements(get, set);
      },

      startLesson: (id, stepCount, restart = false) => {
        const existing = get().lessons[id];
        if (existing && existing.status === 'in_progress' && !restart && existing.pos < existing.queue.length) return existing;
        const fresh: LessonProgress = {
          status: existing?.status === 'completed' ? 'completed' : 'in_progress',
          queue: Array.from({ length: stepCount }, (_, i) => i),
          pos: 0,
          firstTry: {},
          bestScore: existing?.bestScore ?? 0,
          lastScore: existing?.lastScore ?? 0,
          attempts: (existing?.attempts ?? 0) + 1,
          completedAt: existing?.completedAt,
          updatedAt: new Date().toISOString(),
        };
        set((s) => ({ lessons: { ...s.lessons, [id]: fresh } }));
        return fresh;
      },

      advanceLesson: (id, stepIndex, result) =>
        set((s) => {
          const lp = s.lessons[id];
          if (!lp) return {};
          const firstTry = { ...lp.firstTry };
          const queue = [...lp.queue];
          if (result !== undefined) {
            if (!(stepIndex in firstTry)) firstTry[stepIndex] = result;
            // Ошибочное упражнение повторяется в конце урока (не более двух раз).
            const repeats = queue.filter((q) => q === stepIndex).length;
            if (!result && repeats < 3) queue.push(stepIndex);
          }
          return {
            lessons: {
              ...s.lessons,
              [id]: { ...lp, queue, firstTry, pos: lp.pos + 1, updatedAt: new Date().toISOString() },
            },
          };
        }),

      finishLesson: (id, scorePercent, vocabIds) => {
        const lp = get().lessons[id];
        const firstCompletion = !lp || lp.status !== 'completed';
        const xp = firstCompletion ? 30 + Math.round(scorePercent / 5) : 10 + Math.round(scorePercent / 10);
        set((s) => ({
          lessons: {
            ...s.lessons,
            [id]: {
              ...(lp ?? { queue: [], pos: 0, firstTry: {}, attempts: 1, bestScore: 0, lastScore: 0, updatedAt: '' }),
              status: 'completed',
              bestScore: Math.max(lp?.bestScore ?? 0, scorePercent),
              lastScore: scorePercent,
              completedAt: lp?.completedAt ?? new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          },
          daily: withDay(s, (d) => ({ ...d, lessons: d.lessons + 1 })),
        }));
        const newWords = get().addCards(vocabIds, 'lesson');
        get().addXp(xp);
        return { xp, newWords };
      },

      addCards: (ids, source) => {
        let added = 0;
        set((s) => {
          const cards = { ...s.cards };
          for (const id of ids) {
            if (!cards[id]) {
              cards[id] = newSrsCard(id, source);
              added++;
            }
          }
          return { cards };
        });
        return added;
      },

      removeCard: (id) =>
        set((s) => {
          const cards = { ...s.cards };
          delete cards[id];
          return { cards };
        }),

      reviewCard: (id, grade) => {
        const card = get().cards[id];
        if (!card) return;
        const wasNew = card.state === State.New;
        set((s) => ({
          cards: { ...s.cards, [id]: reviewSrsCard(card, grade) },
          daily: withDay(s, (d) => ({ ...d, reviews: d.reviews + 1, newCards: d.newCards + (wasNew ? 1 : 0) })),
        }));
        get().addXp(grade >= 3 ? 3 : 1);
      },

      recordPronunciation: (text, score) => {
        set((s) => ({
          pronunciation: {
            attempts: s.pronunciation.attempts + 1,
            totalScore: s.pronunciation.totalScore + score,
            excellent: s.pronunciation.excellent + (score >= 90 ? 1 : 0),
            history: [{ text, score, at: new Date().toISOString() }, ...s.pronunciation.history].slice(0, 200),
          },
          daily: withDay(s, (d) => ({ ...d, speak: d.speak + 1 })),
        }));
        get().addXp(score >= 70 ? 5 : 2);
      },

      recordAi: (kind) => {
        set((s) => ({
          ai: {
            messages: s.ai.messages + 1,
            scenarioTurns: s.ai.scenarioTurns + (kind === 'scenario' || kind === 'real-life' ? 1 : 0),
            realLifeTurns: s.ai.realLifeTurns + (kind === 'real-life' ? 1 : 0),
            writingChecks: s.ai.writingChecks + (kind === 'writing' ? 1 : 0),
          },
          daily: withDay(s, (d) => ({ ...d, aiMessages: d.aiMessages + 1 })),
        }));
        get().addXp(kind === 'writing' ? 10 : 3);
      },

      setLastPath: (path) => set(() => ({ lastPath: path })),

      importData: (data) => {
        const base = initialData();
        set(() => ({
          ...base,
          ...data,
          settings: { ...base.settings, ...data.settings, ai: { ...base.settings.ai, ...data.settings?.ai, apiKey: get().settings.ai.apiKey } },
          schema: SCHEMA_VERSION,
        }));
      },

      resetProgress: () => {
        const keepSettings = get().settings;
        set(() => ({ ...initialData(), settings: keepSettings }));
      },
    }),
    {
      name: STORAGE_KEY,
      version: SCHEMA_VERSION,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => {
        const { schema, profile, settings, xp, lessons, cards, daily, skills, mistakes, pronunciation, ai, achievements, lastPath } = s;
        return { schema, profile, settings, xp, lessons, cards, daily, skills, mistakes, pronunciation, ai, achievements, lastPath };
      },
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<ProgressData>;
        const base = initialData();
        return {
          ...current,
          ...p,
          settings: { ...base.settings, ...p.settings, ai: { ...base.settings.ai, ...p.settings?.ai } },
          pronunciation: { ...base.pronunciation, ...p.pronunciation },
          ai: { ...base.ai, ...p.ai },
        };
      },
    },
  ),
);

/** Снимок данных для резервной копии (без API-ключа). */
export function exportProgress(): ProgressData & { exportedAt: string; app: string } {
  const s = useStore.getState();
  const { schema, profile, settings, xp, lessons, cards, daily, skills, mistakes, pronunciation, ai, achievements, lastPath } = s;
  return {
    app: 'MagyarVerse',
    exportedAt: new Date().toISOString(),
    schema,
    profile,
    settings: { ...settings, ai: { ...settings.ai, apiKey: '' } },
    xp,
    lessons,
    cards,
    daily,
    skills,
    mistakes,
    pronunciation,
    ai,
    achievements,
    lastPath,
  };
}

export function validateBackup(data: unknown): data is ProgressData {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return typeof d.schema === 'number' && typeof d.xp === 'number' && typeof d.lessons === 'object' && typeof d.cards === 'object';
}

export const todayStats = (s: ProgressData) => s.daily[dayKey()] ?? emptyDay();
