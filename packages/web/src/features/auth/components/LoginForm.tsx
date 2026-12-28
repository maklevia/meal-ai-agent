import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormField } from 'src/components/forms/FormField';
import { FormServerError } from 'src/components/forms/FormServerError';
import { PasswordField } from 'src/components/forms/PasswordField';
import { SubmitButton } from 'src/components/forms/SubmitButton';
import { AUTH_LABELS } from 'src/features/auth/constants';
import { useLoginView } from 'src/features/auth/hooks/use-login-view';
import { loginFormSchema } from 'src/features/auth/schemas';
import type { LoginFormValues } from 'src/features/auth/types';

type LoginFormProps = {
  onSuccess: () => void;
};

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { isPending, serverError, submit: handleLogin } = useLoginView({
    onSuccess,
  });

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onSubmit',
  });

  const submit = form.handleSubmit(handleLogin);

  return (
    <form onSubmit={submit} className='flex flex-col gap-[18px]' noValidate>
      <FormServerError message={serverError} />
      <FormField
        id='email'
        label={AUTH_LABELS.email}
        type='email'
        autoComplete='email'
        error={form.formState.errors.email?.message}
        {...form.register('email')}
      />
      <PasswordField
        id='password'
        label={AUTH_LABELS.password}
        autoComplete='current-password'
        error={form.formState.errors.password?.message}
        {...form.register('password')}
      />
      <SubmitButton
        pending={isPending}
        pendingLabel={AUTH_LABELS.loggingIn}
      >
        {AUTH_LABELS.loginButton}
      </SubmitButton>
    </form>
  );
}
