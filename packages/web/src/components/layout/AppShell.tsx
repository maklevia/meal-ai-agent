import { type ReactNode } from 'react';
import { Sidebar } from 'lucide-react';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className='grid h-dvh grid-cols-[284px_minmax(0,1fr)] bg-background text-foreground'>
      <Sidebar />
      <main className='relative flex h-dvh min-h-0 min-w-0 flex-col'>
        {children}
      </main>
    </div>
  );
}
