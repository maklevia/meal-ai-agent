/** Design mock renders finished rows as "Finished 15 Dec". */
export function formatFinishedAt(finishedAt: string): string {
  return new Date(finishedAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });
}
