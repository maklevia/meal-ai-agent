import { zodResolver } from '@hookform/resolvers/zod';
import type { RegistrationInvitationDto } from '@meal/contracts';
import { useForm } from 'react-hook-form';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Label } from 'src/components/ui/label';
import { useRegister } from 'src/features/auth/hooks/use-register';
import {
  registerFormSchema,
  type RegisterFormValues,
} from 'src/features/auth/schemas';
import { ApiError } from 'src/lib/api';

interface RegisterFormProps {
  invitation: RegistrationInvitationDto;
  invitationCode: string;
  onSuccess: () => void;
}

export function RegisterForm({
  invitation,
  invitationCode,
  onSuccess,
}: RegisterFormProps) {
  const register = useRegister();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      invitationCode,
      name: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onSubmit',
  });

  const submit = form.handleSubmit((values) => {
    register.mutate(
      {
        invitationCode: values.invitationCode,
        name: values.name,
        password: values.password,
      },
      { onSuccess },
    );
  });

  const serverError =
    register.error instanceof ApiError
      ? register.error.message
      : register.error
        ? 'Could not create the account. Try again.'
        : null;

  return (
    <form onSubmit={submit} className='space-y-4' noValidate>
      <div className='space-y-2'>
        <Label htmlFor='email'>Email</Label>
        <Input
          id='email'
          type='email'
          value={invitation.email}
          readOnly
          disabled
          className='opacity-70'
        />
        <p className='text-xs text-muted-foreground'>
          Invited role: {invitation.role}
        </p>
      </div>

      <div className='space-y-2'>
        <Label htmlFor='name'>Name</Label>
        <Input
          id='name'
          type='text'
          autoComplete='name'
          aria-invalid={Boolean(form.formState.errors.name)}
          {...form.register('name')}
        />
        {form.formState.errors.name && (
          <p className='text-sm text-red-400'>
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div className='space-y-2'>
        <Label htmlFor='password'>Password</Label>
        <Input
          id='password'
          type='password'
          autoComplete='new-password'
          aria-invalid={Boolean(form.formState.errors.password)}
          {...form.register('password')}
        />
        {form.formState.errors.password && (
          <p className='text-sm text-red-400'>
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      <div className='space-y-2'>
        <Label htmlFor='confirmPassword'>Confirm password</Label>
        <Input
          id='confirmPassword'
          type='password'
          autoComplete='new-password'
          aria-invalid={Boolean(form.formState.errors.confirmPassword)}
          {...form.register('confirmPassword')}
        />
        {form.formState.errors.confirmPassword && (
          <p className='text-sm text-red-400'>
            {form.formState.errors.confirmPassword.message}
          </p>
        )}
      </div>

      {serverError && (
        <p role='alert' className='text-sm text-red-400'>
          {serverError}
        </p>
      )}

      <Button type='submit' className='w-full' disabled={register.isPending}>
        {register.isPending ? 'Creating account…' : 'Create account'}
      </Button>
    </form>
  );
}
