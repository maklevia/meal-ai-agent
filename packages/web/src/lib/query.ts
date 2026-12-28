import type { UseQueryResult } from '@tanstack/react-query';
import { toApiError } from 'src/lib/api';
import { ServerPhase, type ServerState } from 'src/types/server-state';

export function toServerState<T>(query: UseQueryResult<T>): ServerState<T> {
  if (query.isPending) return { phase: ServerPhase.Pending };
  if (query.isError && query.data === undefined)
    return {
      phase: ServerPhase.Error,
      error: toApiError(query.error),
      retry: () => query.refetch(),
    };
  return { phase: ServerPhase.Ready, data: query.data as T };
}
