import { QueryClient } from '@tanstack/react-query';
import { ApiError } from 'src/lib/api';
import { HTTP_STATUS, MAX_QUERY_RETRIES } from 'src/lib/api/constants';
import { QUERY_STALE_TIME } from 'src/lib/constants';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME,
      retry: (failureCount, error) => {
        if (
          error instanceof ApiError &&
          error.status < HTTP_STATUS.InternalServerError
        )
          return false;
        return failureCount < MAX_QUERY_RETRIES;
      },
    },
    mutations: { retry: false },
  },
});
