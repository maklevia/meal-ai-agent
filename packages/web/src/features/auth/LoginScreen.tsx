import { useCallback } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { LoginArt } from 'src/features/auth/components/AuthArt';
import { AuthLayout } from 'src/features/auth/components/AuthLayout';
import { LoginForm } from 'src/features/auth/components/LoginForm';

export function LoginScreen() {
  const navigate = useNavigate();
  const handleSuccess = useCallback(
    () => navigate({ to: '/', replace: true }),
    [navigate],
  );

  return (
    <AuthLayout
      title='Log in'
      subtitle='Find dinner in what you already have.'
      footer='Meal AI is invitation only. To join, open the link in your invitation.'
      logoWidth={216}
      panel={<LoginArt />}
    >
      <LoginForm onSuccess={handleSuccess} />
    </AuthLayout>
  );
}
