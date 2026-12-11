import { RATING_5 } from '@/shared/constants/card';
import { Icon } from '@/shared/components/ui/Icon';

export function RatingGuide() {
  return (
    <details className="group mb-4 rounded-card bg-surface shadow-card">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-card px-4 font-bold [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <Icon name="info" size={20} className="text-accent-text" />
          How to rate (0 to 5)
        </span>
        <Icon
          name="chevronDown"
          size={20}
          className="text-muted transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="px-4 pb-4">
        <ol className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm tabular-nums">
          {RATING_5.map((meaning, n) => (
            <li key={meaning}>
              <span className="font-extrabold">{n}</span> {meaning}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">
          Rate the highest each urge or emotion got that day. Tap a number again
          to clear it.
        </p>
      </div>
    </details>
  );
}
