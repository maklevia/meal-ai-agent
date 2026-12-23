import { ApiError } from 'src/lib/api';

export type ServerState<T> =
  | { phase: 'pending' }
  | { phase: 'error'; error: ApiError; retry: () => void }
  | { phase: 'ready'; data: T };
