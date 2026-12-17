import type { ReactNode } from 'react';
import { ThemeToggle } from 'src/components/ThemeToggle';

export function AuthLayout({
  title,
  subtitle,
  footer,
  children,
}: {
  title: string;
  subtitle: string;
  footer?: string;
  children: ReactNode;
}) {
  return (
    <div className='relative flex min-h-dvh bg-background text-foreground'>
      <ThemeToggle className='absolute right-3 top-3 z-10' />

      <main className='flex flex-1 flex-col items-center justify-center p-6'>
        <div className='w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow)]'>
          <img src='/assets/logo.png' alt='Meal AI' className='w-54' />
          <h1 className='mt-4 font-display text-2xl font-semibold'>{title}</h1>
          <p className='mt-1 text-sm text-muted-foreground'>{subtitle}</p>
          <div className='mt-6'>{children}</div>
          {footer && (
            <p className='mt-6 text-xs text-muted-foreground'>{footer}</p>
          )}
        </div>
      </main>

      {/* decorative photo panel, desktop only (design .table = primary bg) */}
      <div
        className='relative hidden flex-1 overflow-hidden bg-primary lg:block'
        aria-hidden='true'
      >
        <img
          src='/assets/food-bread.svg'
          alt=''
          className='absolute left-[22%] top-[26%] w-[74%] rotate-[28deg]'
        />
        <img
          src='/assets/food-apple.svg'
          alt=''
          className='absolute -left-[14%] -top-[6%] w-1/2'
        />
        <img
          src='/assets/food-citrus.svg'
          alt=''
          className='absolute -bottom-[9%] -left-[10%] w-[46%] -rotate-[20deg]'
        />
      </div>
    </div>
  );
}
