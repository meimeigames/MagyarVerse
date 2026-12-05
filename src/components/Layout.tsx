import { useEffect, type ReactNode } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Home,
  GraduationCap,
  Layers,
  BookOpen,
  CaseSensitive,
  Puzzle,
  Headphones,
  Mic,
  Sparkles,
  BarChart3,
  Trophy,
  AlertCircle,
  Settings,
  Menu,
  Flame,
} from 'lucide-react';
import { useStore, todayStats } from '@/core/store';
import { computeStreak } from '@/core/stats';
import { isDue } from '@/core/srs';
import { Toasts } from './Toasts';
import { cx } from './ui';

export const NAV: { to: string; label: string; icon: typeof Home; mobile?: boolean; group: 'main' | 'practice' | 'me' }[] = [
  { to: '/', label: 'Главная', icon: Home, mobile: true, group: 'main' },
  { to: '/course', label: 'Курс A0–C2', icon: GraduationCap, mobile: true, group: 'main' },
  { to: '/review', label: 'Повторение', icon: Layers, mobile: true, group: 'main' },
  { to: '/tutor', label: 'ИИ-преподаватель', icon: Sparkles, mobile: true, group: 'main' },
  { to: '/dictionary', label: 'Словарь', icon: BookOpen, group: 'practice' },
  { to: '/alphabet', label: 'Алфавит', icon: CaseSensitive, group: 'practice' },
  { to: '/grammar', label: 'Грамматика', icon: Puzzle, group: 'practice' },
  { to: '/listening', label: 'Аудирование', icon: Headphones, group: 'practice' },
  { to: '/speaking', label: 'Произношение', icon: Mic, group: 'practice' },
  { to: '/stats', label: 'Статистика', icon: BarChart3, group: 'me' },
  { to: '/achievements', label: 'Достижения', icon: Trophy, group: 'me' },
  { to: '/mistakes', label: 'Мои ошибки', icon: AlertCircle, group: 'me' },
  { to: '/settings', label: 'Настройки', icon: Settings, group: 'me' },
];

const GROUP_TITLES = { main: '', practice: 'Практика', me: 'Мой прогресс' };

function DueBadge() {
  const due = useStore((s) => Object.values(s.cards).filter((c) => isDue(c)).length);
  if (!due) return null;
  return <span className="ml-auto rounded-full bg-hu-red px-2 py-0.5 text-xs font-bold text-white">{due > 99 ? '99+' : due}</span>;
}

function SideLink({ to, label, icon: Icon, extra }: { to: string; label: string; icon: typeof Home; extra?: ReactNode }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cx(
          'focus-ring flex items-center gap-3 rounded-xl px-3 py-2 text-[15px] font-medium transition-colors',
          isActive ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800',
        )
      }
    >
      <Icon size={19} />
      <span className="truncate">{label}</span>
      {extra}
    </NavLink>
  );
}

function DailyRing() {
  const xp = useStore((s) => todayStats(s).xp);
  const goal = useStore((s) => s.settings.dailyGoalXp);
  const pct = Math.min(1, xp / goal);
  const r = 15;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-1.5" title={`Сегодня ${xp} из ${goal} XP`}>
      <svg width="36" height="36" viewBox="0 0 36 36" className="-rotate-90" aria-hidden>
        <circle cx="18" cy="18" r={r} fill="none" strokeWidth="4" className="stroke-slate-200 dark:stroke-slate-800" />
        <circle cx="18" cy="18" r={r} fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-brand-500 transition-all" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
      </svg>
      <span className="text-sm font-semibold tabular-nums">
        {xp}/{goal} XP
      </span>
    </div>
  );
}

function StreakChip() {
  const daily = useStore((s) => s.daily);
  const { current, activeToday } = computeStreak(daily);
  return (
    <div className={cx('flex items-center gap-1 text-sm font-bold', activeToday ? 'text-orange-500' : 'text-slate-400')} title={`Серия: ${current} дн.`}>
      <Flame size={18} className={activeToday ? 'fill-orange-400' : ''} />
      {current}
    </div>
  );
}

export function Layout() {
  const location = useLocation();
  const setLastPath = useStore((s) => s.setLastPath);

  useEffect(() => {
    setLastPath(location.pathname);
    window.scrollTo({ top: 0 });
  }, [location.pathname, setLastPath]);

  const groups = (['main', 'practice', 'me'] as const).map((g) => ({ g, items: NAV.filter((n) => n.group === g) }));

  return (
    <div className="min-h-screen lg:flex">
      {/* Боковое меню (планшеты и компьютеры) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-1 overflow-y-auto border-r border-slate-200 bg-white/70 p-4 backdrop-blur lg:flex dark:border-slate-800 dark:bg-slate-900/60">
        <NavLink to="/" className="mb-4 flex items-center gap-2 px-2">
          <img src="./icon.svg" alt="" className="h-9 w-9" />
          <div>
            <div className="text-lg leading-tight font-extrabold tracking-tight">MagyarVerse</div>
            <div className="text-xs text-slate-500">венгерский с нуля до C2</div>
          </div>
        </NavLink>
        {groups.map(({ g, items }) => (
          <div key={g} className="mb-2 space-y-0.5">
            {GROUP_TITLES[g] && <div className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">{GROUP_TITLES[g]}</div>}
            {items.map((n) => (
              <SideLink key={n.to} {...n} extra={n.to === '/review' ? <DueBadge /> : undefined} />
            ))}
          </div>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Верхняя панель */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 py-2 backdrop-blur lg:px-8 dark:border-slate-800 dark:bg-slate-950/80">
          <NavLink to="/" className="flex items-center gap-2 lg:hidden">
            <img src="./icon.svg" alt="" className="h-8 w-8" />
            <span className="font-extrabold tracking-tight">MagyarVerse</span>
          </NavLink>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-4">
            <StreakChip />
            <DailyRing />
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-28 lg:px-8 lg:pb-12">
          <Outlet />
        </main>
      </div>

      {/* Нижнее меню (телефоны) */}
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {NAV.filter((n) => n.mobile).map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => cx('flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium', isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500')}
            >
              <Icon size={22} />
              <span className="max-w-full truncate px-1">{label.replace('ИИ-преподаватель', 'ИИ').replace('Курс A0–C2', 'Курс')}</span>
            </NavLink>
          ))}
          <NavLink to="/more" className={({ isActive }) => cx('flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium', isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500')}>
            <Menu size={22} />
            <span>Ещё</span>
          </NavLink>
        </div>
      </nav>

      <Toasts />
    </div>
  );
}

/** Полноэкранный режим без меню (урок, тренировки). */
export function FocusLayout() {
  return (
    <div className="min-h-screen">
      <Outlet />
      <Toasts />
    </div>
  );
}
