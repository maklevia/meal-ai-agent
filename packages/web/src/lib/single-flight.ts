export function createSingleFlight<T>() {
  let inflight: Promise<T> | null = null;

  return (factory: () => Promise<T>): Promise<T> => {
    inflight ??= factory().finally(() => {
      inflight = null;
    });
    return inflight;
  };
}
