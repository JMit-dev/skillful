import { cn } from '@/shared/utils/cn';

export type SectionLink = { id: string; label: string; done: boolean };

/** Sticky jump links to each card on the day, with a dot once a card has answers. */
export function SectionNav({ sections }: { sections: SectionLink[] }) {
  const doneCount = sections.filter((s) => s.done).length;
  return (
    <nav
      aria-label={`Sections, ${doneCount} of ${sections.length} started`}
      className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-10 -mx-4 mb-4 bg-ground/95 px-4 py-2 backdrop-blur-md"
    >
      <ul className="relative -mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
        {sections.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              onClick={(event) => {
                event.preventDefault();
                const target = document.getElementById(s.id);
                const reduce = window.matchMedia?.(
                  '(prefers-reduced-motion: reduce)',
                ).matches;
                target?.scrollIntoView({
                  behavior: reduce ? 'auto' : 'smooth',
                  block: 'start',
                });
                target
                  ?.querySelector<HTMLElement>('button, input')
                  ?.focus({ preventScroll: true });
              }}
              className={cn(
                'inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-bold whitespace-nowrap shadow-card transition-colors duration-150',
                s.done
                  ? 'bg-accent-soft text-accent-text'
                  : 'bg-surface text-ink hover:bg-sunken',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'size-2 rounded-full',
                  s.done ? 'bg-accent' : 'ring-1 ring-muted',
                )}
              />
              {s.label}
              <span className="sr-only">
                {s.done ? ', started' : ', not started'}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
