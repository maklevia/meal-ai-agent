import { type ReactNode } from 'react';
import { Sidebar } from 'src/components/layout/sidebar/Sidebar';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className='grid min-h-dvh grid-cols-[284px_minmax(0,1fr)] bg-background text-foreground'>
      <Sidebar threads={<></>} />
      <main className='relative min-w-0'>{children}</main>
    </div>
  );
}
