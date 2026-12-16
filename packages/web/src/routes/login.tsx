import { createFileRoute, redirect } from '@tanstack/react-router';
import { LoginScreen } from 'src/features/auth/LoginScreen';
import { authKeys } from 'src/features/auth/constants';

export const Route = createFileRoute('/login')({
  beforeLoad: ({ context }) => {
    if (context.queryClient.getQueryData(authKeys.session)) {
      throw redirect({ to: '/' });
    }
  },
  component: LoginScreen,
});
