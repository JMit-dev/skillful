import { WeekActions } from '@/features/backup';
import { WeekPage } from '@/features/week';

export function WeekRoute() {
  return <WeekPage renderActions={(start) => <WeekActions start={start} />} />;
}
