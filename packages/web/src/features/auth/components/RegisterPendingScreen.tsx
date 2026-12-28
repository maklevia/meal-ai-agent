import { RegisterArt } from 'src/features/auth/components/AuthArt';
import { AuthLayout } from 'src/features/auth/components/AuthLayout';
import { AUTH_LABELS } from 'src/features/auth/constants';

export function RegisterPendingScreen() {
  return (
    <AuthLayout
      title={AUTH_LABELS.checkingInvitation}
      logoWidth={184}
      panel={<RegisterArt />}
    >
      <div className='flex flex-col gap-[18px]' aria-busy='true'>
        <div className='h-[46px] animate-pulse rounded-lg bg-border' />
        <div className='h-[46px] animate-pulse rounded-lg bg-border' />
        <div className='h-[46px] animate-pulse rounded-lg bg-border' />
      </div>
    </AuthLayout>
  );
}
