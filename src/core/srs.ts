/**
 * Интервальное повторение на алгоритме FSRS (Free Spaced Repetition Scheduler) —
 * современный адаптивный алгоритм, который моделирует стабильность и сложность
 * каждого слова и планирует повтор в момент, когда вероятность вспомнить падает до ~90%.
 */
import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from 'ts-fsrs';

export { Rating, State };
export type { Grade };

export interface SrsCard {
  id: string;
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: State;
  last_review?: string;
  addedAt: string;
  source: 'lesson' | 'dictionary' | 'mistake';
}

const scheduler = fsrs(generatorParameters({ enable_fuzz: true, request_retention: 0.9 }));

function toCard(c: SrsCard): Card {
  return {
    due: new Date(c.due),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review ? new Date(c.last_review) : undefined,
  };
}

function fromCard(card: Card, meta: Pick<SrsCard, 'id' | 'addedAt' | 'source'>): SrsCard {
  return {
    ...meta,
    due: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review ? card.last_review.toISOString() : undefined,
  };
}

export function newSrsCard(id: string, source: SrsCard['source'], now = new Date()): SrsCard {
  return fromCard(createEmptyCard(now), { id, addedAt: now.toISOString(), source });
}

export function reviewSrsCard(c: SrsCard, grade: Grade, now = new Date()): SrsCard {
  const { card } = scheduler.next(toCard(c), now, grade);
  return fromCard(card, c);
}

/** Прогноз интервалов для каждой оценки (для подписей кнопок). */
export function previewIntervals(c: SrsCard, now = new Date()): Record<Grade, number> {
  const preview = scheduler.repeat(toCard(c), now);
  const out = {} as Record<Grade, number>;
  for (const g of [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as Grade[]) {
    out[g] = (preview[g].card.due.getTime() - now.getTime()) / 86_400_000;
  }
  return out;
}

export function isDue(c: SrsCard, now = new Date()): boolean {
  return c.state !== State.New && new Date(c.due).getTime() <= now.getTime();
}

/** Слово считается выученным, если оно перешло в фазу долгосрочного повторения. */
export function isLearned(c: SrsCard): boolean {
  return c.state === State.Review;
}

/** Слово освоено — стабильность памяти больше трёх недель. */
export function isMastered(c: SrsCard): boolean {
  return c.state === State.Review && c.stability >= 21;
}

export function retrievability(c: SrsCard, now = new Date()): number {
  if (c.state === State.New) return 0;
  return scheduler.get_retrievability(toCard(c), now, false);
}
