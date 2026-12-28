import { MESSAGES } from 'src/features/auth/constants';
import { useRegister } from 'src/features/auth/hooks/use-register';
import type { RegisterFormValues } from 'src/features/auth/types';
import { getErrorMessage } from 'src/lib/api';

type UseRegisterViewOptions = {
  onSuccess: () => void;
};

export function useRegisterView({ onSuccess }: UseRegisterViewOptions) {
  const register = useRegister();
  const serverError = register.error
    ? getErrorMessage(register.error, MESSAGES.createAccountError)
    : null;
  const submit = (values: RegisterFormValues) =>
    register.mutate(
      {
        invitationCode: values.invitationCode,
        name: values.name,
        password: values.password,
      },
      { onSuccess },
    );
  return { isPending: register.isPending, serverError, submit };
}
