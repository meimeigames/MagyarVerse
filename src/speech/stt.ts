/**
 * Распознавание речи через Web Speech API (SpeechRecognition).
 *
 * Ограничения (честно показываются в интерфейсе):
 *  - работает в Chrome, Edge, Safari и браузерах на их основе; в Firefox — нет;
 *  - в Chrome/Edge звук отправляется на серверы распознавания браузера — нужен интернет;
 *  - распознаватель показывает, какие слова он «услышал», но не даёт фонетического анализа.
 */

interface RecognitionAlternative {
  transcript: string;
  confidence: number;
}
interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<RecognitionAlternative> & { isFinal: boolean }>;
}
interface RecognitionErrorEvent {
  error: string;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecognitionResultEvent) => void) | null;
  onerror: ((e: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

function getCtor(): RecognitionCtor | undefined {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

export const sttSupported = (): boolean => !!getCtor();

export interface SttResult {
  alternatives: RecognitionAlternative[];
}

export class SttError extends Error {
  constructor(
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

const ERROR_TEXT: Record<string, string> = {
  'no-speech': 'Речь не услышана. Говорите чуть громче и ближе к микрофону.',
  'audio-capture': 'Микрофон не найден или занят другим приложением.',
  'not-allowed': 'Нет доступа к микрофону. Разрешите его в настройках браузера (значок замка в адресной строке).',
  'service-not-allowed': 'Браузер не разрешает распознавание речи на этой странице.',
  network: 'Распознавание речи требует интернета (браузер отправляет звук на свой сервер).',
  'language-not-supported': 'Браузер не поддерживает распознавание венгерского языка.',
  aborted: 'Запись остановлена.',
};

export interface SttSession {
  result: Promise<SttResult>;
  stop: () => void;
}

/** Начать распознавание одной фразы на венгерском. */
export function recognizeOnce(lang = 'hu-HU', maxAlternatives = 5): SttSession {
  const Ctor = getCtor();
  if (!Ctor) {
    return {
      result: Promise.reject(new SttError('unsupported', 'Ваш браузер не поддерживает распознавание речи. Используйте Chrome, Edge или Safari.')),
      stop: () => {},
    };
  }
  const rec = new Ctor();
  rec.lang = lang;
  rec.interimResults = false;
  rec.maxAlternatives = maxAlternatives;
  rec.continuous = false;

  let settled = false;
  const result = new Promise<SttResult>((resolve, reject) => {
    let alternatives: RecognitionAlternative[] = [];
    rec.onresult = (e) => {
      const res = e.results[0];
      alternatives = Array.from({ length: res.length }, (_, i) => ({ transcript: res[i].transcript, confidence: res[i].confidence }));
    };
    rec.onerror = (e) => {
      if (settled) return;
      settled = true;
      reject(new SttError(e.error, ERROR_TEXT[e.error] ?? `Ошибка распознавания: ${e.error}`));
    };
    rec.onend = () => {
      if (settled) return;
      settled = true;
      if (alternatives.length) resolve({ alternatives });
      else reject(new SttError('no-speech', ERROR_TEXT['no-speech']));
    };
  });
  try {
    rec.start();
  } catch (err) {
    settled = true;
    return { result: Promise.reject(new SttError('start-failed', String(err))), stop: () => {} };
  }
  return { result, stop: () => rec.stop() };
}
