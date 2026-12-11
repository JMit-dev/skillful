import { Link } from 'react-router';

export function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-extrabold">This page doesn’t exist</h1>
      <p className="mt-2 text-muted">
        Your diary card is still safe on this device.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-bold text-accent-ink"
      >
        Go to today
      </Link>
    </div>
  );
}
