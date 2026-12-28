import type { UserDto } from '@meal/contracts';
import { queryOptions } from '@tanstack/react-query';
import { AUTH_SESSION_STALE_TIME, authKeys } from 'src/features/auth/constants';
import { authApi } from 'src/features/auth/services/auth.api';
import { ApiError } from 'src/lib/api';
import { HTTP_STATUS } from 'src/lib/api/constants';

export async function fetchSession(): Promise<UserDto | null> {
  try {
    return await authApi.me();
  } catch (error) {
    if (error instanceof ApiError && error.status === HTTP_STATUS.Unauthorized)
      return null;
    throw error;
  }
}

export const sessionQueryOptions = queryOptions({
  queryKey: authKeys.session,
  queryFn: fetchSession,
  staleTime: AUTH_SESSION_STALE_TIME,
});
