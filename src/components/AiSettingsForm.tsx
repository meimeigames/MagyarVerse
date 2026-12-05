import { useState } from 'react';
import { Eye, EyeOff, PlugZap, ShieldCheck } from 'lucide-react';
import { useStore } from '@/core/store';
import { AI_MODELS, isAiConfigured } from '@/ai/config';
import { Button, Notice, inputClass } from './ui';

/** Подключение Claude: ключ API, модель, прокси, проверка соединения. */
export function AiSettingsForm() {
  const ai = useStore((s) => s.settings.ai);
  const update = useStore((s) => s.updateAiSettings);
  const [showKey, setShowKey] = useState(false);
  const [test, setTest] = useState<{ state: 'idle' | 'loading' | 'ok' | 'error'; text: string }>({ state: 'idle', text: '' });

  const runTest = async () => {
    setTest({ state: 'loading', text: '' });
    const { testConnection, describeAiError, currentAiConfig } = await import('@/ai/client');
    try {
      const reply = await testConnection(currentAiConfig());
      setTest({ state: 'ok', text: reply });
    } catch (e) {
      setTest({ state: 'error', text: describeAiError(e) });
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="ai-key" className="text-sm font-medium">
          Ключ API Anthropic
        </label>
        <div className="flex gap-2">
          <input
            id="ai-key"
            type={showKey ? 'text' : 'password'}
            value={ai.apiKey}
            onChange={(e) => update({ apiKey: e.target.value.trim() })}
            className={inputClass}
            placeholder="sk-ant-…"
            autoComplete="off"
            spellCheck={false}
          />
          <Button variant="secondary" onClick={() => setShowKey((v) => !v)} aria-label={showKey ? 'Скрыть ключ' : 'Показать ключ'}>
            {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
          </Button>
        </div>
        <p className="text-xs text-slate-500">
          Ключ создаётся в консоли Anthropic (console.anthropic.com → API Keys). Оплата запросов идёт с вашего аккаунта Anthropic.
        </p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ai-model" className="text-sm font-medium">
          Модель
        </label>
        <select id="ai-model" value={ai.model} onChange={(e) => update({ model: e.target.value })} className={inputClass}>
          {AI_MODELS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label} — {m.note}
            </option>
          ))}
        </select>
      </div>

      <details className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/50">
        <summary className="cursor-pointer font-medium">Свой прокси-сервер (необязательно)</summary>
        <div className="mt-2 space-y-1.5">
          <input value={ai.baseUrl} onChange={(e) => update({ baseUrl: e.target.value.trim() })} className={inputClass} placeholder="https://ваш-сервер.example/anthropic" spellCheck={false} />
          <p className="text-xs text-slate-500">
            Если указать адрес прокси, совместимого с Anthropic Messages API, запросы пойдут через него, а ключ можно хранить на сервере, а не в браузере. Поле ключа тогда можно оставить пустым.
          </p>
        </div>
      </details>

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => void runTest()} disabled={!isAiConfigured({ apiKey: ai.apiKey, baseUrl: ai.baseUrl, model: ai.model }) || test.state === 'loading'}>
          <PlugZap size={18} /> {test.state === 'loading' ? 'Проверяю…' : 'Проверить подключение'}
        </Button>
        {ai.apiKey && (
          <Button variant="ghost" onClick={() => update({ apiKey: '' })}>
            Удалить ключ
          </Button>
        )}
      </div>
      {test.state === 'ok' && (
        <Notice kind="success" title="Подключено!">
          Ответ модели: «{test.text}»
        </Notice>
      )}
      {test.state === 'error' && <Notice kind="error">{test.text}</Notice>}

      <Notice kind="info" title="Как это работает">
        <p className="flex gap-2">
          <ShieldCheck size={16} className="mt-0.5 shrink-0" />
          Ключ хранится только в этом браузере и не попадает в резервные копии. Запросы отправляются напрямую в Anthropic API (или на ваш прокси) — у MagyarVerse нет своего сервера.
        </p>
        <p>
          Включён серверный резерв (server-side fallback): если выбранная модель откажется отвечать на запрос, Anthropic API автоматически повторит его на резервной модели. Так ответы надёжнее.
        </p>
        <p>Без ключа приложение полностью работает: уроки, проверка ответов, тренажёры, словарь и озвучка не используют ИИ.</p>
      </Notice>
    </div>
  );
}
