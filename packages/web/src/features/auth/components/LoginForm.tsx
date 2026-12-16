import { loginBodySchema, type LoginBody } from '@meal/contracts';
import { useLogin } from 'src/features/auth/hooks/use-login';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from 'src/components/ui/input';
import { Label } from 'src/components/ui/label';
import { Button } from 'src/components/ui/button';
import { ApiError } from 'src/lib/api';

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const login = useLogin();

  const form = useForm<LoginBody>({
    resolver: zodResolver(loginBodySchema),
    defaultValues: { email: '', password: '' },
    mode: 'onSubmit',
  });

  const submit = form.handleSubmit((values) => {
    login.mutate(values, { onSuccess });
  });

  const serverError =
    login.error instanceof ApiError
      ? login.error.message
      : login.error
        ? 'Could not sign in. Try again.'
        : null;

  return (
    <form onSubmit={submit} className='space-y-4' noValidate>
      <div className='space-y-2'>
        <Label htmlFor='email'>Email</Label>
        <Input
          id='email'
          type='email'
          autoComplete='email'
          aria-invalid={Boolean(form.formState.errors.email)}
          {...form.register('email')}
        />
        {form.formState.errors.email && (
          <p className='text-sm text-red-400'>
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      <div className='space-y-2'>
        <Label htmlFor='password'>Password</Label>
        <Input
          id='password'
          type='password'
          autoComplete='current-password'
          aria-invalid={Boolean(form.formState.errors.password)}
          {...form.register('password')}
        />
        {form.formState.errors.password && (
          <p className='text-sm text-red-400'>
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      {serverError && (
        <p role='alert' className='text-sm text-red-400'>
          {serverError}
        </p>
      )}

      <Button type='submit' className='w-full' disabled={login.isPending}>
        {login.isPending ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  );
}
