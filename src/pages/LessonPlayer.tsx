import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { X, ArrowRight, Clock, Target, RotateCcw, Trophy, BookOpen, Layers } from 'lucide-react';
import { useStore } from '@/core/store';
import { getLesson, getModule, nextLessonId, TEST_PASS_PERCENT, totalExercises } from '@/content/course';
import { findWord } from '@/content/dictionary';
import type { Block, Lesson } from '@/content/types';
import { BlockView } from '@/components/BlockView';
import { ExerciseView } from '@/components/exercises/ExerciseView';
import { Badge, Button, ButtonLink, Card, Empty, ProgressBar, cx } from '@/components/ui';
import { pluralRu } from '@/core/dates';

function scoreOf(firstTry: Record<number, boolean>): { correct: number; total: number; percent: number } {
  const vals = Object.values(firstTry);
  const correct = vals.filter(Boolean).length;
  const total = vals.length;
  return { correct, total, percent: total ? Math.round((correct / total) * 100) : 100 };
}

function Intro({ lesson, onStart }: { lesson: Lesson; onStart: () => void }) {
  const module = getModule(lesson.moduleId);
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8">
      <div>
        <div className="text-sm font-semibold text-brand-600 dark:text-brand-400">
          {lesson.level} · {module?.title}
        </div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          {lesson.number}. {lesson.title}
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">{lesson.subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge color="slate">
          <Clock size={12} /> ~{lesson.minutes} мин
        </Badge>
        <Badge color="slate">{totalExercises(lesson)} упражнений</Badge>
        {lesson.vocab.length > 0 && (
          <Badge color="slate">
            {lesson.vocab.length} {pluralRu(lesson.vocab.length, 'новое слово', 'новых слова', 'новых слов')}
          </Badge>
        )}
        {lesson.isTest && <Badge color="amber">Проходной балл {TEST_PASS_PERCENT}%</Badge>}
      </div>
      <Card>
        <div className="mb-2 flex items-center gap-2 font-semibold">
          <Target size={18} className="text-brand-600" /> Цели урока
        </div>
        <ul className="ml-5 list-disc space-y-1 text-slate-700 dark:text-slate-300">
          {lesson.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </Card>
      <Button size="lg" block onClick={onStart} autoFocus>
        Начать урок <ArrowRight size={18} />
      </Button>
    </div>
  );
}

function Results({ lesson, score, reward, onRestart }: { lesson: Lesson; score: ReturnType<typeof scoreOf>; reward: { xp: number; newWords: number }; onRestart: () => void }) {
  const nextId = nextLessonId(lesson.id);
  const next = nextId ? getLesson(nextId) : undefined;
  const passed = !lesson.isTest || score.percent >= TEST_PASS_PERCENT;
  const msg = score.percent >= 90 ? 'Kiváló! Отлично!' : score.percent >= 70 ? 'Jó munka! Хорошая работа!' : 'Szép próbálkozás! Хорошая попытка!';

  return (
    <div className="mx-auto max-w-xl space-y-6 px-4 py-10 text-center">
      <div className="text-6xl">{passed ? (score.percent >= 90 ? '🏆' : '🎉') : '💪'}</div>
      <div>
        <h1 className="text-3xl font-bold" lang="hu">
          {lesson.isTest ? (passed ? 'Тест сдан!' : 'Тест пока не сдан') : msg}
        </h1>
        <p className="mt-1 text-slate-500">
          {lesson.isTest
            ? passed
              ? 'Уровень A0 освоен. Поздравляем!'
              : `Нужно не меньше ${TEST_PASS_PERCENT}% с первой попытки. Повторите темы из раздела «Мои ошибки» и попробуйте снова.`
            : `Урок «${lesson.title}» пройден.`}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4">
          <div className="text-3xl font-bold">{score.percent}%</div>
          <div className="text-xs text-slate-500">с первой попытки</div>
        </Card>
        <Card className="p-4">
          <div className="text-3xl font-bold text-amber-500">+{reward.xp}</div>
          <div className="text-xs text-slate-500">XP за урок</div>
        </Card>
        <Card className="p-4">
          <div className="text-3xl font-bold text-brand-600">{reward.newWords}</div>
          <div className="text-xs text-slate-500">{pluralRu(reward.newWords, 'слово', 'слова', 'слов')} в карточки</div>
        </Card>
      </div>
      <p className="text-sm text-slate-500">
        Верно с первой попытки: {score.correct} из {score.total}. Ошибочные задания повторялись в конце урока.
      </p>
      <div className="flex flex-col gap-2">
        {next && passed && (
          <ButtonLink to={`/lesson/${next.id}`} size="lg" block>
            Следующий урок: {next.title} <ArrowRight size={18} />
          </ButtonLink>
        )}
        {reward.newWords > 0 && (
          <ButtonLink to="/review" variant="secondary" block>
            <Layers size={18} /> Повторить новые слова
          </ButtonLink>
        )}
        <Button
          variant="secondary"
          block
          onClick={onRestart}
        >
          <RotateCcw size={18} /> Пройти ещё раз
        </Button>
        <ButtonLink to="/course" variant="ghost" block>
          <BookOpen size={18} /> К программе курса
        </ButtonLink>
      </div>
    </div>
  );
}

export function LessonPlayer() {
  const { id = '' } = useParams();
  const lesson = getLesson(id);
  const navigate = useNavigate();
  const startLesson = useStore((s) => s.startLesson);
  const advanceLesson = useStore((s) => s.advanceLesson);
  const finishLesson = useStore((s) => s.finishLesson);
  const lp = useStore((s) => s.lessons[id]);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [reward, setReward] = useState<{ xp: number; newWords: number } | null>(null);
  const finishing = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lesson) return;
    finishing.current = false;
    setReward(null);
    startLesson(lesson.id, lesson.steps.length);
    setReady(true);
    setStarted(false);
  }, [lesson, startLesson]);

  const finished = ready && lp && lp.pos >= lp.queue.length;

  useEffect(() => {
    if (!lesson || !finished || finishing.current) return;
    finishing.current = true;
    const sc = scoreOf(lp.firstTry);
    const vocabIds = lesson.vocab.map((w) => findWord(w)?.id).filter((x): x is string => !!x);
    setReward(finishLesson(lesson.id, sc.percent, vocabIds));
  }, [finished, lesson, lp, finishLesson]);

  const pos = lp?.pos ?? 0;
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: 'start' });
    window.scrollTo({ top: 0 });
  }, [pos]);

  if (!lesson) {
    return (
      <div className="p-6">
        <Empty icon="📚" title="Урок не найден">
          <Link to="/course" className="text-brand-600 underline">
            К программе курса
          </Link>
        </Empty>
      </div>
    );
  }
  if (!ready || !lp) return null;

  if (finished) {
    return reward ? (
      <Results
        lesson={lesson}
        score={scoreOf(lp.firstTry)}
        reward={reward}
        onRestart={() => {
          finishing.current = false;
          setReward(null);
          setStarted(false);
          startLesson(lesson.id, lesson.steps.length, true);
        }}
      />
    ) : null;
  }

  if (!started && lp.pos === 0) {
    return <Intro lesson={lesson} onStart={() => setStarted(true)} />;
  }

  const stepIndex = lp.queue[lp.pos];
  const step = lesson.steps[stepIndex];
  const isRepeat = lp.queue.indexOf(stepIndex) < lp.pos;
  const progress = lp.pos / lp.queue.length;

  return (
    <div ref={topRef} className="mx-auto flex min-h-screen max-w-2xl flex-col px-4">
      <header className="sticky top-0 z-10 flex items-center gap-3 bg-slate-50/90 py-3 backdrop-blur dark:bg-slate-950/90">
        <button onClick={() => navigate('/course')} className="focus-ring rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800" aria-label="Закрыть урок (прогресс сохранится)" title="Закрыть — прогресс сохранится">
          <X size={22} />
        </button>
        <ProgressBar value={progress} className="h-3" />
        <span className="shrink-0 text-xs font-semibold text-slate-500 tabular-nums">
          {lp.pos + 1}/{lp.queue.length}
        </span>
      </header>

      <div className="flex-1 pt-4 pb-16">
        {step.kind === 'theory' ? (
          <TheoryStep key={lp.pos} title={step.title} lessonTitle={lesson.title} onNext={() => advanceLesson(lesson.id, stepIndex)} blocks={step.blocks} />
        ) : (
          <div key={lp.pos} className="space-y-3">
            {isRepeat && <Badge color="amber">Повторяем задание, в котором была ошибка</Badge>}
            <ExerciseView ex={step.exercise} source={lesson.id} onComplete={(o) => advanceLesson(lesson.id, stepIndex, o.scored ? o.correct : undefined)} />
          </div>
        )}
      </div>
    </div>
  );
}

function TheoryStep({ title, lessonTitle, blocks, onNext }: { title: string; lessonTitle: string; blocks: Block[]; onNext: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && (e.target as HTMLElement)?.tagName !== 'BUTTON') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onNext]);
  return (
    <article className="animate-pop space-y-5">
      <div>
        <div className="text-sm font-medium text-slate-500">{lessonTitle}</div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      </div>
      {blocks.map((b, i) => (
        <div key={i} className={cx(b.type === 'text' && 'text-[17px]')}>
          <BlockView block={b} />
        </div>
      ))}
      <Button size="lg" block onClick={onNext}>
        Далее <ArrowRight size={18} />
      </Button>
      <p className="text-center text-xs text-slate-400">
        <Trophy size={12} className="mr-1 inline" />
        Нажимайте на венгерские слова, чтобы услышать произношение
      </p>
    </article>
  );
}
