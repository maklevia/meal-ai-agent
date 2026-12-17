import { getRouteApi, Link, useNavigate } from '@tanstack/react-router';
import { Button } from 'src/components/ui/button';
import { RegisterArt } from 'src/features/auth/components/AuthArt';
import { AuthLayout } from 'src/features/auth/components/AuthLayout';
import { RegisterForm } from 'src/features/auth/components/RegisterForm';

export function RegisterScreen() {
  const { invitation } = getRouteApi('/register').useRouteContext();
  const { token } = getRouteApi('/register').useSearch();
  const navigate = useNavigate();

  if (invitation === null || !token) {
    return (
      <AuthLayout
        title='This invitation link doesn’t work'
        subtitle='It may have expired, been used already, or been copied incompletely. Links last 24 hours. Ask the person who invited you for a new one.'
        logoWidth={184}
        panel={<RegisterArt />}
      >
        <Button asChild className='w-full'>
          <Link to='/login'>Go to login</Link>
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title='Create your account'
      logoWidth={184}
      panel={<RegisterArt />}
    >
      <RegisterForm
        invitation={invitation}
        invitationCode={token}
        onSuccess={() => navigate({ to: '/', replace: true })}
      />
    </AuthLayout>
  );
}

export function RegisterPendingScreen() {
  return (
    <AuthLayout
      title='Checking your invitation…'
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
