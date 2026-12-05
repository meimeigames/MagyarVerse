import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, Link } from 'react-router-dom';
import { useStore } from './core/store';
import { Layout, FocusLayout } from './components/Layout';
import { Empty } from './components/ui';
import { Home } from './pages/Home';
import { Course } from './pages/Course';
import { LessonPlayer } from './pages/LessonPlayer';
import { Onboarding } from './pages/Onboarding';
import { More } from './pages/More';

const Alphabet = lazy(() => import('./pages/Alphabet'));
const Dictionary = lazy(() => import('./pages/Dictionary'));
const Review = lazy(() => import('./pages/Review'));
const Grammar = lazy(() => import('./pages/grammar/Grammar'));
const HarmonyTrainer = lazy(() => import('./pages/grammar/HarmonyTrainer'));
const ArticleTrainer = lazy(() => import('./pages/grammar/ArticleTrainer'));
const NumbersTrainer = lazy(() => import('./pages/grammar/NumbersTrainer'));
const CasesTrainer = lazy(() => import('./pages/grammar/CasesTrainer'));
const SuffixLab = lazy(() => import('./pages/grammar/SuffixLab'));
const Listening = lazy(() => import('./pages/Listening'));
const Speaking = lazy(() => import('./pages/Speaking'));
const Tutor = lazy(() => import('./pages/tutor/Tutor'));
const Stats = lazy(() => import('./pages/Stats'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Mistakes = lazy(() => import('./pages/Mistakes'));
const Settings = lazy(() => import('./pages/Settings'));

function useTheme() {
  const theme = useStore((s) => s.settings.theme);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#020617' : '#0f766e');
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
}

function Loading() {
  return (
    <div className="flex justify-center py-20" aria-label="Загрузка">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
    </div>
  );
}

function NotFound() {
  return (
    <Empty icon="🧭" title="Страница не найдена">
      <Link to="/" className="font-medium text-brand-600 underline">
        На главную
      </Link>
    </Empty>
  );
}

export function App() {
  useTheme();
  const onboarded = useStore((s) => s.profile.onboarded);

  return (
    <HashRouter>
      <Suspense fallback={<Loading />}>
        {!onboarded ? (
          <Routes>
            <Route path="*" element={<Onboarding />} />
          </Routes>
        ) : (
          <Routes>
            <Route element={<FocusLayout />}>
              <Route path="/lesson/:id" element={<LessonPlayer />} />
            </Route>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="/course" element={<Course />} />
              <Route path="/alphabet" element={<Alphabet />} />
              <Route path="/alphabet/:letter" element={<Alphabet />} />
              <Route path="/dictionary" element={<Dictionary />} />
              <Route path="/review" element={<Review />} />
              <Route path="/grammar" element={<Grammar />} />
              <Route path="/grammar/harmony" element={<HarmonyTrainer />} />
              <Route path="/grammar/articles" element={<ArticleTrainer />} />
              <Route path="/grammar/numbers" element={<NumbersTrainer />} />
              <Route path="/grammar/cases" element={<CasesTrainer />} />
              <Route path="/grammar/lab" element={<SuffixLab />} />
              <Route path="/listening" element={<Listening />} />
              <Route path="/speaking" element={<Speaking />} />
              <Route path="/tutor" element={<Tutor />} />
              <Route path="/tutor/:tab" element={<Tutor />} />
              <Route path="/stats" element={<Stats />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/mistakes" element={<Mistakes />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/more" element={<More />} />
              <Route path="/onboarding" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        )}
      </Suspense>
    </HashRouter>
  );
}
