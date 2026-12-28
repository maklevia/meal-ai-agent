import { useCallback } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';
import { LoginArt } from 'src/features/auth/components/AuthArt';
import { AuthLayout } from 'src/features/auth/components/AuthLayout';
import { LoginForm } from 'src/features/auth/components/LoginForm';
import { AUTH_LABELS } from 'src/features/auth/constants';

export function LoginScreen() {
  const navigate = useNavigate();
  const handleSuccess = useCallback(
    () => navigate({ to: ROUTES.home, replace: true }),
    [navigate],
  );

  return (
    <AuthLayout
      title={AUTH_LABELS.loginTitle}
      subtitle={AUTH_LABELS.loginSubtitle}
      footer={AUTH_LABELS.loginFooter}
      logoWidth={216}
      panel={<LoginArt />}
    >
      <LoginForm onSuccess={handleSuccess} />
    </AuthLayout>
  );
}
