import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

type CardProps = {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Card({
  title,
  description,
  action,
  id,
  className,
  children,
}: CardProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        'rounded-card bg-surface p-4 shadow-card scroll-mt-28 sm:p-5',
        className,
      )}
    >
      {title ? (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id={headingId} className="text-lg font-extrabold leading-tight">
              {title}
            </h2>
            {description ? (
              <p className="mt-0.5 text-sm text-muted">{description}</p>
            ) : null}
          </div>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}
