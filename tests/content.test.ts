import { describe, expect, it } from 'vitest';
import { LESSONS, LESSON_ORDER, LEVELS, MODULES, getLesson, getLevelLessonIds, nextLessonId } from '@/content/course';
import { findWord } from '@/content/dictionary';
import { LETTER_BY_KEY } from '@/content/alphabet';
import { SCENARIOS } from '@/content/scenarios';
import { attachSuffix } from '@/hungarian/suffixes';
import { checkAnswer } from '@/hungarian/check';
import type { Block, Exercise } from '@/content/types';

const allExercises = LESSONS.flatMap((l) =>
  l.steps.flatMap((s, i) => (s.kind === 'exercise' ? [{ lesson: l.id, step: i, ex: s.exercise }] : [])),
);
const allBlocks = LESSONS.flatMap((l) => l.steps.flatMap((s) => (s.kind === 'theory' ? s.blocks.map((b) => ({ lesson: l.id, b })) : [])));

describe('структура курса', () => {
  it('уникальные id уроков и правильные модули', () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const m of MODULES) {
      for (const id of m.lessonIds) {
        const l = getLesson(id);
        expect(l, id).toBeDefined();
        expect(l!.moduleId).toBe(m.id);
        expect(l!.level).toBe(m.level);
      }
    }
    expect(LESSON_ORDER.length).toBe(LESSONS.length);
  });

  it('A0 доступен, остальные уровни честно помечены как планируемые', () => {
    expect(LEVELS.find((l) => l.id === 'A0')!.available).toBe(true);
    for (const lvl of LEVELS.filter((l) => l.id !== 'A0')) {
      expect(lvl.available).toBe(false);
      expect(lvl.plannedStage).toBeGreaterThan(1);
      expect(getLevelLessonIds(lvl.id)).toHaveLength(0);
    }
  });

  it('уроки идут по порядку', () => {
    expect(nextLessonId('a0-01')).toBe('a0-02');
    expect(nextLessonId('a0-18')).toBeUndefined();
    LESSONS.forEach((l, i) => expect(l.number).toBe(i + 1));
  });

  it('в каждом уроке есть теория и упражнения', () => {
    for (const l of LESSONS) {
      expect(l.steps.some((s) => s.kind === 'theory'), l.id).toBe(true);
      expect(l.steps.filter((s) => s.kind === 'exercise').length, l.id).toBeGreaterThanOrEqual(8);
    }
  });
});

describe('словарь уроков', () => {
  it('все слова из vocab есть в словаре', () => {
    const missing = LESSONS.flatMap((l) => l.vocab.filter((w) => !findWord(w)).map((w) => `${l.id}: ${w}`));
    expect(missing).toEqual([]);
  });
});

describe('теоретические блоки', () => {
  it('буквы из блоков letters есть в алфавите', () => {
    const bad = allBlocks.flatMap(({ lesson, b }) =>
      b.type === 'letters' ? b.letters.filter((x) => !LETTER_BY_KEY[x]).map((x) => `${lesson}: ${x}`) : [],
    );
    expect(bad).toEqual([]);
  });

  it('таблицы прямоугольные', () => {
    for (const { lesson, b } of allBlocks) {
      if (b.type !== 'table') continue;
      for (const row of (b as Extract<Block, { type: 'table' }>).rows) expect(row.length, lesson).toBe(b.headers.length);
    }
  });
});

function validate(ex: Exercise): string | null {
  switch (ex.type) {
    case 'choice':
    case 'listen':
    case 'qte':
      if (ex.options.length < 2) return 'меньше двух вариантов';
      if (ex.answer < 0 || ex.answer >= ex.options.length) return 'answer вне диапазона';
      if (new Set(ex.options).size !== ex.options.length) return 'повторяющиеся варианты';
      return null;
    case 'input':
    case 'dictation':
      if (!ex.answers.length) return 'нет ответов';
      for (const a of ex.answers) {
        if (!checkAnswer(a, ex.answers, { lang: ex.type === 'input' ? ex.lang : 'hu', strictAccents: true }).correct) {
          return `эталон «${a}» не принимается проверкой`;
        }
      }
      return null;
    case 'match':
      if (ex.pairs.length < 3) return 'меньше трёх пар';
      if (new Set(ex.pairs.map((p) => p[0])).size !== ex.pairs.length) return 'повтор слева';
      if (new Set(ex.pairs.map((p) => p[1])).size !== ex.pairs.length) return 'повтор справа';
      return null;
    case 'build': {
      const norm = (w: string) => w.toLowerCase().replace(/[.,!?]/g, '');
      const words = ex.answer.split(/\s+/);
      if (words.length < 2) return 'слишком короткое предложение';
      const tiles = new Set([...words, ...(ex.distractors ?? [])].map(norm));
      for (const alt of ex.alternatives ?? []) {
        const missing = alt.split(/\s+/).map(norm).filter((w) => !tiles.has(w));
        if (missing.length) return `альтернатива «${alt}» содержит слова, которых нет среди плиток: ${missing.join(', ')}`;
      }
      for (const d of ex.distractors ?? []) if (words.map(norm).includes(norm(d))) return `ловушка «${d}» совпадает со словом ответа`;
      return null;
    }
    case 'ending': {
      const r = attachSuffix(ex.word, ex.suffix);
      if (!r.form) return 'движок не смог образовать форму';
      return null;
    }
    case 'speak':
      return ex.text.trim() ? null : 'пустой текст';
  }
}

describe('упражнения', () => {
  it('все упражнения корректны', () => {
    const errors = allExercises.flatMap(({ lesson, step, ex }) => {
      const e = validate(ex);
      return e ? [`${lesson} шаг ${step} (${ex.type}): ${e}`] : [];
    });
    expect(errors).toEqual([]);
  });

  it('у всех упражнений есть теги', () => {
    for (const { lesson, ex } of allExercises) expect(ex.tags.length, lesson).toBeGreaterThan(0);
  });

  it('окончания в уроке гармонии образуются правильно', () => {
    const forms = allExercises.filter((x) => x.ex.type === 'ending').map((x) => {
      const e = x.ex as Extract<Exercise, { type: 'ending' }>;
      return attachSuffix(e.word, e.suffix).form;
    });
    expect(forms).toEqual(expect.arrayContaining(['házban', 'kertben', 'iskolában', 'orvoshoz', 'székhez', 'tűzhöz', 'boltban', 'kerthez']));
  });
});

describe('сценарии ИИ', () => {
  it('уникальные id и есть первая реплика', () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
    for (const s of SCENARIOS) {
      expect(s.opening.hu.length).toBeGreaterThan(0);
      expect(s.phrases.length).toBeGreaterThan(0);
    }
  });
});

describe('теги навыков', () => {
  it('у каждого тега упражнений есть русское название', async () => {
    const { SKILL_LABELS } = await import('@/core/skills');
    const missing = [...new Set(allExercises.flatMap((x) => x.ex.tags))].filter((t) => !SKILL_LABELS[t]);
    expect(missing).toEqual([]);
  });
});
