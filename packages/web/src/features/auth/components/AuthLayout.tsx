import type { ReactNode } from 'react';
import { ThemeToggle } from 'src/components/ThemeToggle';

/**
 * Split-screen auth layout matching the design:
 * left = centered column (max 380px) on --background, right = coral art panel
 * (hidden <=1000px, where the form goes top-aligned full-width).
 */
export function AuthLayout({
  title,
  subtitle,
  footer,
  logoWidth = 216,
  panel,
  children,
}: {
  title?: string;
  subtitle?: string;
  footer?: string;
  logoWidth?: number;
  panel?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className='grid min-h-dvh bg-background text-foreground min-[1001px]:grid-cols-2'>
      <main className='relative flex flex-col items-center justify-start px-5 pb-8 pt-14 min-[1001px]:justify-center min-[1001px]:p-[40px_24px]'>
        <ThemeToggle className='absolute right-3 top-3' />

        <div className='flex w-full max-w-[380px] flex-col gap-[26px]'>
          <img
            src='/assets/logo.png'
            alt='Meal AI Agent'
            style={{ width: logoWidth, height: 'auto' }}
          />
          {(title || subtitle) && (
            <div className='flex flex-col gap-1.5'>
              {title && <h1>{title}</h1>}
              {subtitle && <p className='text-muted-foreground'>{subtitle}</p>}
            </div>
          )}
          {children}
          {footer && <p className='text-[13px] text-muted-foreground'>{footer}</p>}
        </div>
      </main>

      <div
        className='relative hidden overflow-hidden bg-[#EF6144] min-[1001px]:block dark:bg-[#B8432A]'
        aria-hidden='true'
      >
        {panel}
      </div>
    </div>
  );
}
