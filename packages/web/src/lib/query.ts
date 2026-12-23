import type { UseQueryResult } from '@tanstack/react-query';
import { toApiError } from 'src/lib/api';
import type { ServerState } from 'src/types/server-state';

export function toServerState<T>(query: UseQueryResult<T>): ServerState<T> {
  if (query.isPending) return { phase: 'pending' };
  if (query.isError)
    return {
      phase: 'error',
      error: toApiError(query.error),
      retry: () => query.refetch(),
    };
  return { phase: 'ready', data: query.data };
}
