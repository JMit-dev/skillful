import { RouterProvider } from 'react-router';
import { LockGate } from '@/features/lock';
import { router } from './router';

export function App() {
  return (
    <LockGate>
      <RouterProvider router={router} />
    </LockGate>
  );
}
