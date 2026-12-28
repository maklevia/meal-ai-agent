import { MESSAGES } from 'src/features/auth/constants';
import { useLogin } from 'src/features/auth/hooks/use-login';
import type { LoginFormValues } from 'src/features/auth/types';
import { getErrorMessage } from 'src/lib/api';

type UseLoginViewOptions = {
  onSuccess: () => void;
};

export function useLoginView({ onSuccess }: UseLoginViewOptions) {
  const login = useLogin();
  const serverError = login.error
    ? getErrorMessage(login.error, MESSAGES.signInError)
    : null;
  const submit = (values: LoginFormValues) => login.mutate(values, { onSuccess });
  return { isPending: login.isPending, serverError, submit };
}
