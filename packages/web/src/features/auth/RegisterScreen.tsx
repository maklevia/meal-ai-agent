import { getRouteApi, useNavigate } from '@tanstack/react-router';
import { Button } from 'src/components/ui/button';
import { AuthLayout } from 'src/features/auth/components/AuthLayout';
import { RegisterForm } from 'src/features/auth/components/RegisterForm';

export function RegisterScreen() {
  const { invitation } = getRouteApi('/register').useRouteContext();
  const { token } = getRouteApi('/register').useSearch();
  const navigate = useNavigate();

  if (invitation === null || !token) {
    return (
      <AuthLayout
        title='Create your account'
        subtitle='This invitation link is invalid or has expired.'
      >
        <Button
          className='w-full'
          onClick={() => navigate({ to: '/login', replace: true })}
        >
          Go to login
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title='Create your account'
      subtitle={`Create your account for ${invitation.email}`}
    >
      <RegisterForm
        invitation={invitation}
        invitationCode={token}
        onSuccess={() => navigate({ to: '/', replace: true })}
      />
    </AuthLayout>
  );
}
