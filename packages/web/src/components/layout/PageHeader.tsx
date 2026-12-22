import type { ReactNode } from 'react';

/**
 * Design `.ph`: flex row, gap 12px, first div flex:1 min-width:0.
 * Subtitle is a sibling line pulled up under the header (design `.sub`: margin-top -20px).
 */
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
