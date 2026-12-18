import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { AppShell } from 'src/components/layout/AppShell';
import { sessionQueryOptions } from 'src/features/auth/session';

export const Route = createFileRoute('/_authed')({
  beforeLoad: async ({ context }) => {
    // fail closed: any session-check error (network, 5xx) still means "not logged in"
    const user = await context.queryClient
      .query(sessionQueryOptions)
      .catch(() => null);
    if (!user) throw redirect({ to: '/login' });
  },
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});
