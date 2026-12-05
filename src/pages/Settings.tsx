import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, Upload, Trash2, Volume2 } from 'lucide-react';
import { exportProgress, useStore, validateBackup, type ProgressData, type ThemeMode } from '@/core/store';
import { mergeProgress } from '@/core/sync';
import { notify } from '@/core/toast';
import { speak, useVoices, ttsSupported } from '@/speech/tts';
import { sttSupported } from '@/speech/stt';
import { AiSettingsForm } from '@/components/AiSettingsForm';
import { Button, Card, Notice, PageHeader, Segmented, Toggle, inputClass } from '@/components/ui';

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <Card id={id} className="scroll-mt-20 space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </Card>
  );
}

export default function Settings() {
  const location = useLocation();
  const settings = useStore((s) => s.settings);
  const profile = useStore((s) => s.profile);
  const update = useStore((s) => s.updateSettings);
  const importData = useStore((s) => s.importData);
  const resetProgress = useStore((s) => s.resetProgress);
  const { voices, hasHungarian, loaded } = useVoices();
  const huVoices = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('hu'));
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<ProgressData | null>(null);
  const [confirmReset, setConfirmReset] = useState('');

  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [location.hash]);

  const doExport = () => {
    const data = exportProgress();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `magyarverse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify({ kind: 'success', title: 'Резервная копия сохранена' });
  };

  const onFile = async (file: File) => {
    try {
      const data: unknown = JSON.parse(await file.text());
      if (!validateBackup(data)) throw new Error('bad');
      setPending(data);
    } catch {
      notify({ kind: 'error', title: 'Не удалось прочитать файл', body: 'Это не резервная копия MagyarVerse или файл повреждён.' });
    }
  };

  const applyImport = (mode: 'merge' | 'replace') => {
    if (!pending) return;
    const local = exportProgress();
    importData(mode === 'merge' ? mergeProgress(local, pending) : pending);
    setPending(null);
    notify({ kind: 'success', title: mode === 'merge' ? 'Прогресс объединён' : 'Прогресс восстановлен' });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Настройки" />

      <Section title="Профиль и цели">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="s-name">
              Имя
            </label>
            <input id="s-name" value={profile.name} onChange={(e) => useStore.setState((s) => ({ profile: { ...s.profile, name: e.target.value } }))} className={inputClass} />
          </div>
          <div className="space-y-1.5">
            <span className="text-sm font-medium">Дневная цель</span>
            <Segmented
              value={settings.dailyGoalXp}
              onChange={(v) => update({ dailyGoalXp: v })}
              options={[
                { value: 20, label: '20 XP' },
                { value: 50, label: '50 XP' },
                { value: 100, label: '100 XP' },
                { value: 200, label: '200 XP' },
              ]}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="s-new">
              Новых слов в день (повторение): {settings.newCardsPerDay}
            </label>
            <input id="s-new" type="range" min={0} max={50} step={5} value={settings.newCardsPerDay} onChange={(e) => update({ newCardsPerDay: Number(e.target.value) })} className="w-full accent-brand-600" />
          </div>
          <div className="space-y-1.5">
            <span className="text-sm font-medium">Тема</span>
            <Segmented<ThemeMode>
              value={settings.theme}
              onChange={(v) => update({ theme: v })}
              options={[
                { value: 'system', label: 'Как в системе' },
                { value: 'light', label: 'Светлая' },
                { value: 'dark', label: 'Тёмная' },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section title="Проверка ответов">
        <Toggle
          checked={settings.strictAccents}
          onChange={(v) => update({ strictAccents: v })}
          label="Строго проверять долготу гласных"
          description="В венгерском a/á, e/é, o/ó, ö/ő, u/ú, ü/ű — разные буквы, и они различают слова (kor «возраст» — kór «болезнь»). Если выключить, ответ без долгот засчитывается, но ошибка всё равно показывается."
        />
        <Toggle checked={settings.showHints} onChange={(v) => update({ showHints: v })} label="Кнопка «Подсказка» в письменных упражнениях" description="Если выключить, подсказки к заданиям не показываются — так тренировка ближе к экзамену." />
      </Section>

      <Section id="voice" title="Озвучка и микрофон">
        {!ttsSupported() ? (
          <Notice kind="warning">Этот браузер не поддерживает синтез речи. Попробуйте Chrome, Edge или Safari.</Notice>
        ) : (
          <>
            {loaded && !hasHungarian && (
              <Notice kind="warning" title="Венгерский голос не найден">
                <p>Браузер прочитает венгерский текст другим голосом, с неправильным произношением. Как установить венгерский голос:</p>
                <ul className="mt-1 list-disc pl-5">
                  <li>
                    <b>Windows:</b> Параметры → Время и язык → Речь → Добавить голоса → Magyar. Затем перезапустите браузер.
                  </li>
                  <li>
                    <b>macOS / iOS:</b> Настройки → Универсальный доступ → Устной контент → Голоса → Венгерский (Tünde).
                  </li>
                  <li>
                    <b>Android:</b> Настройки → Язык и ввод → Синтез речи → Google → Установить голосовые данные → Венгерский.
                  </li>
                  <li>
                    <b>Chrome на компьютере</b> обычно уже содержит онлайн-голос «Google magyar».
                  </li>
                </ul>
              </Notice>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="s-voice">
                  Голос
                </label>
                <select id="s-voice" value={settings.voiceURI} onChange={(e) => update({ voiceURI: e.target.value })} className={inputClass} disabled={huVoices.length === 0}>
                  <option value="">Автоматически (лучший доступный)</option>
                  {huVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="s-rate">
                  Скорость речи: {settings.ttsRate.toFixed(2)}×
                </label>
                <input id="s-rate" type="range" min={0.5} max={1.3} step={0.05} value={settings.ttsRate} onChange={(e) => update({ ttsRate: Number(e.target.value) })} className="w-full accent-brand-600" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => void speak('Jó napot kívánok! Örülök, hogy magyarul tanulsz.')}>
                <Volume2 size={18} /> Проверить голос
              </Button>
            </div>
          </>
        )}
        <Toggle checked={settings.autoplayAudio} onChange={(v) => update({ autoplayAudio: v })} label="Автоматически озвучивать слова и реплики" />
        <p className="text-sm text-slate-500">
          Распознавание речи (оценка произношения): {sttSupported() ? 'доступно в этом браузере ✓' : 'недоступно в этом браузере — работает в Chrome, Edge и Safari.'} Распознавание выполняет браузер (в Chrome — сервис Google), поэтому для него нужен интернет.
        </p>
      </Section>

      <Section id="ai" title="ИИ-преподаватель (Claude)">
        <AiSettingsForm />
      </Section>

      <Section title="Данные и резервная копия">
        <p className="text-sm text-slate-500">
          Прогресс хранится только в этом браузере и работает без интернета. Чтобы перенести его на другое устройство, сохраните резервную копию и загрузите её там — с объединением, чтобы ничего не потерять. Облачная синхронизация с аккаунтом пока не подключена.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={doExport}>
            <Download size={18} /> Сохранить резервную копию
          </Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={18} /> Загрузить из файла
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void onFile(f);
              e.target.value = '';
            }}
          />
        </div>
        {pending && (
          <Notice kind="info" title="Резервная копия прочитана">
            <p>
              В файле: {Object.values(pending.lessons).filter((l) => l.status === 'completed').length} завершённых уроков, {Object.keys(pending.cards).length} слов в повторении, {pending.xp} XP.
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => applyImport('merge')}>
                Объединить с текущим прогрессом
              </Button>
              <Button size="sm" variant="danger" onClick={() => applyImport('replace')}>
                Заменить текущий прогресс
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setPending(null)}>
                Отмена
              </Button>
            </div>
          </Notice>
        )}
        <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <h3 className="font-medium text-rose-600">Сбросить прогресс</h3>
          <p className="text-sm text-slate-500">Удалит уроки, слова, статистику и достижения. Настройки и ключ ИИ сохранятся. Введите «сбросить», чтобы подтвердить.</p>
          <div className="flex flex-wrap gap-2">
            <input value={confirmReset} onChange={(e) => setConfirmReset(e.target.value)} className={`${inputClass} max-w-xs`} placeholder="сбросить" />
            <Button
              variant="danger"
              disabled={confirmReset.trim().toLowerCase() !== 'сбросить'}
              onClick={() => {
                resetProgress();
                useStore.setState((s) => ({ profile: { ...s.profile, onboarded: true } }));
                setConfirmReset('');
                notify({ kind: 'info', title: 'Прогресс сброшен' });
              }}
            >
              <Trash2 size={18} /> Сбросить
            </Button>
          </div>
        </div>
      </Section>

      <Section title="О приложении и ограничения">
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Сейчас доступен уровень A0 (5 модулей, 18 уроков). Уровни A1–C2 находятся в разработке и появятся в курсе по мере готовности.</li>
          <li>Словарь содержит выверенную базовую лексику; цель — 50 000 слов. Слова добавляются партиями с проверкой форм.</li>
          <li>Проверка ответов, грамматические тренажёры, повторение (FSRS) и статистика работают офлайн, без ИИ.</li>
          <li>Оценка произношения сравнивает распознанный браузером текст с эталоном — это не фонетический анализ звуков.</li>
          <li>ИИ-функции требуют ключ Anthropic API или прокси-сервер.</li>
        </ul>
      </Section>
    </div>
  );
}
