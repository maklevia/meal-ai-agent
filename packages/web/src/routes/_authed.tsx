import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { sessionQueryOptions } from 'src/features/auth/session';

export const Route = createFileRoute('/_authed')({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.query(sessionQueryOptions);
    if (!user) throw redirect({ to: '/login' });
  },
  component: () => <Outlet />,
});
