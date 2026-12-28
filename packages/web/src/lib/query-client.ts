import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { ApiError } from 'src/lib/api';
import { HTTP_STATUS, MAX_QUERY_RETRIES } from 'src/lib/api/constants';
import {
  handleGlobalMutationError,
  handleGlobalQueryError,
} from 'src/lib/api/global-error-handler';
import { QUERY_STALE_TIME } from 'src/lib/constants';
import type { GlobalErrorMeta } from 'src/lib/query-meta';

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => handleGlobalQueryError(error, query),
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) =>
      handleGlobalMutationError(
        error,
        mutation.options.meta as GlobalErrorMeta | undefined,
      ),
  }),
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME,
      retry: (failureCount, error) => {
        if (
          error instanceof ApiError &&
          error.status !== 0 &&
          error.status < HTTP_STATUS.InternalServerError
        )
          return false;
        return failureCount < MAX_QUERY_RETRIES;
      },
    },
    mutations: { retry: false },
  },
});
