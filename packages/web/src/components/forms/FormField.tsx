import type { ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';
import { Input } from 'src/components/ui/input';
import { Label } from 'src/components/ui/label';

export function FormField({
  id,
  label,
  error,
  hint,
  ...inputProps
}: {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
} & React.ComponentProps<typeof Input>) {
  return (
    <div className='flex min-w-0 flex-col gap-1.5'>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} aria-invalid={Boolean(error)} {...inputProps} />
      {error ? (
        <p
          role='alert'
          className='flex items-start gap-1.5 text-sm font-medium text-destructive'
        >
          <CircleAlert className='mt-0.5 size-4 shrink-0' />
          <span>{error}</span>
        </p>
      ) : (
        hint && <div className='text-[13px] text-muted-foreground'>{hint}</div>
      )}
    </div>
  );
}
