import { useEffect, useRef, useState } from 'react';
import { Send, Square, Trash2, Mic, Keyboard } from 'lucide-react';
import { useChat } from '@/ai/chatStore';
import { describeAiError } from '@/ai/client';
import { streamTutor, type StreamHandle } from '@/ai/tutor';
import { useStore } from '@/core/store';
import { recognizeOnce, sttSupported } from '@/speech/stt';
import { HuKeyboard, insertAtCursor, Md } from '@/components/Hu';
import { Button, Card, cx, inputClass } from '@/components/ui';

const STARTERS = [
  'Объясни простыми словами, что такое гармония гласных.',
  'Чем отличаются ért и tud?',
  'Проверь фразу: Én orosz vagyok és tanulok magyar.',
  'Когда говорить Szia, а когда Jó napot?',
  'Почему в венгерском нет рода?',
  'Придумай для меня 5 упражнений на числа до 100.',
];

export function TutorChat() {
  const { messages, add, update, clear } = useChat();
  const recordAi = useStore((s) => s.recordAi);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [kbd, setKbd] = useState(false);
  const [listening, setListening] = useState(false);
  const handle = useRef<StreamHandle | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  useEffect(() => () => handle.current?.abort(), []);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    setInput('');
    add({ role: 'user', content });
    const history = useChat
      .getState()
      .messages.filter((m) => !m.error && m.content)
      .slice(-20)
      .map((m) => ({ role: m.role, content: m.content }));
    // API требует, чтобы история начиналась с реплики пользователя.
    while (history.length && history[0].role !== 'user') history.shift();
    const id = add({ role: 'assistant', content: '' });
    setBusy(true);
    try {
      handle.current = streamTutor(history, (snap) => update(id, { content: snap }));
      const final = await handle.current.done;
      update(id, { content: final });
      recordAi('message');
    } catch (e) {
      const msg = describeAiError(e);
      const partial = useChat.getState().messages.find((m) => m.id === id)?.content;
      update(id, { content: partial ? `${partial}\n\n*(${msg})*` : msg, error: !partial });
    } finally {
      setBusy(false);
      handle.current = null;
    }
  };

  const dictate = () => {
    setListening(true);
    const s = recognizeOnce('hu-HU', 1);
    s.result
      .then((r) => setInput((v) => (v ? v + ' ' : '') + r.alternatives[0].transcript))
      .catch(() => undefined)
      .finally(() => setListening(false));
  };

  return (
    <Card className="flex h-[calc(100vh-15rem)] min-h-[28rem] flex-col p-0">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="space-y-4 py-6 text-center">
            <div className="text-4xl">🎓</div>
            <p className="text-slate-500">Задайте любой вопрос о венгерском языке или напишите фразу по-венгерски — преподаватель проверит её и объяснит ошибки.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {STARTERS.map((s) => (
                <button key={s} onClick={() => void send(s)} className="rounded-xl bg-slate-100 px-3 py-2 text-left text-sm hover:bg-brand-50 dark:bg-slate-800 dark:hover:bg-brand-900/40">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={cx('flex', m.role === 'user' && 'justify-end')}>
            <div
              className={cx(
                'max-w-[88%] rounded-2xl px-4 py-2.5',
                m.role === 'user' ? 'bg-brand-600 text-white' : m.error ? 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' : 'bg-slate-100 dark:bg-slate-800',
              )}
            >
              {m.role === 'user' ? <p className="whitespace-pre-wrap">{m.content}</p> : m.content ? <Md text={m.content} /> : <span className="animate-pulse text-slate-500">Думаю…</span>}
            </div>
          </div>
        ))}
        <div ref={bottom} />
      </div>

      <div className="space-y-2 border-t border-slate-200 p-3 dark:border-slate-800">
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
            placeholder="Вопрос или фраза по-венгерски…"
          />
          <Button variant="ghost" onClick={() => setKbd((v) => !v)} aria-label="Венгерские буквы" title="Венгерские буквы">
            <Keyboard size={18} />
          </Button>
          {sttSupported() && (
            <Button variant="ghost" onClick={dictate} disabled={listening} aria-label="Надиктовать по-венгерски" title="Надиктовать по-венгерски" className={listening ? 'animate-pulse text-rose-600' : ''}>
              <Mic size={18} />
            </Button>
          )}
          {busy ? (
            <Button variant="danger" onClick={() => handle.current?.abort()} aria-label="Остановить">
              <Square size={18} />
            </Button>
          ) : (
            <Button type="submit" disabled={!input.trim()} aria-label="Отправить">
              <Send size={18} />
            </Button>
          )}
        </form>
        {messages.length > 0 && (
          <button onClick={clear} disabled={busy} className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600">
            <Trash2 size={12} /> Очистить историю
          </button>
        )}
      </div>
    </Card>
  );
}
