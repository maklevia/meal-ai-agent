import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authKeys } from 'src/features/auth/constants';
import { authApi } from 'src/features/auth/services/auth.api';

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (user) => queryClient.setQueryData(authKeys.session, user),
  });
}
