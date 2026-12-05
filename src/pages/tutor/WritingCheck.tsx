import { useEffect, useRef, useState } from 'react';
import { CheckCheck, Keyboard, RotateCcw } from 'lucide-react';
import { describeAiError } from '@/ai/client';
import { checkWriting, ERROR_TYPE_LABELS, type WritingCheck as Result } from '@/ai/tutor';
import { useStore } from '@/core/store';
import { AudioButton, HuKeyboard, insertAtCursor } from '@/components/Hu';
import { Badge, Button, Card, Notice, ProgressBar, cx, inputClass } from '@/components/ui';

/** Темы письменных заданий, привязанные к материалу A0 (и с запасом на рост). */
const TASKS: { level: string; task: string; hint: string }[] = [
  { level: 'A0', task: 'Представьтесь: как вас зовут, откуда вы, на каком языке говорите.', hint: 'Szia! … vagyok. Oroszországból jöttem. Beszélek …' },
  { level: 'A0', task: 'Напишите короткий диалог: приветствие, вопрос «как дела?», прощание.', hint: 'Jó napot! Hogy van? … Viszontlátásra!' },
  { level: 'A0', task: 'Опишите, что вы видите вокруг себя, — 4–5 предложений с «ez/az» и «van».', hint: 'Ez egy asztal. Az egy ablak. Itt van …' },
  { level: 'A0', task: 'Напишите свой номер телефона и возраст словами.', hint: 'Huszonöt éves vagyok.' },
  { level: 'A1', task: 'Опишите свой обычный день (5–7 предложений).', hint: 'Reggel hétkor kelek. …' },
  { level: 'A1', task: 'Напишите сообщение другу: пригласите его в кафе.', hint: 'Szia! Van kedved …?' },
  { level: '—', task: 'Свободная тема', hint: '' },
];

export function WritingCheck() {
  const recordAi = useStore((s) => s.recordAi);
  const [taskIdx, setTaskIdx] = useState(0);
  const [text, setText] = useState('');
  const [kbd, setKbd] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const ref = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const task = TASKS[taskIdx];

  useEffect(() => () => abortRef.current?.abort(), []);

  const run = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const r = await checkWriting(task.level === '—' ? '' : task.task, text.trim(), ctrl.signal);
      setResult(r);
      recordAi('writing');
    } catch (e) {
      if (!ctrl.signal.aborted) setError(describeAiError(e));
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  const score = result ? Math.max(0, Math.min(100, Math.round(result.score))) : 0;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="space-y-3">
        <label className="text-sm font-medium" htmlFor="w-task">
          Задание
        </label>
        <select id="w-task" value={taskIdx} onChange={(e) => setTaskIdx(Number(e.target.value))} className={inputClass}>
          {TASKS.map((t, i) => (
            <option key={i} value={i}>
              {t.level !== '—' ? `${t.level} · ` : ''}
              {t.task}
            </option>
          ))}
        </select>
        {task.hint && (
          <p className="text-sm text-slate-500">
            Можно начать так: <i lang="hu">{task.hint}</i>
          </p>
        )}
        <textarea
          ref={ref}
          lang="hu"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={cx(inputClass, 'min-h-48')}
          placeholder="Пишите по-венгерски…"
          spellCheck={false}
        />
        {kbd && <HuKeyboard onInsert={(ch) => insertAtCursor(ref.current, text, ch, setText)} />}
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={() => void run()} disabled={!text.trim() || busy}>
            <CheckCheck size={18} /> {busy ? 'Проверяю…' : 'Проверить'}
          </Button>
          <Button variant="ghost" onClick={() => setKbd((v) => !v)}>
            <Keyboard size={18} /> á é í ó ö ő ú ü ű
          </Button>
          <span className="ml-auto text-xs text-slate-500">{text.trim() ? text.trim().split(/\s+/).length : 0} слов</span>
        </div>
        {error && <Notice kind="error">{error}</Notice>}
      </Card>

      <Card className="space-y-4">
        {!result ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 py-10 text-center text-slate-500">
            <div className="text-4xl">✍️</div>
            <p>Напишите текст и нажмите «Проверить». ИИ найдёт ошибки (включая долготу гласных и падежи), объяснит каждую по-русски и оценит уровень.</p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <div className="text-3xl font-bold">{score}/100</div>
              <Badge color="violet">Уровень текста ≈ {result.level_estimate}</Badge>
              <Badge color={result.errors.length ? 'amber' : 'green'}>Ошибок: {result.errors.length}</Badge>
            </div>
            <ProgressBar value={score / 100} color={score >= 80 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-rose-500'} />
            <p>{result.overall_ru}</p>

            <div className="space-y-1">
              <h3 className="flex items-center gap-2 font-medium">
                Исправленный текст <AudioButton text={result.corrected_text} size={16} />
              </h3>
              <p lang="hu" className="whitespace-pre-wrap rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/30">
                {result.corrected_text}
              </p>
            </div>

            {result.errors.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-medium">Разбор ошибок</h3>
                <ul className="space-y-2">
                  {result.errors.map((e, i) => (
                    <li key={i} className="rounded-xl border border-slate-200 p-3 text-sm dark:border-slate-700">
                      <div className="flex flex-wrap items-center gap-2">
                        <s className="text-rose-600" lang="hu">
                          {e.fragment}
                        </s>
                        →
                        <b className="text-emerald-700 dark:text-emerald-400" lang="hu">
                          {e.correction}
                        </b>
                        <Badge>{ERROR_TYPE_LABELS[e.type]}</Badge>
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">{e.explanation_ru}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Button
              variant="secondary"
              onClick={() => {
                setText(result.corrected_text);
                setResult(null);
              }}
            >
              <RotateCcw size={16} /> Взять исправленный текст и доработать
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
