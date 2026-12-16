import { QueryClient } from '@tanstack/react-query';
import { ApiError } from 'src/lib/api';
import { QUERY_STALE_TIME } from 'src/lib/constants';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME,
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status < 500) return false;
        return failureCount < 2;
      },
    },
    mutations: { retry: false },
  },
});
