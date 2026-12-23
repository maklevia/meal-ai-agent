import type { ReactNode } from 'react';

type StateViewProps = {
  media?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function StateView({
  media,
  title,
  description,
  action,
}: StateViewProps) {
  return (
    <div className='m-auto flex flex-col items-center gap-3.5 p-12 px-5 text-center'>
      {media}
      <h2>{title}</h2>
      {description && (
        <p className='max-w-[42ch] text-muted-foreground'>{description}</p>
      )}
      {action}
    </div>
  );
}
