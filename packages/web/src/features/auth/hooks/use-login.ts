import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authKeys } from 'src/features/auth/constants';
import { authApi } from 'src/features/auth/services/auth.api';
import type { GlobalErrorMeta } from 'src/lib/query-meta';

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.session, user);
    },
    meta: { silentError: true } satisfies GlobalErrorMeta,
  });
}
