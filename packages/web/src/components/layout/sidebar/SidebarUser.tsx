import { Link } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';
import { ThemeToggle } from 'src/components/ThemeToggle';
import { Avatar } from 'src/components/ui/avatar';
import { useSession } from 'src/features/auth/hooks/use-session';

export function SidebarUser() {
  const { data: user } = useSession();
  if (!user) return null;

  return (
    <div className='flex h-[65px] items-center gap-2.5 border-t border-border pl-5 pr-2.5'>
      <Link
        to={ROUTES.profile}
        className='flex flex-1 min-w-0 items-center gap-2.5 rounded-xl hover:bg-muted'
      >
        <Avatar name={user.name} />
        <span className='min-w-0 flex-1 truncate font-semibold'>
          {user.name}
        </span>
      </Link>
      <ThemeToggle />
    </div>
  );
}
