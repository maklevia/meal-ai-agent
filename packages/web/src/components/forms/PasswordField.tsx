import { useState, type ReactNode } from 'react';
import { CircleAlert, Eye, EyeOff } from 'lucide-react';
import { Input } from 'src/components/ui/input';
import { Label } from 'src/components/ui/label';

export function PasswordField({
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
  const [show, setShow] = useState(false);

  return (
    <div className='flex min-w-0 flex-col gap-1.5'>
      <Label htmlFor={id}>{label}</Label>
      <div className='relative'>
        <Input
          id={id}
          type={show ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          className='pr-[50px]'
          {...inputProps}
        />
        <button
          type='button'
          aria-label={show ? 'Hide password' : 'Show password'}
          onClick={() => setShow((v) => !v)}
          className='absolute right-px top-px grid size-11 place-items-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground'
        >
          {show ? <EyeOff className='size-5' /> : <Eye className='size-5' />}
        </button>
      </div>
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
