import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Mic, Sparkles, WifiOff } from 'lucide-react';
import { useStore } from '@/core/store';
import { Button, Card, cx, inputClass } from '@/components/ui';
import { AudioButton } from '@/components/Hu';

const GOALS = [
  { xp: 20, title: 'Легко', desc: '≈ 5 минут в день' },
  { xp: 50, title: 'Регулярно', desc: '≈ 10–15 минут в день' },
  { xp: 100, title: 'Серьёзно', desc: '≈ 20–30 минут в день' },
  { xp: 150, title: 'Интенсив', desc: '≈ 45+ минут в день' },
];

export function Onboarding() {
  const complete = useStore((s) => s.completeOnboarding);
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(50);

  const finish = (startLesson: boolean) => {
    complete(name, goal);
    navigate(startLesson ? '/lesson/a0-01' : '/', { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-rose-50 p-4 dark:from-slate-950 dark:via-slate-950 dark:to-brand-950">
      <Card className="w-full max-w-lg p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <img src="./icon.svg" alt="" className="h-12 w-12" />
          <div>
            <div className="text-2xl font-extrabold tracking-tight">MagyarVerse</div>
            <div className="text-sm text-slate-500">венгерский язык с нуля до C2</div>
          </div>
        </div>

        {step === 0 && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold">
              Szia! <AudioButton text="Szia!" className="align-middle" /> Добро пожаловать!
            </h1>
            <p className="text-slate-600 dark:text-slate-300">
              MagyarVerse учит венгерскому с самого нуля — с объяснениями на русском, упражнениями с проверкой, озвучкой и тренировкой произношения.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <BookOpen className="shrink-0 text-brand-600" size={20} />
                <span>
                  <b>Курс A0</b> — 18 уроков: алфавит, произношение, первые фразы, числа, первые предложения. Следующие уровни добавляются поэтапно.
                </span>
              </li>
              <li className="flex gap-3">
                <Mic className="shrink-0 text-brand-600" size={20} />
                <span>
                  <b>Озвучка и проверка произношения</b> через голосовые функции вашего браузера.
                </span>
              </li>
              <li className="flex gap-3">
                <Sparkles className="shrink-0 text-brand-600" size={20} />
                <span>
                  <b>ИИ-преподаватель</b> на базе Claude объясняет ошибки и ведёт диалоги — подключается в настройках вашим ключом API.
                </span>
              </li>
              <li className="flex gap-3">
                <WifiOff className="shrink-0 text-brand-600" size={20} />
                <span>
                  <b>Работает офлайн</b>, прогресс хранится на этом устройстве. Резервную копию можно сохранить в настройках.
                </span>
              </li>
            </ul>
            <Button block size="lg" onClick={() => setStep(1)}>
              Начать <ArrowRight size={18} />
            </Button>
          </div>
        )}

        {step === 1 && (
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
          >
            <h1 className="text-2xl font-bold">Как вас зовут?</h1>
            <p className="text-slate-600 dark:text-slate-300">
              По-венгерски это спрашивают так: <b lang="hu">Hogy hívnak?</b> <AudioButton text="Hogy hívnak?" className="align-middle" />
            </p>
            <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше имя (необязательно)" autoFocus maxLength={40} />
            <Button block size="lg" type="submit">
              Далее <ArrowRight size={18} />
            </Button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold">Сколько времени в день?</h1>
            <p className="text-slate-600 dark:text-slate-300">Регулярность важнее длительности. Цель можно изменить в любой момент.</p>
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map((g) => (
                <button
                  key={g.xp}
                  type="button"
                  onClick={() => setGoal(g.xp)}
                  className={cx(
                    'focus-ring rounded-2xl p-4 text-left ring-1 transition',
                    goal === g.xp ? 'bg-brand-50 ring-2 ring-brand-500 dark:bg-brand-900/40' : 'ring-slate-200 hover:ring-brand-300 dark:ring-slate-700',
                  )}
                >
                  <div className="font-bold">{g.title}</div>
                  <div className="text-sm text-slate-500">{g.xp} XP · {g.desc}</div>
                </button>
              ))}
            </div>
            <Button block size="lg" onClick={() => finish(true)}>
              Начать первый урок <ArrowRight size={18} />
            </Button>
            <Button block variant="ghost" onClick={() => finish(false)}>
              Сначала осмотреться
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
