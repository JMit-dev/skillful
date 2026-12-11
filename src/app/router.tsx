import { createBrowserRouter, type RouteObject } from 'react-router';
import { PrintPage } from '@/features/backup';
import { EntryPage } from '@/features/entry';
import { HistoryPage } from '@/features/history';
import { SkillsPage } from '@/features/skills';
import { AppShell } from './AppShell';
import { NotFound } from './NotFound';
import { SettingsRoute } from './SettingsRoute';
import { WeekRoute } from './WeekRoute';

export const routes: RouteObject[] = [
  { path: 'print/:start', Component: PrintPage },
  {
    Component: AppShell,
    children: [
      { index: true, Component: EntryPage },
      { path: 'day/:date', Component: EntryPage },
      { path: 'week', Component: WeekRoute },
      { path: 'week/:start', Component: WeekRoute },
      { path: 'skills', Component: SkillsPage },
      { path: 'history', Component: HistoryPage },
      { path: 'settings', Component: SettingsRoute },
      { path: '*', Component: NotFound },
    ],
  },
];

export const router = createBrowserRouter(routes);
