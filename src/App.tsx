import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { LearnPage } from './pages/LearnPage';
import { GamePage } from './pages/GamePage';
import { VocabularyPage } from './pages/VocabularyPage';
import { WordDetailPage } from './pages/WordDetailPage';
import { WordListDetailPage, WordListsPage } from './pages/WordListsPage';
import { GrammarPage } from './pages/GrammarPage';
import { GrammarDetailPage } from './pages/GrammarDetailPage';
import { ReviewPage } from './pages/ReviewPage';
import { SettingsPage } from './pages/SettingsPage';
import { SessionPage } from './pages/SessionPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { ModulePage } from './pages/ModulePage';
import { CurriculumSourcesPage } from './pages/CurriculumSourcesPage';
import { MyWordsPage } from './pages/MyWordsPage';
import { ReadingPage, ReadingTextPage } from './pages/ReadingPage';
import { SpeakingPage } from './pages/SpeakingPage';
import { ExamPage } from './pages/ExamPage';
import { useTheme } from './lib/useTheme';
import { ButtonLink } from './components/ui/primitives';

// Recharts is heavy and only needed on one screen; keep it out of the first load.
const StatisticsPage = lazy(() =>
  import('./pages/StatisticsPage').then((module) => ({ default: module.StatisticsPage })),
);

function PageFallback() {
  return (
    <div className="grid min-h-[40vh] place-items-center">
      <div className="flex items-center gap-2 text-sm text-muted">
        <span className="h-2 w-2 animate-pulse bg-acid" /> Loading statistics…
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="text-5xl" aria-hidden>
        🧭
      </p>
      <h1 className="mt-3 text-xl font-semibold text-ink">This page does not exist</h1>
      <p className="mt-1 text-sm text-muted">
        The link may be old. Everything is reachable from the dashboard.
      </p>
      <div className="mt-4 flex justify-center gap-2">
        <ButtonLink to="/">Dashboard</ButtonLink>
        <ButtonLink to="/learn" variant="secondary">
          Learn
        </ButtonLink>
      </div>
      <p className="mt-6 text-[11px] text-faint">
        Browsing the vocabulary? <Link to="/vocabulary" className="text-brand hover:underline">Open the library</Link>
      </p>
    </div>
  );
}

export function App() {
  useTheme();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/session" element={<SessionPage />} />
        <Route element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="learn" element={<LearnPage />} />
          <Route path="curriculum" element={<CurriculumPage />} />
          <Route path="curriculum/sources" element={<CurriculumSourcesPage />} />
          <Route path="curriculum/:moduleId" element={<ModulePage />} />
          <Route path="play/:gameId" element={<GamePage />} />
          <Route path="vocabulary" element={<VocabularyPage />} />
          <Route path="vocabulary/:wordId" element={<WordDetailPage />} />
          <Route path="lists" element={<WordListsPage />} />
          <Route path="lists/:listId" element={<WordListDetailPage />} />
          <Route path="my-words" element={<MyWordsPage />} />
          <Route path="reading" element={<ReadingPage />} />
          <Route path="reading/:textId" element={<ReadingTextPage />} />
          <Route path="speaking" element={<SpeakingPage />} />
          <Route path="exam" element={<ExamPage />} />
          <Route path="grammar" element={<GrammarPage />} />
          <Route path="grammar/:topicId" element={<GrammarDetailPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route
            path="statistics"
            element={
              <Suspense fallback={<PageFallback />}>
                <StatisticsPage />
              </Suspense>
            }
          />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
