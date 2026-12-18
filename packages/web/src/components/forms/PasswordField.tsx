import { useCallback, useState, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { FieldMessage } from 'src/components/forms/FieldMessage';
import { Input } from 'src/components/ui/input';
import { Label } from 'src/components/ui/label';

type PasswordFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
} & React.ComponentProps<typeof Input>;

export function PasswordField({
  id,
  label,
  error,
  hint,
  ...inputProps
}: PasswordFieldProps) {
  const [show, setShow] = useState(false);
  const toggleShow = useCallback(() => setShow((v) => !v), []);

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
          onClick={toggleShow}
          className='absolute right-px top-px grid size-11 place-items-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground'
        >
          {show ? <EyeOff className='size-5' /> : <Eye className='size-5' />}
        </button>
      </div>
      <FieldMessage error={error} hint={hint} />
    </div>
  );
}
