import type { Block, Exercise, ExampleItem, Step } from './types';

export const theory = (title: string, ...blocks: Block[]): Step => ({ kind: 'theory', title, blocks });
export const ex = (exercise: Exercise): Step => ({ kind: 'exercise', exercise });

export const text = (md: string): Block => ({ type: 'text', md: md.trim() });

export const tip = (variant: 'info' | 'warning' | 'russian' | 'culture', title: string, md: string): Block => ({
  type: 'tip',
  variant,
  title,
  md: md.trim(),
});

/** examples([['Szia!', 'Привет!'], ['Jó napot!', 'Добрый день!', 'вежливо']]) */
export const examples = (items: [string, string, string?][], title?: string): Block => ({
  type: 'examples',
  title,
  items: items.map(([hu, ru, note]): ExampleItem => ({ hu, ru, note })),
});

export const table = (headers: string[], rows: string[][], opts: { title?: string; huColumns?: number[] } = {}): Block => ({
  type: 'table',
  headers,
  rows,
  ...opts,
});

export const dialogue = (lines: [string, string, string][], title?: string): Block => ({
  type: 'dialogue',
  title,
  lines: lines.map(([speaker, hu, ru]) => ({ speaker, hu, ru })),
});

export const pairs = (items: [string, string, string, string][], title?: string): Block => ({
  type: 'minimalPairs',
  title,
  pairs: items.map(([ahu, aru, bhu, bru]) => ({ a: { hu: ahu, ru: aru }, b: { hu: bhu, ru: bru } })),
});
