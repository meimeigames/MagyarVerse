import { Link } from 'react-router-dom';
import { Puzzle, MapPin, Type, Hash, FlaskConical } from 'lucide-react';
import { useStore } from '@/core/store';
import { skillAccuracy } from '@/core/skills';
import { Card, PageHeader, ProgressBar } from '@/components/ui';

const TRAINERS = [
  {
    to: '/grammar/harmony',
    icon: Puzzle,
    title: 'Гармония гласных',
    desc: 'Выбирайте правильный вариант окончания. Тренажёр запоминает, в каких типах слов вы ошибаетесь, и показывает их чаще.',
    tag: 'grammar.harmony',
  },
  {
    to: '/grammar/cases',
    icon: MapPin,
    title: 'Где? Куда? Откуда?',
    desc: 'Пространственные падежи: -ban/-ba/-ból, -on/-ra/-ról, -nál/-hoz/-tól. Пишите форму слова сами.',
    tag: 'grammar.cases',
  },
  { to: '/grammar/articles', icon: Type, title: 'Артикль a или az', desc: 'Быстрая тренировка определённого артикля на словах из словаря.', tag: 'grammar.articles' },
  { to: '/grammar/numbers', icon: Hash, title: 'Числа', desc: 'Пишите числа словами, понимайте их на слух — от 0 до миллиона. С разбором каждого числа.', tag: 'numbers' },
  {
    to: '/grammar/lab',
    icon: FlaskConical,
    title: 'Конструктор окончаний',
    desc: 'Введите любое венгерское слово — и посмотрите все его падежные формы с пошаговым объяснением.',
    tag: '',
  },
];

export default function Grammar() {
  const skills = useStore((s) => s.skills);
  return (
    <div>
      <PageHeader title="Интерактивная грамматика" subtitle="Тренажёры, которые генерируют бесконечные задания по правилам венгерского языка и объясняют каждую форму." />
      <div className="grid gap-4 sm:grid-cols-2">
        {TRAINERS.map((t) => {
          const st = t.tag ? skills[t.tag] : undefined;
          return (
            <Link key={t.to} to={t.to} className="focus-ring rounded-2xl">
              <Card className="h-full transition hover:-translate-y-0.5 hover:ring-brand-300">
                <t.icon className="mb-2 text-brand-600 dark:text-brand-400" size={28} />
                <h2 className="text-lg font-semibold">{t.title}</h2>
                <p className="mt-1 text-sm text-slate-500">{t.desc}</p>
                {st && st.total > 0 && (
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-xs text-slate-500">
                      <span>Точность (последние ответы)</span>
                      <span>{Math.round(skillAccuracy(st) * 100)}%</span>
                    </div>
                    <ProgressBar value={skillAccuracy(st)} />
                  </div>
                )}
              </Card>
            </Link>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Темы следующих уровней — множественное число, винительный падеж, спряжение глаголов (определённое и неопределённое), притяжательные формы — появятся вместе с уроками A1–A2.
      </p>
    </div>
  );
}
