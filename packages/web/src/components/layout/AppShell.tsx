import { useCallback, type ReactNode } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from 'src/components/ui/button';
import { useLogout } from 'src/features/auth/hooks/use-logout';
import { useSession } from 'src/features/auth/hooks/use-session';

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const { data: user } = useSession();
  const logout = useLogout();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    logout.mutate(undefined, {
      onSettled: () => navigate({ to: '/login', replace: true }),
    });
  }, [logout, navigate]);

  return (
    <div className='min-h-dvh bg-background'>
      <header className='flex items-center justify-between border-b border-border px-4 py-3'>
        <span className='font-semibold'>Meal AI</span>

        <div className='flex items-center gap-3'>
          <span className='text-sm text-muted-foreground'>{user?.name}</span>
          <Button
            variant='outline'
            size='sm'
            disabled={logout.isPending}
            onClick={handleLogout}
          >
            {logout.isPending ? 'Signing out…' : 'Sign out'}
          </Button>
        </div>
      </header>

      <main className='mx-auto w-full max-w-5xl p-4'>{children}</main>
    </div>
  );
}
