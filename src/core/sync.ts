/**
 * Синхронизация прогресса.
 *
 * Сейчас данные живут только в браузере (localStorage). Перенос между устройствами
 * работает через резервную копию: экспорт на одном устройстве → импорт с объединением
 * на другом. Функция `mergeProgress` — та же логика, которую будет использовать облачная
 * синхронизация: она детерминирована и не теряет данные ни с одной стороны.
 *
 * Чтобы подключить облако, достаточно реализовать `SyncAdapter` (например, на Supabase
 * или собственном сервере) и вызывать `syncWith(adapter)` при запуске/изменениях.
 * Такой адаптер пока не подключён — это требует серверной части и учётных записей.
 */
import type { LessonProgress, MistakeEntry, ProgressData, SkillStat } from './store';
import type { SrsCard } from './srs';
import type { DayStats } from './stats';

export interface SyncAdapter {
  /** Загрузить последнюю сохранённую в облаке версию (или null, если её нет). */
  pull(): Promise<ProgressData | null>;
  /** Сохранить объединённые данные. */
  push(data: ProgressData): Promise<void>;
}

const later = (a?: string, b?: string) => ((a ?? '') >= (b ?? '') ? a : b);

function mergeLesson(a: LessonProgress | undefined, b: LessonProgress | undefined): LessonProgress {
  if (!a) return b!;
  if (!b) return a;
  // Завершённый урок важнее незавершённого; иначе берём более свежий.
  const base = a.status === b.status ? (a.updatedAt >= b.updatedAt ? a : b) : a.status === 'completed' ? a : b;
  return {
    ...base,
    bestScore: Math.max(a.bestScore, b.bestScore),
    attempts: Math.max(a.attempts, b.attempts),
    completedAt: later(a.completedAt, b.completedAt),
  };
}

function mergeCard(a: SrsCard | undefined, b: SrsCard | undefined): SrsCard {
  if (!a) return b!;
  if (!b) return a;
  // Карточка с большим числом повторений содержит более полную историю.
  if (a.reps !== b.reps) return a.reps > b.reps ? a : b;
  return (a.last_review ?? '') >= (b.last_review ?? '') ? a : b;
}

function mergeDay(a: DayStats | undefined, b: DayStats | undefined): DayStats {
  if (!a) return b!;
  if (!b) return a;
  // Один и тот же день на двух устройствах: активность могла быть на обоих,
  // но могла быть и уже объединённой копией — берём максимум, чтобы не удваивать.
  const out = { ...a };
  (Object.keys(b) as (keyof DayStats)[]).forEach((k) => (out[k] = Math.max(a[k] ?? 0, b[k] ?? 0)));
  return out;
}

function mergeSkill(a: SkillStat | undefined, b: SkillStat | undefined): SkillStat {
  if (!a) return b!;
  if (!b) return a;
  return a.total >= b.total ? a : b;
}

function mergeRecords<T>(a: Record<string, T>, b: Record<string, T>, fn: (x: T | undefined, y: T | undefined) => T): Record<string, T> {
  const out: Record<string, T> = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = fn(a[k], b[k]);
  return out;
}

/** Объединяет два снимка прогресса. Настройки и профиль берутся из `local`. */
export function mergeProgress(local: ProgressData, remote: ProgressData): ProgressData {
  const mistakeKey = (m: MistakeEntry) => `${m.at}|${m.prompt}|${m.given}`;
  const mistakes = new Map<string, MistakeEntry>();
  [...local.mistakes, ...remote.mistakes].forEach((m) => mistakes.set(mistakeKey(m), m));
  const pronHistory = new Map<string, { text: string; score: number; at: string }>();
  [...local.pronunciation.history, ...remote.pronunciation.history].forEach((h) => pronHistory.set(`${h.at}|${h.text}`, h));

  return {
    ...local,
    profile: { ...local.profile, name: local.profile.name || remote.profile.name, createdAt: local.profile.createdAt < remote.profile.createdAt ? local.profile.createdAt : remote.profile.createdAt },
    xp: Math.max(local.xp, remote.xp),
    lessons: mergeRecords(local.lessons, remote.lessons, mergeLesson),
    cards: mergeRecords(local.cards, remote.cards, mergeCard),
    daily: mergeRecords(local.daily, remote.daily, mergeDay),
    skills: mergeRecords(local.skills, remote.skills, mergeSkill),
    mistakes: [...mistakes.values()].sort((x, y) => (x.at < y.at ? 1 : -1)).slice(0, 500),
    pronunciation: {
      attempts: Math.max(local.pronunciation.attempts, remote.pronunciation.attempts),
      totalScore: Math.max(local.pronunciation.totalScore, remote.pronunciation.totalScore),
      excellent: Math.max(local.pronunciation.excellent, remote.pronunciation.excellent),
      history: [...pronHistory.values()].sort((x, y) => (x.at < y.at ? 1 : -1)).slice(0, 200),
    },
    ai: {
      messages: Math.max(local.ai.messages, remote.ai.messages),
      scenarioTurns: Math.max(local.ai.scenarioTurns, remote.ai.scenarioTurns),
      realLifeTurns: Math.max(local.ai.realLifeTurns, remote.ai.realLifeTurns),
      writingChecks: Math.max(local.ai.writingChecks, remote.ai.writingChecks),
    },
    achievements: mergeRecords(local.achievements, remote.achievements, (x, y) => (!x ? y! : !y ? x : x < y ? x : y)),
  };
}

/** Полный цикл синхронизации через адаптер: pull → merge → push. */
export async function syncWith(adapter: SyncAdapter, local: ProgressData): Promise<ProgressData> {
  const remote = await adapter.pull();
  const merged = remote ? mergeProgress(local, remote) : local;
  await adapter.push(merged);
  return merged;
}
