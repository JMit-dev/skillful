import { createBrowserRouter, type RouteObject } from 'react-router';
import { EntryPage } from '@/features/entry';
import { AppShell } from './AppShell';
import { NotFound } from './NotFound';

// Today loads straight away; other screens load on first visit and are then
// cached by the service worker for offline use.
export const routes: RouteObject[] = [
  {
    path: 'print/:start',
    lazy: {
      Component: async () => (await import('@/features/backup')).PrintPage,
    },
  },
  {
    Component: AppShell,
    children: [
      { index: true, Component: EntryPage },
      { path: 'day/:date', Component: EntryPage },
      {
        path: 'week/:start?',
        lazy: {
          Component: async () => (await import('./WeekRoute')).WeekRoute,
        },
      },
      {
        path: 'skills',
        lazy: {
          Component: async () => (await import('@/features/skills')).SkillsPage,
        },
      },
      {
        path: 'history',
        lazy: {
          Component: async () =>
            (await import('@/features/history')).HistoryPage,
        },
      },
      {
        path: 'settings',
        lazy: {
          Component: async () =>
            (await import('./SettingsRoute')).SettingsRoute,
        },
      },
      { path: '*', Component: NotFound },
    ],
  },
];

export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});
