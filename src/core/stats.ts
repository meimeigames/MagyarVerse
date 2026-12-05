import { addDays, dayKey } from './dates';

export interface DayStats {
  xp: number;
  lessons: number;
  reviews: number;
  newCards: number;
  correct: number;
  total: number;
  speak: number;
  aiMessages: number;
}

export const emptyDay = (): DayStats => ({
  xp: 0,
  lessons: 0,
  reviews: 0,
  newCards: 0,
  correct: 0,
  total: 0,
  speak: 0,
  aiMessages: 0,
});

/** Текущая и лучшая серия дней с активностью (XP > 0). */
export function computeStreak(daily: Record<string, DayStats>, today: Date = new Date()): { current: number; best: number; activeToday: boolean } {
  const active = (k: string) => (daily[k]?.xp ?? 0) > 0;
  const activeToday = active(dayKey(today));
  let current = 0;
  let cursor = activeToday ? today : addDays(today, -1);
  while (active(dayKey(cursor))) {
    current++;
    cursor = addDays(cursor, -1);
  }
  const keys = Object.keys(daily)
    .filter(active)
    .sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const k of keys) {
    if (prev) {
      const [y, m, d] = prev.split('-').map(Number);
      const next = dayKey(addDays(new Date(y, m - 1, d), 1));
      run = next === k ? run + 1 : 1;
    } else run = 1;
    best = Math.max(best, run);
    prev = k;
  }
  return { current, best: Math.max(best, current), activeToday };
}

/** Уровень пользователя по XP: уровень n требует 50·(n−1)² XP. */
export function levelFromXp(xp: number): { level: number; current: number; next: number; progress: number } {
  const level = Math.floor(Math.sqrt(xp / 50)) + 1;
  const current = 50 * (level - 1) ** 2;
  const next = 50 * level ** 2;
  return { level, current, next, progress: (xp - current) / (next - current) };
}
