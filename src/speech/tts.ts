/**
 * Озвучка венгерского текста через Web Speech API (speechSynthesis).
 *
 * Качество зависит от голосов, установленных в системе/браузере. Если венгерского
 * голоса нет, браузер прочитает текст другим голосом — приложение предупреждает об этом
 * пользователя (см. useVoices().hasHungarian).
 */
import { useEffect, useState } from 'react';
import { useStore } from '@/core/store';

export const ttsSupported = (): boolean => typeof window !== 'undefined' && 'speechSynthesis' in window;

let cachedVoices: SpeechSynthesisVoice[] = [];
const listeners = new Set<() => void>();

function refreshVoices() {
  if (!ttsSupported()) return;
  cachedVoices = window.speechSynthesis.getVoices();
  listeners.forEach((l) => l());
}

if (ttsSupported()) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

export function hungarianVoices(): SpeechSynthesisVoice[] {
  return cachedVoices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('hu'));
}

function pickVoice(voiceURI: string): SpeechSynthesisVoice | undefined {
  const hu = hungarianVoices();
  return hu.find((v) => v.voiceURI === voiceURI) ?? hu.find((v) => /natural|online|neural/i.test(v.name)) ?? hu[0];
}

export interface SpeakOptions {
  /** Множитель к скорости из настроек (0.6 — медленно, 1 — обычно, 1.25 — быстро). */
  rate?: number;
  onEnd?: () => void;
}

let currentUtterance: SpeechSynthesisUtterance | null = null;

/** Озвучить венгерский текст. Возвращает Promise, который завершается по окончании речи. */
export function speak(text: string, opts: SpeakOptions = {}): Promise<void> {
  return new Promise((resolve) => {
    if (!ttsSupported() || !text.trim()) {
      resolve();
      return;
    }
    const { ttsRate, voiceURI } = useStore.getState().settings;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'hu-HU';
    const voice = pickVoice(voiceURI);
    if (voice) u.voice = voice;
    u.rate = Math.min(2, Math.max(0.3, ttsRate * (opts.rate ?? 1)));
    const done = () => {
      if (currentUtterance === u) currentUtterance = null;
      opts.onEnd?.();
      resolve();
    };
    u.onend = done;
    u.onerror = done;
    currentUtterance = u;
    synth.speak(u);
  });
}

export function stopSpeaking() {
  if (ttsSupported()) window.speechSynthesis.cancel();
}

/** Хук: список голосов и наличие венгерского голоса (обновляется при загрузке голосов). */
export function useVoices() {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    refreshVoices();
    return () => {
      listeners.delete(l);
    };
  }, []);
  const hu = hungarianVoices();
  return { supported: ttsSupported(), voices: hu, hasHungarian: hu.length > 0, loaded: cachedVoices.length > 0 };
}
