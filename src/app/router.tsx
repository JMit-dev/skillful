import { createBrowserRouter, type RouteObject } from 'react-router';
import { EntryPage } from '@/features/entry';
import { AppShell } from './AppShell';
import { NotFound } from './NotFound';

export const routes: RouteObject[] = [
  {
    Component: AppShell,
    children: [
      { index: true, Component: EntryPage },
      { path: 'day/:date', Component: EntryPage },
      { path: '*', Component: NotFound },
    ],
  },
];

export const router = createBrowserRouter(routes);
