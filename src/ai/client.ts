/**
 * Подключение к Claude (Anthropic API).
 *
 * Приложение работает полностью в браузере, поэтому ИИ-функции используют ключ API,
 * который пользователь вводит сам (хранится только локально на устройстве и не попадает
 * в резервные копии), либо адрес собственного прокси-сервера, который добавляет ключ на своей
 * стороне (VITE_AI_PROXY_URL при сборке или поле «Адрес прокси» в настройках).
 *
 * Во всех запросах включён серверный резерв (server-side fallback): если основная модель
 * отказывается отвечать, API само повторяет запрос на резервной модели.
 */
import Anthropic from '@anthropic-ai/sdk';
import { currentAiConfig, FALLBACK_BETA, isAiConfigured, type AiConfig } from './config';

export { AI_MODELS, FALLBACK_BETA, currentAiConfig, isAiConfigured, type AiConfig } from './config';

export function createClient(cfg: AiConfig = currentAiConfig()): Anthropic {
  if (!isAiConfigured(cfg)) throw new AiNotConfiguredError();
  return new Anthropic({
    // Прокси добавляет ключ сам; SDK требует непустое значение.
    apiKey: cfg.apiKey || 'proxy-managed',
    baseURL: cfg.baseUrl || undefined,
    dangerouslyAllowBrowser: true,
    maxRetries: 2,
  });
}

export class AiNotConfiguredError extends Error {
  constructor() {
    super('ИИ-преподаватель не подключён. Добавьте ключ API в настройках.');
  }
}

export class AiRefusalError extends Error {
  constructor() {
    super('Модель отказалась отвечать на этот запрос. Попробуйте переформулировать.');
  }
}

/** Понятное сообщение об ошибке на русском. */
export function describeAiError(err: unknown): string {
  if (err instanceof AiNotConfiguredError || err instanceof AiRefusalError) return err.message;
  if (err instanceof Anthropic.APIUserAbortError) return 'Запрос остановлен.';
  if (err instanceof Anthropic.AuthenticationError) return 'Ключ API не подходит (ошибка 401). Проверьте ключ в настройках.';
  if (err instanceof Anthropic.PermissionDeniedError) return 'Нет доступа к выбранной модели (ошибка 403). Выберите другую модель в настройках.';
  if (err instanceof Anthropic.NotFoundError) return 'Модель не найдена (ошибка 404). Выберите другую модель в настройках.';
  if (err instanceof Anthropic.RateLimitError) return 'Слишком много запросов (ошибка 429). Подождите минуту и попробуйте снова.';
  if (err instanceof Anthropic.APIConnectionError) return 'Нет соединения с сервером ИИ. Проверьте интернет или адрес прокси.';
  if (err instanceof Anthropic.InternalServerError) return 'Сервер ИИ временно недоступен. Попробуйте позже.';
  if (err instanceof Anthropic.BadRequestError) return `Сервер отклонил запрос: ${err.message}`;
  if (err instanceof Anthropic.APIError) return `Ошибка ИИ (${err.status ?? '—'}): ${err.message}`;
  return err instanceof Error ? err.message : String(err);
}

/** Проверка соединения: короткий запрос к выбранной модели. */
export async function testConnection(cfg: AiConfig): Promise<string> {
  const client = createClient(cfg);
  const res = await client.beta.messages.create({
    model: cfg.model,
    max_tokens: 200,
    betas: [FALLBACK_BETA],
    fallbacks: 'default',
    output_config: { effort: 'low' },
    messages: [{ role: 'user', content: 'Ответь одной короткой фразой по-венгерски с переводом на русский: поприветствуй ученика.' }],
  });
  if (res.stop_reason === 'refusal') throw new AiRefusalError();
  return res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('').trim();
}
