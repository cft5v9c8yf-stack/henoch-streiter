import { useEffect } from 'react';
import { createHashRouter, Navigate, RouterProvider } from 'react-router';
import { StoreProvider, useStore } from '../data/store';
import { ExercisePage } from '../features/exercises/ExercisePage';
import { ExercisesPage } from '../features/exercises/ExercisesPage';
import { HistoryPage } from '../features/history/HistoryPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { TodayPage } from '../features/today/TodayPage';
import { BeforePage } from '../features/training/BeforePage';
import { FinishPage } from '../features/training/FinishPage';
import { RestPage } from '../features/training/RestPage';
import { SetPage } from '../features/training/SetPage';
import { TrainingPage } from '../features/training/TrainingPage';
import { Layout } from './Layout';
import { applyTheme } from './theme';

// Hash routes: every address is /streiter/ itself, so Henoch's pages on the same domain never answer for one.
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <TodayPage /> },
      { path: '/training', element: <TrainingPage /> },
      { path: '/training/vor', element: <BeforePage /> },
      { path: '/training/satz', element: <SetPage /> },
      { path: '/training/pause', element: <RestPage /> },
      { path: '/training/abschluss', element: <FinishPage /> },
      { path: '/uebungen', element: <ExercisesPage /> },
      { path: '/uebungen/:id', element: <ExercisePage /> },
      { path: '/verlauf', element: <HistoryPage /> },
      { path: '/mehr', element: <SettingsPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

function ThemeSync() {
  const { ready, settings } = useStore();
  useEffect(() => {
    if (ready) applyTheme(settings.theme);
  }, [ready, settings.theme]);
  return null;
}

export function App() {
  return (
    <StoreProvider>
      <ThemeSync />
      <RouterProvider router={router} />
    </StoreProvider>
  );
}
