import { zodResolver } from '@hookform/resolvers/zod';
import type { RegistrationInvitationDto } from '@meal/contracts';
import { useForm } from 'react-hook-form';
import { FormField } from 'src/components/forms/FormField';
import { FormServerError } from 'src/components/forms/FormServerError';
import { PasswordField } from 'src/components/forms/PasswordField';
import { SubmitButton } from 'src/components/forms/SubmitButton';
import { useRegister } from 'src/features/auth/hooks/use-register';
import { registerFormSchema } from 'src/features/auth/schemas';
import type { RegisterFormValues } from 'src/features/auth/types';
import { getErrorMessage } from 'src/lib/api';

type RegisterFormProps = {
  invitation: RegistrationInvitationDto;
  invitationCode: string;
  onSuccess: () => void;
};

export function RegisterForm({
  invitation,
  invitationCode,
  onSuccess,
}: RegisterFormProps) {
  const register = useRegister();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { invitationCode, name: '', password: '', confirmPassword: '' },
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

  const serverError = register.error
    ? getErrorMessage(register.error, 'Could not create the account. Try again.')
    : null;

  return (
    <form onSubmit={submit} className='flex flex-col gap-4' noValidate>
      <FormServerError message={serverError} />
      <FormField
        id='email'
        label='Email'
        type='email'
        value={invitation.email}
        readOnly
        hint={
          <span className='flex items-center gap-2'>
            Invited as
            <span className='inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-[3px] text-[13px] font-semibold text-foreground'>
              {invitation.role}
            </span>
          </span>
        }
      />
      <FormField
        id='name'
        label='Name'
        type='text'
        maxLength={25}
        autoComplete='name'
        error={form.formState.errors.name?.message}
        {...form.register('name')}
      />
      <PasswordField
        id='password'
        label='Password'
        autoComplete='new-password'
        hint='At least 8 characters'
        error={form.formState.errors.password?.message}
        {...form.register('password')}
      />
      <PasswordField
        id='confirmPassword'
        label='Confirm password'
        autoComplete='new-password'
        error={form.formState.errors.confirmPassword?.message}
        {...form.register('confirmPassword')}
      />
      <SubmitButton pending={register.isPending} pendingLabel='Creating account…'>
        Create account
      </SubmitButton>
    </form>
  );
}
