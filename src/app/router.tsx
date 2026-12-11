import { createBrowserRouter, type RouteObject } from 'react-router';
import { EntryPage } from '@/features/entry';
import { WeekPage } from '@/features/week';
import { AppShell } from './AppShell';
import { NotFound } from './NotFound';

export const routes: RouteObject[] = [
  {
    Component: AppShell,
    children: [
      { index: true, Component: EntryPage },
      { path: 'day/:date', Component: EntryPage },
      { path: 'week', Component: WeekPage },
      { path: 'week/:start', Component: WeekPage },
      { path: '*', Component: NotFound },
    ],
  },
];

export const router = createBrowserRouter(routes);
