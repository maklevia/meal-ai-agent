import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
};

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <>
      <header className='flex items-center gap-3'>
        <div className='min-w-0 flex-1'>
          <h1>{title}</h1>
        </div>
        {action}
      </header>
      {subtitle && <p className='-mt-5 text-muted-foreground'>{subtitle}</p>}
    </>
  );
}
