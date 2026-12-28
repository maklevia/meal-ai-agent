import { createFileRoute, redirect } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';
import { LoginScreen } from 'src/features/auth/LoginScreen';
import { sessionQueryOptions } from 'src/features/auth/session';

export const Route = createFileRoute('/login')({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.query(sessionQueryOptions);
    if (user) throw redirect({ to: ROUTES.home });
  },
  component: LoginScreen,
});
