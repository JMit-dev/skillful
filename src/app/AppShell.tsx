import { useEffect } from 'react';
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
} from 'react-router';
import { Icon, type IconName } from '@/shared/components/ui/Icon';
import { useSettings } from '@/shared/hooks/useDiary';
import { useTheme } from '@/shared/hooks/useTheme';
import { cn } from '@/shared/utils/cn';

type NavItem = { to: string; label: string; icon: IconName; end?: boolean };

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Today', icon: 'today', end: true },
  { to: '/week', label: 'Week', icon: 'week' },
  { to: '/skills', label: 'Skills', icon: 'skills' },
  { to: '/history', label: 'History', icon: 'history' },
];

const isTodayPath = (pathname: string) =>
  pathname === '/' || pathname.startsWith('/day/');

export function AppShell() {
  const settings = useSettings();
  const { pathname, hash } = useLocation();
  const onToday = isTodayPath(pathname);
  useTheme(settings.theme);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);

  return (
    <div className="min-h-dvh pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:pb-10">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:font-bold focus:shadow-card"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-20 border-b border-line/60 bg-ground/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-2 px-4">
          <Link
            to="/"
            className="mr-auto inline-flex min-h-11 items-center text-xl font-black tracking-tight"
            translate="no"
          >
            Skillful
          </Link>
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex min-h-11 items-center rounded-full px-4 font-bold transition-colors duration-150',
                        isActive || (item.to === '/' && onToday)
                          ? 'bg-accent-soft text-accent-text'
                          : 'text-muted hover:bg-sunken hover:text-ink',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="tel:988"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-crisis-soft px-3.5 text-sm font-bold text-crisis"
          >
            <Icon name="phone" size={18} />
            <span>
              <span className="sr-only">In crisis? Call or text </span>988
            </span>
          </a>
          <NavLink
            to="/settings"
            aria-label="Settings"
            className={({ isActive }) =>
              cn(
                'grid size-11 place-items-center rounded-full transition-colors duration-150',
                isActive
                  ? 'bg-accent-soft text-accent-text'
                  : 'text-muted hover:bg-sunken hover:text-ink',
              )
            }
          >
            <Icon name="settings" />
          </NavLink>
        </div>
      </header>

      <ScrollRestoration />
      <main id="main" className="mx-auto max-w-2xl px-4 pt-5">
        <Outlet />
        <footer className="mt-10 border-t border-line pt-5 pb-4 text-sm text-muted">
          <p>
            If you are in crisis, call or text{' '}
            <a
              href="tel:988"
              className="font-bold text-crisis underline underline-offset-2"
            >
              988
            </a>{' '}
            (Suicide &amp; Crisis Lifeline), or call{' '}
            <a
              href="tel:911"
              className="font-bold text-crisis underline underline-offset-2"
            >
              911
            </a>
            .
          </p>
          <p className="mt-2">
            Skillful saves your card only on this device. Nothing is sent
            anywhere.
          </p>
        </footer>
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 rounded-t-3xl bg-surface pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgb(31_35_48/0.08)] sm:hidden dark:shadow-[0_-4px_20px_rgb(0_0_0/0.35)]"
      >
        <ul className="mx-auto grid h-16 max-w-md grid-cols-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) => {
                  const active = isActive || (item.to === '/' && onToday);
                  return cn(
                    'flex h-full flex-col items-center justify-center gap-0.5 text-xs font-bold transition-colors duration-150',
                    active ? 'text-accent-text' : 'text-muted hover:text-ink',
                  );
                }}
              >
                <Icon name={item.icon} size={24} />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
