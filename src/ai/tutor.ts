/**
 * Вызовы ИИ: потоковый чат с преподавателем, ролевые диалоги со структурированным ответом,
 * проверка письменных работ и объяснение ошибок в упражнениях.
 */
import * as z from 'zod/v4';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { AiRefusalError, createClient, currentAiConfig, FALLBACK_BETA } from './client';
import { explainMistakeSystem, scenarioSystem, tutorSystem, writingSystem, type ConversationMode } from './prompts';
import type { Scenario } from '@/content/scenarios';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface StreamHandle {
  done: Promise<string>;
  abort: () => void;
}

function streamText(system: string, messages: ChatTurn[], onText: (snapshot: string) => void, maxTokens = 4000): StreamHandle {
  const cfg = currentAiConfig();
  const client = createClient(cfg);
  const stream = client.beta.messages.stream({
    model: cfg.model,
    max_tokens: maxTokens,
    betas: [FALLBACK_BETA],
    fallbacks: 'default',
    output_config: { effort: 'low' },
    system,
    messages,
  });
  stream.on('text', (_delta, snapshot) => onText(snapshot));
  const done = stream.finalMessage().then((msg) => {
    if (msg.stop_reason === 'refusal') throw new AiRefusalError();
    return msg.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
  });
  return { done, abort: () => stream.abort() };
}

/** Свободный чат с ИИ-преподавателем (потоковый ответ). */
export function streamTutor(history: ChatTurn[], onText: (snapshot: string) => void): StreamHandle {
  return streamText(tutorSystem(), history, onText);
}

export interface MistakeContext {
  task: string;
  expected: string;
  given: string;
  diagnostics: string[];
  explanation?: string;
}

/** «Объясни подробнее» — разбор ошибки в упражнении. */
export function streamExplainMistake(ctx: MistakeContext, onText: (snapshot: string) => void): StreamHandle {
  const user = [
    `Задание: ${ctx.task}`,
    `Правильный ответ: ${ctx.expected}`,
    `Ответ ученика: ${ctx.given || '(пусто)'}`,
    ctx.diagnostics.length ? `Автоматическая проверка заметила: ${ctx.diagnostics.join(' ')}` : '',
    ctx.explanation ? `Пояснение из урока: ${ctx.explanation}` : '',
    'Объясни мою ошибку.',
  ]
    .filter(Boolean)
    .join('\n');
  return streamText(explainMistakeSystem(), [{ role: 'user', content: user }], onText, 3000);
}

/* ───────────── Ролевые диалоги ───────────── */

export const ScenarioReplySchema = z.object({
  reply_hu: z.string(),
  reply_ru: z.string(),
  corrections: z.array(z.object({ wrong: z.string(), correct: z.string(), explanation_ru: z.string() })),
  new_words: z.array(z.object({ hu: z.string(), ru: z.string() })),
  hint_ru: z.string(),
  goal_reached: z.boolean(),
});
export type ScenarioReply = z.infer<typeof ScenarioReplySchema>;

export async function scenarioTurn(sc: Scenario, mode: ConversationMode, history: ChatTurn[], signal?: AbortSignal): Promise<ScenarioReply> {
  const cfg = currentAiConfig();
  const client = createClient(cfg);
  const res = await client.beta.messages.parse(
    {
      model: cfg.model,
      max_tokens: 4000,
      betas: [FALLBACK_BETA],
      fallbacks: 'default',
      output_config: { effort: 'low', format: betaZodOutputFormat(ScenarioReplySchema) },
      system: scenarioSystem(sc, mode),
      messages: history,
    },
    { signal },
  );
  if (res.stop_reason === 'refusal') throw new AiRefusalError();
  if (!res.parsed_output) throw new Error('ИИ вернул ответ в неожиданном формате. Попробуйте ещё раз.');
  return res.parsed_output;
}

/* ───────────── Проверка письма ───────────── */

export const WritingCheckSchema = z.object({
  corrected_text: z.string(),
  errors: z.array(
    z.object({
      fragment: z.string(),
      correction: z.string(),
      type: z.enum(['spelling', 'vowel_length', 'grammar', 'case', 'harmony', 'conjugation', 'word_order', 'vocabulary', 'register', 'style']),
      explanation_ru: z.string(),
    }),
  ),
  overall_ru: z.string(),
  level_estimate: z.enum(['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  score: z.number(),
});
export type WritingCheck = z.infer<typeof WritingCheckSchema>;

export const ERROR_TYPE_LABELS: Record<WritingCheck['errors'][number]['type'], string> = {
  spelling: 'орфография',
  vowel_length: 'долгота гласной',
  grammar: 'грамматика',
  case: 'падеж',
  harmony: 'гармония гласных',
  conjugation: 'спряжение',
  word_order: 'порядок слов',
  vocabulary: 'выбор слова',
  register: '«ты»/«вы»',
  style: 'стиль',
};

export async function checkWriting(task: string, text: string, signal?: AbortSignal): Promise<WritingCheck> {
  const cfg = currentAiConfig();
  const client = createClient(cfg);
  const res = await client.beta.messages.parse(
    {
      model: cfg.model,
      max_tokens: 8000,
      betas: [FALLBACK_BETA],
      fallbacks: 'default',
      output_config: { effort: 'medium', format: betaZodOutputFormat(WritingCheckSchema) },
      system: writingSystem(),
      messages: [{ role: 'user', content: `Задание: ${task || 'свободная тема'}\n\nТекст ученика:\n${text}` }],
    },
    { signal },
  );
  if (res.stop_reason === 'refusal') throw new AiRefusalError();
  if (!res.parsed_output) throw new Error('ИИ вернул ответ в неожиданном формате. Попробуйте ещё раз.');
  return res.parsed_output;
}
