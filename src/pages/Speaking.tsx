import { useMemo, useState } from 'react';
import { LESSONS } from '@/content/course';
import { useStore } from '@/core/store';
import { sttSupported } from '@/speech/stt';
import { useVoices } from '@/speech/tts';
import { SpeakPractice } from '@/components/SpeakPractice';
import { Card, Notice, PageHeader, Segmented, Stat, cx, inputClass } from '@/components/ui';

interface Phrase {
  hu: string;
  ru: string;
}

/** Фразы для тренировки, собранные из уроков курса. */
function lessonPhrases(): Phrase[] {
  const out = new Map<string, string>();
  for (const l of LESSONS) {
    for (const s of l.steps) {
      if (s.kind === 'exercise' && s.exercise.type === 'speak') out.set(s.exercise.text, s.exercise.ru);
      if (s.kind === 'theory') {
        for (const b of s.blocks) {
          if (b.type === 'dialogue') b.lines.forEach((x) => out.set(x.hu, x.ru));
          if (b.type === 'examples') b.items.filter((x) => x.hu.split(' ').length >= 2 && !x.hu.includes('—')).forEach((x) => out.set(x.hu, x.ru));
        }
      }
    }
  }
  return [...out].map(([hu, ru]) => ({ hu, ru }));
}

function minimalPairs(): Phrase[] {
  const out = new Map<string, string>();
  for (const l of LESSONS)
    for (const s of l.steps)
      if (s.kind === 'theory')
        for (const b of s.blocks) if (b.type === 'minimalPairs') b.pairs.forEach((p) => out.set(`${p.a.hu} — ${p.b.hu}`, `${p.a.ru} — ${p.b.ru}`));
  return [...out].map(([hu, ru]) => ({ hu, ru }));
}

const TONGUE_TWISTERS: Phrase[] = [
  { hu: 'Mit sütsz, kis szűcs? Sós húst sütsz, kis szűcs?', ru: 'Что ты жаришь, маленький скорняк? Солёное мясо жаришь, маленький скорняк?' },
  { hu: 'Sárga bögre, görbe bögre.', ru: 'Жёлтая кружка, кривая кружка.' },
  { hu: 'Fekete bikapata kopog a pepita patika kövezetén.', ru: 'Чёрное бычье копыто стучит по клетчатой мостовой у аптеки.' },
];

type SetId = 'course' | 'pairs' | 'twisters' | 'custom';

export default function Speaking() {
  const pron = useStore((s) => s.pronunciation);
  const { hasHungarian, loaded } = useVoices();
  const [set, setSet] = useState<SetId>('course');
  const sets = useMemo(() => ({ course: lessonPhrases(), pairs: minimalPairs(), twisters: TONGUE_TWISTERS }), []);
  const [selected, setSelected] = useState<Phrase>(sets.course[0]);
  const [custom, setCustom] = useState('');
  const list = set === 'custom' ? [] : sets[set];
  const avg = pron.attempts ? Math.round(pron.totalScore / pron.attempts) : 0;

  return (
    <div className="space-y-6">
      <PageHeader title="Произношение" subtitle="Слушайте эталон, говорите в микрофон и смотрите, какие слова распознаны верно." />

      {!sttSupported() && (
        <Notice kind="warning" title="Распознавание речи недоступно в этом браузере">
          Автоматическая оценка произношения работает в Chrome, Edge и Safari (на компьютере и телефоне). В остальных браузерах можно слушать эталон и повторять вслух.
        </Notice>
      )}
      {loaded && !hasHungarian && (
        <Notice kind="info" title="В системе нет венгерского голоса">
          Озвучка будет звучать с акцентом. Установите венгерский голос в настройках системы — подробности в разделе «Настройки → Озвучка».
        </Notice>
      )}

      <div className="grid grid-cols-3 gap-3">
        <Stat label="Попыток" value={pron.attempts} />
        <Stat label="Средняя оценка" value={pron.attempts ? `${avg}%` : '—'} />
        <Stat label="Отличных (90%+)" value={pron.excellent} />
      </div>

      <Segmented
        value={set}
        onChange={(v) => {
          setSet(v);
          if (v !== 'custom') setSelected(sets[v][0]);
        }}
        options={[
          { value: 'course', label: 'Фразы курса' },
          { value: 'pairs', label: 'Минимальные пары' },
          { value: 'twisters', label: 'Скороговорки' },
          { value: 'custom', label: 'Своя фраза' },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {set === 'custom' ? (
          <Card className="h-fit space-y-2">
            <label className="text-sm font-medium" htmlFor="custom-phrase">
              Введите любую венгерскую фразу
            </label>
            <textarea id="custom-phrase" value={custom} onChange={(e) => setCustom(e.target.value)} className={cx(inputClass, 'min-h-24')} lang="hu" placeholder="Például: Szeretnék egy kávét." />
          </Card>
        ) : (
          <Card className="h-fit max-h-[28rem] overflow-y-auto p-2">
            <ul>
              {list.map((p) => (
                <li key={p.hu}>
                  <button
                    onClick={() => setSelected(p)}
                    className={cx('w-full rounded-xl px-3 py-2 text-left', selected?.hu === p.hu ? 'bg-brand-50 dark:bg-brand-900/40' : 'hover:bg-slate-50 dark:hover:bg-slate-800')}
                  >
                    <div className="font-medium" lang="hu">
                      {p.hu}
                    </div>
                    <div className="truncate text-xs text-slate-500">{p.ru}</div>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        )}
        <Card>
          {set === 'custom' ? (
            custom.trim() ? (
              <SpeakPractice key={custom} text={custom.trim()} />
            ) : (
              <p className="text-slate-500">Введите фразу слева.</p>
            )
          ) : (
            selected && <SpeakPractice key={selected.hu} text={selected.hu} ru={selected.ru} />
          )}
        </Card>
      </div>
    </div>
  );
}
