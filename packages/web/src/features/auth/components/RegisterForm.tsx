import { zodResolver } from '@hookform/resolvers/zod';
import type { RegistrationInvitationDto } from '@meal/contracts';
import { useForm } from 'react-hook-form';
import { FormField } from 'src/components/forms/FormField';
import { FormServerError } from 'src/components/forms/FormServerError';
import { PasswordField } from 'src/components/forms/PasswordField';
import { SubmitButton } from 'src/components/forms/SubmitButton';
import { AUTH_LABELS, MESSAGES } from 'src/features/auth/constants';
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

  const handleRegister = (values: RegisterFormValues) => {
    register.mutate(
      {
        invitationCode: values.invitationCode,
        name: values.name,
        password: values.password,
      },
      { onSuccess },
    );
  };

  const submit = form.handleSubmit(handleRegister);

  const serverError = register.error
    ? getErrorMessage(register.error, MESSAGES.createAccountError)
    : null;

  return (
    <form onSubmit={submit} className='flex flex-col gap-4' noValidate>
      <FormServerError message={serverError} />
      <FormField
        id='email'
        label={AUTH_LABELS.email}
        type='email'
        value={invitation.email}
        readOnly
        hint={
          <span className='flex items-center gap-2'>
            {AUTH_LABELS.invitedAs}
            <span className='inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-[3px] text-[13px] font-semibold text-foreground'>
              {invitation.role}
            </span>
          </span>
        }
      />
      <FormField
        id='name'
        label={AUTH_LABELS.name}
        type='text'
        maxLength={25}
        autoComplete='name'
        error={form.formState.errors.name?.message}
        {...form.register('name')}
      />
      <PasswordField
        id='password'
        label={AUTH_LABELS.password}
        autoComplete='new-password'
        hint={AUTH_LABELS.passwordHint}
        error={form.formState.errors.password?.message}
        {...form.register('password')}
      />
      <PasswordField
        id='confirmPassword'
        label={AUTH_LABELS.confirmPassword}
        autoComplete='new-password'
        error={form.formState.errors.confirmPassword?.message}
        {...form.register('confirmPassword')}
      />
      <SubmitButton
        pending={register.isPending}
        pendingLabel={AUTH_LABELS.creatingAccount}
      >
        {AUTH_LABELS.createAccount}
      </SubmitButton>
    </form>
  );
}
