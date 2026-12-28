import type { ApiError } from 'src/lib/api';

export const ServerPhase = {
  Pending: 'pending',
  Error: 'error',
  Ready: 'ready',
} as const;

export type ServerPhase = (typeof ServerPhase)[keyof typeof ServerPhase];

export type ServerState<T> =
  | { phase: typeof ServerPhase.Pending }
  | { phase: typeof ServerPhase.Error; error: ApiError; retry: () => void }
  | { phase: typeof ServerPhase.Ready; data: T };
