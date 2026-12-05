/**
 * Настройки подключения ИИ без загрузки SDK (чтобы основной бандл оставался лёгким).
 */
import { useStore } from '@/core/store';

export const AI_MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5', note: 'лучшее качество объяснений (рекомендуется)' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5', note: 'быстрее и дешевле' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5', note: 'самый быстрый и дешёвый' },
] as const;

export const FALLBACK_BETA = 'server-side-fallback-2026-07-01';

const ENV_PROXY = (import.meta.env.VITE_AI_PROXY_URL as string | undefined)?.trim() ?? '';

export interface AiConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
}

export function currentAiConfig(): AiConfig {
  const { ai } = useStore.getState().settings;
  return { apiKey: ai.apiKey.trim(), baseUrl: ai.baseUrl.trim() || ENV_PROXY, model: ai.model || AI_MODELS[0].id };
}

/** ИИ доступен, если есть ключ или прокси. */
export function isAiConfigured(cfg: AiConfig = currentAiConfig()): boolean {
  return !!cfg.apiKey || !!cfg.baseUrl;
}

/** Хук: подключён ли ИИ (ключ в настройках или прокси). */
export function useAiConfigured(): boolean {
  return useStore((s) => !!s.settings.ai.apiKey.trim() || !!s.settings.ai.baseUrl.trim() || !!ENV_PROXY);
}
