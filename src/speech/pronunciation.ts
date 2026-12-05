/**
 * Оценка произношения по результату распознавания речи.
 *
 * Как это работает (и чего это НЕ делает):
 *  - браузер распознаёт сказанное и возвращает несколько вариантов текста;
 *  - мы сравниваем их с эталоном пословно и по буквам;
 *  - если распознаватель «услышал» другое слово (kar вместо kár, szo вместо szó),
 *    значит, звук был произнесён недостаточно чётко — это и показываем ученику.
 * Это не фонетический анализ спектра: оценка отражает, насколько ваша речь понятна
 * автоматическому распознавателю, а он в целом ведёт себя как внимательный слушатель.
 */
import { checkAnswer, type Diagnostic } from '@/hungarian/check';
import { normalizeHu, similarity } from '@/hungarian/text';

export type WordStatus = 'ok' | 'close' | 'missed';

export interface WordScore {
  word: string;
  status: WordStatus;
  heardAs?: string;
}

export interface PronunciationResult {
  score: number;
  heard: string;
  words: WordScore[];
  extra: string[];
  diagnostics: Diagnostic[];
  verdict: 'excellent' | 'good' | 'retry';
}

function alignWords(expected: string[], heard: string[]): { words: WordScore[]; extra: string[]; points: number } {
  const words: WordScore[] = [];
  let pointer = 0;
  let points = 0;
  const used = new Set<number>();
  for (const w of expected) {
    let best = -1;
    let bestSim = 0;
    for (let j = pointer; j < Math.min(heard.length, pointer + 3); j++) {
      const s = similarity(w, heard[j]);
      if (s > bestSim) {
        bestSim = s;
        best = j;
      }
    }
    if (best >= 0 && bestSim === 1) {
      words.push({ word: w, status: 'ok' });
      points += 1;
      used.add(best);
      pointer = best + 1;
    } else if (best >= 0 && bestSim >= 0.6) {
      words.push({ word: w, status: 'close', heardAs: heard[best] });
      points += bestSim * 0.7;
      used.add(best);
      pointer = best + 1;
    } else {
      words.push({ word: w, status: 'missed' });
    }
  }
  const extra = heard.filter((_, i) => !used.has(i));
  return { words, extra, points };
}

export function scorePronunciation(expectedText: string, alternatives: { transcript: string; confidence: number }[]): PronunciationResult {
  const expected = normalizeHu(expectedText).split(' ').filter(Boolean);
  let best: PronunciationResult | null = null;

  for (const alt of alternatives) {
    const heardN = normalizeHu(alt.transcript);
    const heard = heardN.split(' ').filter(Boolean);
    const { words, extra, points } = alignWords(expected, heard);
    const base = expected.length ? points / expected.length : 0;
    const penalty = Math.min(0.2, extra.length * 0.05);
    const score = Math.max(0, Math.round((base - penalty) * 100));

    const diagnostics: Diagnostic[] = [];
    for (const w of words) {
      if (w.status === 'close' && w.heardAs) {
        const r = checkAnswer(w.heardAs, [w.word], { lang: 'hu', strictAccents: true });
        diagnostics.push(
          ...(r.diagnostics.length
            ? r.diagnostics
            : [{ kind: 'other' as const, message: `Вместо «${w.word}» распознано «${w.heardAs}».` }]),
        );
      } else if (w.status === 'missed') {
        diagnostics.push({ kind: 'missing-word', message: `Слово «${w.word}» не распознано. Произнесите его чётче.` });
      }
    }

    const verdict: PronunciationResult['verdict'] = score >= 90 ? 'excellent' : score >= 70 ? 'good' : 'retry';
    const candidate: PronunciationResult = { score, heard: alt.transcript, words, extra, diagnostics, verdict };
    if (!best || candidate.score > best.score) best = candidate;
  }

  return (
    best ?? {
      score: 0,
      heard: '',
      words: expected.map((w) => ({ word: w, status: 'missed' as const })),
      extra: [],
      diagnostics: [{ kind: 'other', message: 'Ничего не распознано.' }],
      verdict: 'retry',
    }
  );
}
