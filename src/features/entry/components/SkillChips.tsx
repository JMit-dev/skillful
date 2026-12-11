import { MODULES, MODULE_NAMES, type Skill } from '@/shared/constants/card';
import { cn } from '@/shared/utils/cn';

type SkillChipsProps = {
  skills: Skill[];
  selected: number[];
  onToggle: (id: number) => void;
};

export function SkillChips({ skills, selected, onToggle }: SkillChipsProps) {
  const chosen = new Set(selected);
  return (
    <div className="space-y-4">
      {MODULES.map((module) => {
        const inModule = skills.filter((s) => s.module === module);
        if (inModule.length === 0) return null;
        const count = inModule.filter((s) => chosen.has(s.id)).length;
        return (
          <fieldset key={module}>
            <legend className="mb-2 flex w-full items-baseline justify-between text-sm font-bold text-muted">
              <span>{MODULE_NAMES[module]}</span>
              {count > 0 ? (
                <span className="tabular-nums text-accent-text">
                  {count} used
                </span>
              ) : null}
            </legend>
            <div className="flex flex-wrap gap-2">
              {inModule.map((skill) => {
                const on = chosen.has(skill.id);
                return (
                  <button
                    key={skill.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onToggle(skill.id)}
                    title={skill.hint}
                    className={cn(
                      'settle inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-left text-[0.95rem] font-semibold transition-[background-color,color,transform] duration-150 active:scale-95',
                      on
                        ? 'bg-accent text-accent-ink'
                        : 'bg-sunken text-ink hover:bg-sunken-hover',
                    )}
                  >
                    <span
                      className={cn(
                        'text-xs font-bold tabular-nums',
                        on ? 'text-accent-ink' : 'text-muted',
                      )}
                    >
                      {skill.id}
                    </span>
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
