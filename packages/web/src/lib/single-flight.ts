/**
 * Returns a runner that executes the factory at most once at a time: while the
 * in-flight promise is pending, every call shares it. The slot clears when the
 * promise settles, so the next call starts a fresh one.
 */
export function createSingleFlight<T>() {
  let inflight: Promise<T> | null = null;

  return (factory: () => Promise<T>): Promise<T> => {
    inflight ??= factory().finally(() => {
      inflight = null;
    });
    return inflight;
  };
}
