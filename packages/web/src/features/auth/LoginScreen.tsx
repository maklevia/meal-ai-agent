import { useNavigate } from '@tanstack/react-router';
import { AuthLayout } from 'src/features/auth/components/AuthLayout';
import { LoginForm } from 'src/features/auth/components/LoginForm';

export function LoginScreen() {
  const navigate = useNavigate();

  return (
    <AuthLayout
      title='MealAI'
      subtitle='Sign in to continue.'
      children={
        <LoginForm onSuccess={() => navigate({ to: '/', replace: true })} />
      }
    ></AuthLayout>
  );
}
