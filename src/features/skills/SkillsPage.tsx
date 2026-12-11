import { useDeferredValue } from 'react';
import { useSearchParams } from 'react-router';
import {
  MODULES,
  MODULE_NAMES,
  SKILLS,
  type ModuleId,
} from '@/shared/constants/card';
import { Icon } from '@/shared/components/ui/Icon';
import { useDiary } from '@/shared/hooks/useDiary';
import { cn } from '@/shared/utils/cn';
import { searchSkills } from './utils/searchSkills';

const FILTERS: { id: ModuleId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  ...MODULES.map((m) => ({ id: m, label: MODULE_NAMES[m] })),
];

function useSkillUse(): Map<number, number> {
  const { weeks } = useDiary();
  const counts = new Map<number, number>();
  for (const week of Object.values(weeks)) {
    for (const day of Object.values(week.days)) {
      for (const id of day?.skills ?? [])
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
}

export function SkillsPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const rawModule = params.get('module');
  const module = (MODULES as readonly string[]).includes(rawModule ?? '')
    ? (rawModule as ModuleId)
    : 'all';
  const deferredQuery = useDeferredValue(query);
  const results = searchSkills(SKILLS, deferredQuery, module);
  const uses = useSkillUse();

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <>
      <header className="mb-4">
        <h1 className="text-[1.75rem] leading-tight font-extrabold">Skills</h1>
        <p className="text-muted">All 31 skills on the card, by module.</p>
      </header>

      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-10 -mx-4 mb-4 bg-ground/95 px-4 pt-1 pb-3 backdrop-blur-md">
        <label htmlFor="skill-search" className="sr-only">
          Search skills
        </label>
        <div className="relative">
          <Icon
            name="search"
            size={20}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
          />
          <input
            id="skill-search"
            type="search"
            name="q"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            placeholder="Search by name, number, or idea…"
            value={query}
            onChange={(e) => setParam('q', e.target.value)}
            className="min-h-12 w-full rounded-full border border-line bg-surface pr-4 pl-11 text-base shadow-card placeholder:text-muted/80 focus:border-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/30"
          />
        </div>
        <div
          role="group"
          aria-label="Filter by module"
          className="relative -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={module === f.id}
              onClick={() => setParam('module', f.id === 'all' ? '' : f.id)}
              className={cn(
                'min-h-11 shrink-0 rounded-full px-4 text-sm font-bold transition-colors duration-150',
                module === f.id
                  ? 'bg-accent text-accent-ink'
                  : 'bg-surface text-ink shadow-card hover:bg-sunken',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {results.length} {results.length === 1 ? 'skill' : 'skills'} found
      </p>

      {results.length === 0 ? (
        <div className="rounded-card bg-surface p-6 text-center shadow-card">
          <p className="font-bold">No skills match “{query}”.</p>
          <p className="mt-1 text-muted">
            Try a shorter word, or a number from the card like 13.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {MODULES.map((m) => {
            const inModule = results.filter((s) => s.module === m);
            if (inModule.length === 0) return null;
            return (
              <section key={m} aria-labelledby={`module-${m}`}>
                <h2
                  id={`module-${m}`}
                  className="mb-2 text-sm font-extrabold tracking-wide text-muted uppercase"
                >
                  {MODULE_NAMES[m]}
                </h2>
                <ul className="divide-y divide-line overflow-hidden rounded-card bg-surface shadow-card">
                  {inModule.map((skill) => {
                    const count = uses.get(skill.id) ?? 0;
                    return (
                      <li key={skill.id} className="flex gap-3 p-4">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-extrabold text-accent-text tabular-nums">
                          {skill.id}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-extrabold leading-snug">
                            {skill.name}
                            {skill.hint ? (
                              <span className="font-semibold text-muted">
                                {' '}
                                ({skill.hint})
                              </span>
                            ) : null}
                          </h3>
                          <p className="mt-1 text-[0.95rem] leading-relaxed">
                            {skill.description}
                          </p>
                          {count > 0 ? (
                            <p className="mt-1.5 text-sm font-semibold text-accent-text tabular-nums">
                              Practiced on {count}{' '}
                              {count === 1 ? 'day' : 'days'}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}
