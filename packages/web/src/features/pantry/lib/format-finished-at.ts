import { LOCALE } from 'src/lib/constants';

export function formatFinishedAt(finishedAt: string): string {
  return new Date(finishedAt).toLocaleDateString(LOCALE, {
    day: 'numeric',
    month: 'short',
  });
}
