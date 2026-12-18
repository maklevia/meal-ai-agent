import type { ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';

export function FieldMessage({
  error,
  hint,
}: {
  error?: string;
  hint?: ReactNode;
}) {
  if (error) {
    return (
      <p
        role='alert'
        className='flex items-start gap-1.5 text-sm font-medium text-destructive'
      >
        <CircleAlert className='mt-0.5 size-4 shrink-0' />
        <span>{error}</span>
      </p>
    );
  }
  if (hint) {
    return <div className='text-[13px] text-muted-foreground'>{hint}</div>;
  }
  return null;
}
