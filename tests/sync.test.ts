import { describe, expect, it } from 'vitest';
import { mergeProgress } from '@/core/sync';
import { emptyDay } from '@/core/stats';
import { newSrsCard, reviewSrsCard, Rating } from '@/core/srs';
import type { ProgressData } from '@/core/store';

function snapshot(patch: Partial<ProgressData> = {}): ProgressData {
  return {
    schema: 1,
    profile: { name: 'A', onboarded: true, createdAt: '2026-01-01T00:00:00.000Z' },
    settings: {
      dailyGoalXp: 50,
      strictAccents: true,
      ttsRate: 0.9,
      voiceURI: '',
      autoplayAudio: true,
      newCardsPerDay: 15,
      theme: 'system',
      showHints: true,
      ai: { apiKey: '', baseUrl: '', model: 'claude-opus-5-5' },
    },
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
    ...patch,
  };
}

const lesson = (status: 'in_progress' | 'completed', updatedAt: string, bestScore: number) => ({
  status,
  queue: [0, 1],
  pos: status === 'completed' ? 2 : 1,
  firstTry: {},
  bestScore,
  lastScore: bestScore,
  attempts: 1,
  updatedAt,
  ...(status === 'completed' ? { completedAt: updatedAt } : {}),
});

describe('mergeProgress — перенос прогресса между устройствами', () => {
  it('объединяет уроки: завершённый важнее незавершённого, лучший результат сохраняется', () => {
    const a = snapshot({ lessons: { l1: lesson('completed', '2026-02-01', 80), l2: lesson('in_progress', '2026-02-05', 0) } });
    const b = snapshot({ lessons: { l1: lesson('in_progress', '2026-03-01', 95), l3: lesson('completed', '2026-02-02', 100) } });
    const m = mergeProgress(a, b);
    expect(m.lessons.l1.status).toBe('completed');
    expect(m.lessons.l1.bestScore).toBe(95);
    expect(Object.keys(m.lessons).sort()).toEqual(['l1', 'l2', 'l3']);
  });

  it('берёт карточку с более полной историей повторений', () => {
    const fresh = newSrsCard('w1', 'lesson', new Date('2026-01-01'));
    const reviewed = reviewSrsCard(fresh, Rating.Good, new Date('2026-01-02'));
    const m = mergeProgress(snapshot({ cards: { w1: fresh } }), snapshot({ cards: { w1: reviewed, w2: fresh } }));
    expect(m.cards.w1.reps).toBe(reviewed.reps);
    expect(m.cards.w2).toBeDefined();
  });

  it('не удваивает дневную статистику и сохраняет настройки локального устройства', () => {
    const day = { ...emptyDay(), xp: 30, total: 10, correct: 8 };
    const a = snapshot({ xp: 100, daily: { '2026-02-01': day } });
    const b = snapshot({ xp: 120, daily: { '2026-02-01': { ...day, xp: 40 } }, settings: { ...a.settings, dailyGoalXp: 200 } });
    const m = mergeProgress(a, b);
    expect(m.daily['2026-02-01'].xp).toBe(40);
    expect(m.xp).toBe(120);
    expect(m.settings.dailyGoalXp).toBe(50);
  });

  it('объединяет ошибки без дублей и сохраняет самую раннюю дату достижения', () => {
    const mistake = { at: '2026-02-01T10:00:00Z', source: 'l1', tags: ['vocab'], prompt: 'p', given: 'x', expected: 'y' };
    const a = snapshot({ mistakes: [mistake], achievements: { first: '2026-02-03' } });
    const b = snapshot({ mistakes: [mistake, { ...mistake, at: '2026-02-02T10:00:00Z' }], achievements: { first: '2026-02-01', other: '2026-02-04' } });
    const m = mergeProgress(a, b);
    expect(m.mistakes).toHaveLength(2);
    expect(m.mistakes[0].at > m.mistakes[1].at).toBe(true);
    expect(m.achievements).toEqual({ first: '2026-02-01', other: '2026-02-04' });
  });
});
