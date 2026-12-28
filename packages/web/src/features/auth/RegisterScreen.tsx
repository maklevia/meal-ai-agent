import { useCallback } from 'react';
import { getRouteApi, Link, useNavigate } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';
import { Button } from 'src/components/ui/button';
import { RegisterArt } from 'src/features/auth/components/AuthArt';
import { AuthLayout } from 'src/features/auth/components/AuthLayout';
import { RegisterForm } from 'src/features/auth/components/RegisterForm';
import { AUTH_LABELS } from 'src/features/auth/constants';

export function RegisterScreen() {
  const { invitation } = getRouteApi('/register').useRouteContext();
  const { token } = getRouteApi('/register').useSearch();
  const navigate = useNavigate();
  const handleSuccess = useCallback(
    () => navigate({ to: ROUTES.home, replace: true }),
    [navigate],
  );

  if (invitation === null || !token) {
    return (
      <AuthLayout
        title={AUTH_LABELS.invalidInvitationTitle}
        subtitle={AUTH_LABELS.invalidInvitationSubtitle}
        logoWidth={184}
        panel={<RegisterArt />}
      >
        <Button asChild className='w-full'>
          <Link to={ROUTES.login}>{AUTH_LABELS.goToLogin}</Link>
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={AUTH_LABELS.registerTitle}
      logoWidth={184}
      panel={<RegisterArt />}
    >
      <RegisterForm
        invitation={invitation}
        invitationCode={token}
        onSuccess={handleSuccess}
      />
    </AuthLayout>
  );
}

