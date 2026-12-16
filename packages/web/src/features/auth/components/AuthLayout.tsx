import type { ReactNode } from "react";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className='flex min-h-dvh items-center justify-center bg-background px-4'>
      <div className='w-full max-w-sm rounded-xl border border-border bg-card p-6'>
        <div className='mb-6 space-y-1'>
          <h1 className='text-xl font-semibold'>{title}</h1>
          <p className='text-sm text-muted-foreground'>{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
