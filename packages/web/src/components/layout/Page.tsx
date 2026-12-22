import type { ReactNode } from 'react';

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className='mx-auto flex min-h-full w-full max-w-[860px] flex-col gap-6 px-10 pb-14 pt-9'>
      {children}
    </div>
  );
}
