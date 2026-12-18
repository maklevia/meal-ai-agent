import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormField } from 'src/components/forms/FormField';
import { FormServerError } from 'src/components/forms/FormServerError';
import { PasswordField } from 'src/components/forms/PasswordField';
import { SubmitButton } from 'src/components/forms/SubmitButton';
import { useLogin } from 'src/features/auth/hooks/use-login';
import { loginFormSchema } from 'src/features/auth/schemas';
import type { LoginFormValues } from 'src/features/auth/types';
import { getErrorMessage } from 'src/lib/api';

type LoginFormProps = {
  onSuccess: () => void;
};

export function LoginForm({ onSuccess }: LoginFormProps) {
  const login = useLogin();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onSubmit',
  });

  const submit = form.handleSubmit((values) => login.mutate(values, { onSuccess }));

  const serverError = login.error
    ? getErrorMessage(login.error, 'Could not sign in. Try again.')
    : null;

  return (
    <form onSubmit={submit} className='flex flex-col gap-[18px]' noValidate>
      <FormServerError message={serverError} />
      <FormField
        id='email'
        label='Email'
        type='email'
        autoComplete='email'
        error={form.formState.errors.email?.message}
        {...form.register('email')}
      />
      <PasswordField
        id='password'
        label='Password'
        autoComplete='current-password'
        error={form.formState.errors.password?.message}
        {...form.register('password')}
      />
      <SubmitButton pending={login.isPending} pendingLabel='Logging in…'>
        Log in
      </SubmitButton>
    </form>
  );
}
