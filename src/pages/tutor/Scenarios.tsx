import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Flag, Keyboard, Lightbulb, Mic, Send } from 'lucide-react';
import { SCENARIOS, type Scenario } from '@/content/scenarios';
import { describeAiError } from '@/ai/client';
import { scenarioTurn, type ChatTurn, type ScenarioReply } from '@/ai/tutor';
import type { ConversationMode } from '@/ai/prompts';
import { useStore } from '@/core/store';
import { speak, stopSpeaking } from '@/speech/tts';
import { recognizeOnce, sttSupported } from '@/speech/stt';
import { AudioButton, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Badge, Button, Card, Notice, Segmented, cx, inputClass } from '@/components/ui';

/** Служебная первая реплика: API требует, чтобы диалог начинался с пользователя. */
const START_STUB = '(Сцена начинается. Ученик готов. Начни разговор своей первой репликой.)';

type Turn =
  | { role: 'assistant'; hu: string; ru: string; reply?: ScenarioReply }
  | { role: 'user'; text: string; corrections?: ScenarioReply['corrections'] };

export function Scenarios() {
  const [active, setActive] = useState<{ sc: Scenario; mode: ConversationMode } | null>(null);
  const [mode, setMode] = useState<ConversationMode>('learning');

  if (active) return <Conversation key={active.sc.id + active.mode} scenario={active.sc} mode={active.mode} onExit={() => setActive(null)} />;

  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">Режим разговора</h2>
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: 'learning', label: '🎓 Обучение' },
              { value: 'real-life', label: '🌍 Реальная жизнь' },
            ]}
          />
        </div>
        <p className="text-sm text-slate-500">
          {mode === 'learning'
            ? 'Собеседник говорит медленно и просто, сразу исправляет ошибки, показывает перевод, подсказывает, что сказать дальше.'
            : 'Собеседник ведёт себя как настоящий венгр: естественный темп и разговорные выражения, никаких подсказок и перевода во время разговора. Разбор ошибок — после завершения.'}
        </p>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {SCENARIOS.map((sc) => (
          <button key={sc.id} onClick={() => setActive({ sc, mode })} className="text-left">
            <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between gap-2">
                <span className="text-3xl">{sc.icon}</span>
                <Badge color="brand">{sc.level}</Badge>
              </div>
              <h3 className="mt-2 font-semibold">{sc.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{sc.description}</p>
            </Card>
          </button>
        ))}
      </div>
    </div>
  );
}

function Conversation({ scenario: sc, mode, onExit }: { scenario: Scenario; mode: ConversationMode; onExit: () => void }) {
  const recordAi = useStore((s) => s.recordAi);
  const autoplay = useStore((s) => s.settings.autoplayAudio);
  const [turns, setTurns] = useState<Turn[]>([{ role: 'assistant', hu: sc.opening.hu, ru: sc.opening.ru }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);
  const [goal, setGoal] = useState(false);
  const [showRu, setShowRu] = useState(mode === 'learning');
  const [showPhrases, setShowPhrases] = useState(mode === 'learning');
  const [kbd, setKbd] = useState(false);
  const [listening, setListening] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const learning = mode === 'learning';

  useEffect(() => {
    if (autoplay) void speak(sc.opening.hu, { rate: learning ? 0.85 : 1 });
    return () => {
      abortRef.current?.abort();
      stopSpeaking();
    };
  }, [autoplay, learning, sc.opening.hu]);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turns, busy]);

  const toHistory = (list: Turn[]): ChatTurn[] => [
    { role: 'user', content: START_STUB },
    ...list.map((t): ChatTurn => (t.role === 'assistant' ? { role: 'assistant', content: t.hu } : { role: 'user', content: t.text })),
  ];

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy || finished) return;
    setInput('');
    setError('');
    const next: Turn[] = [...turns, { role: 'user', text: content }];
    setTurns(next);
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const reply = await scenarioTurn(sc, mode, toHistory(next), ctrl.signal);
      setTurns((cur) => {
        const copy = [...cur];
        const last = copy[copy.length - 1];
        if (last?.role === 'user') copy[copy.length - 1] = { ...last, corrections: reply.corrections };
        return [...copy, { role: 'assistant', hu: reply.reply_hu, ru: reply.reply_ru, reply }];
      });
      recordAi(learning ? 'scenario' : 'real-life');
      if (reply.goal_reached) setGoal(true);
      if (autoplay) void speak(reply.reply_hu, { rate: learning ? 0.85 : 1 });
    } catch (e) {
      if (!ctrl.signal.aborted) {
        setError(describeAiError(e));
        // Возвращаем текст в поле ввода, чтобы можно было повторить.
        setTurns(turns);
        setInput(content);
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  const dictate = () => {
    setListening(true);
    const s = recognizeOnce('hu-HU', 1);
    s.result
      .then((r) => setInput((v) => (v ? v + ' ' : '') + r.alternatives[0].transcript))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Не удалось распознать речь.'))
      .finally(() => setListening(false));
  };

  const lastReply = [...turns].reverse().find((t): t is Extract<Turn, { role: 'assistant' }> => t.role === 'assistant')?.reply;
  const userTurns = turns.filter((t): t is Extract<Turn, { role: 'user' }> => t.role === 'user');
  const allCorrections = userTurns.flatMap((t) => (t.corrections ?? []).map((c) => ({ ...c, said: t.text })));
  const allWords = new Map<string, string>();
  turns.forEach((t) => t.role === 'assistant' && t.reply?.new_words.forEach((w) => allWords.set(w.hu, w.ru)));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" onClick={onExit}>
          <ArrowLeft size={18} /> Все сценарии
        </Button>
        <div className="flex items-center gap-2">
          <Badge color={learning ? 'brand' : 'violet'}>{learning ? 'Обучение' : 'Реальная жизнь'}</Badge>
          {!finished && (
            <Button variant="secondary" size="sm" onClick={() => setShowRu((v) => !v)}>
              {showRu ? <EyeOff size={16} /> : <Eye size={16} />} Перевод
            </Button>
          )}
        </div>
      </div>

      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <span className="text-2xl">{sc.icon}</span> {sc.title}
        </h2>
        <p className="text-sm">
          <span className="font-medium">Ваша задача:</span> {sc.goal}
        </p>
        <button onClick={() => setShowPhrases((v) => !v)} className="text-sm text-brand-600 hover:underline dark:text-brand-400">
          {showPhrases ? 'Скрыть полезные фразы' : 'Показать полезные фразы'}
        </button>
        {showPhrases && (
          <ul className="grid gap-1 sm:grid-cols-2">
            {sc.phrases.map(([hu, ru]) => (
              <li key={hu} className="flex items-center gap-2 text-sm">
                <AudioButton text={hu} size={14} />
                <button className="text-left" onClick={() => setInput((v) => (v ? v + ' ' : '') + hu)} title="Вставить в поле ввода">
                  <span lang="hu" className="font-medium">
                    {hu}
                  </span>{' '}
                  <span className="text-slate-500">— {ru}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card className="space-y-3">
        {turns.map((t, i) =>
          t.role === 'assistant' ? (
            <div key={i} className="flex">
              <div className="max-w-[88%] space-y-1 rounded-2xl bg-slate-100 px-4 py-2.5 dark:bg-slate-800">
                <div className="flex items-start gap-2">
                  <p lang="hu" className="text-lg">
                    {t.hu}
                  </p>
                  <AudioButton text={t.hu} size={16} rate={learning ? 0.85 : 1} />
                  {learning && <AudioButton text={t.hu} size={16} slow label="Медленно" />}
                </div>
                {(showRu || finished) && <p className="text-sm text-slate-500">{t.ru}</p>}
                {learning && t.reply && t.reply.new_words.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {t.reply.new_words.map((w) => (
                      <span key={w.hu} className="rounded-lg bg-white px-2 py-0.5 text-xs dark:bg-slate-900">
                        <b lang="hu">{w.hu}</b> — {w.ru}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div key={i} className="flex flex-col items-end gap-1">
              <div className="max-w-[88%] rounded-2xl bg-brand-600 px-4 py-2.5 text-white" lang="hu">
                {t.text}
              </div>
              {(learning || finished) && t.corrections && <Corrections list={t.corrections} />}
            </div>
          ),
        )}
        {busy && <div className="animate-pulse text-sm text-slate-500">Собеседник отвечает…</div>}
        <div ref={bottom} />
      </Card>

      {error && <Notice kind="error">{error}</Notice>}

      {goal && !finished && (
        <Notice kind="success" title="Цель сценария достигнута!">
          Можно продолжить разговор или завершить его и посмотреть разбор.
        </Notice>
      )}

      {learning && lastReply?.hint_ru && !finished && !busy && (
        <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          <Lightbulb size={18} className="shrink-0" /> {lastReply.hint_ru}
        </div>
      )}

      {!finished ? (
        <Card className="space-y-2 p-3">
          {kbd && <HuKeyboard onInsert={(ch) => insertAtCursor(inputRef.current, input, ch, setInput)} />}
          <form
            className="flex items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <textarea
              ref={inputRef}
              lang="hu"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              rows={1}
              className={cx(inputClass, 'max-h-40 min-h-11 resize-none')}
              placeholder="Ваша реплика по-венгерски…"
              disabled={busy}
            />
            <Button variant="ghost" onClick={() => setKbd((v) => !v)} aria-label="Венгерские буквы" title="Венгерские буквы">
              <Keyboard size={18} />
            </Button>
            {sttSupported() && (
              <Button variant="ghost" onClick={dictate} disabled={listening || busy} aria-label="Сказать голосом" title="Сказать голосом" className={listening ? 'animate-pulse text-rose-600' : ''}>
                <Mic size={18} />
              </Button>
            )}
            <Button type="submit" disabled={!input.trim() || busy} aria-label="Отправить">
              <Send size={18} />
            </Button>
          </form>
          <div className="flex justify-end">
            <Button variant="secondary" size="sm" onClick={() => setFinished(true)} disabled={busy || userTurns.length === 0}>
              <Flag size={16} /> Завершить разговор
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="space-y-4">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <CheckCircle2 className="text-hu-green" /> Разбор разговора
          </h3>
          <div className="grid grid-cols-3 gap-3 text-center text-sm">
            <div>
              <div className="text-2xl font-bold">{userTurns.length}</div>реплик
            </div>
            <div>
              <div className="text-2xl font-bold">{allCorrections.length}</div>исправлений
            </div>
            <div>
              <div className="text-2xl font-bold">{goal ? '✓' : '—'}</div>цель
            </div>
          </div>
          {allCorrections.length > 0 ? (
            <div className="space-y-2">
              <h4 className="font-medium">Ошибки и как правильно</h4>
              <Corrections list={allCorrections} wide />
            </div>
          ) : (
            <p className="text-sm text-slate-500">Ошибок не найдено — отлично!</p>
          )}
          {allWords.size > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium">Слова и выражения из разговора</h4>
              <ul className="grid gap-1 sm:grid-cols-2">
                {[...allWords].map(([hu, ru]) => (
                  <li key={hu} className="flex items-center gap-2 text-sm">
                    <AudioButton text={hu} size={14} />
                    <span lang="hu" className="font-medium">
                      {hu}
                    </span>
                    <span className="text-slate-500">— {ru}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Button onClick={onExit}>К сценариям</Button>
          </div>
        </Card>
      )}
    </div>
  );
}

function Corrections({ list, wide }: { list: (ScenarioReply['corrections'][number] & { said?: string })[]; wide?: boolean }) {
  if (list.length === 0)
    return (
      <span className="inline-flex items-center gap-1 text-xs text-emerald-600">
        <CheckCircle2 size={12} /> без ошибок
      </span>
    );
  return (
    <ul className={cx('space-y-1.5', !wide && 'max-w-[88%]')}>
      {list.map((c, i) => (
        <li key={i} className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm dark:border-amber-900 dark:bg-amber-950/30">
          <div>
            <s className="text-rose-600" lang="hu">
              {c.wrong}
            </s>{' '}
            →{' '}
            <b className="text-emerald-700 dark:text-emerald-400" lang="hu">
              {c.correct}
            </b>
          </div>
          <div className="text-slate-600 dark:text-slate-300">{c.explanation_ru}</div>
        </li>
      ))}
    </ul>
  );
}
