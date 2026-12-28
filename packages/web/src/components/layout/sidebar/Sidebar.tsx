import { Link } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { ROUTES } from 'src/app/nav';
import { UI_LABELS } from 'src/components/constants';
import { SidebarNav } from 'src/components/layout/sidebar/SidebarNav';
import { SidebarUser } from 'src/components/layout/sidebar/SidebarUser';
import { Button } from 'src/components/ui/button';
import { ASSETS } from 'src/lib/constants';

type SidebarProps = { threads?: ReactNode };

export function Sidebar({ threads }: SidebarProps) {
  return (
    <aside className='sticky top-0 flex h-dvh min-h-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground'>
      <Link to={ROUTES.chat} className='flex justify-center px-5 pb-3.5 pt-[18px]'>
        <img
          src={ASSETS.logo}
          alt={UI_LABELS.appName}
          className='block h-auto w-[138px]'
        />
      </Link>

      <SidebarNav />

      <div className='px-3 pb-3.5 pt-[18px]'>
        <Button variant='outline' className='w-full border-input bg-transparent' asChild>
          <Link to={ROUTES.chat}>
            <Plus className='size-[18px]' />
            {UI_LABELS.newChat}
          </Link>
        </Button>
      </div>

      <div className='min-h-0 flex-1 overflow-y-auto px-3 pb-3'>{threads}</div>

      <SidebarUser />
    </aside>
  );
}
