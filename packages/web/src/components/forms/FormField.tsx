import type { ReactNode } from 'react';
import { FieldMessage } from 'src/components/forms/FieldMessage';
import { Input } from 'src/components/ui/input';
import { Label } from 'src/components/ui/label';

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
} & React.ComponentProps<typeof Input>;

export function FormField({ id, label, error, hint, ...inputProps }: FormFieldProps) {
  return (
    <div className='flex min-w-0 flex-col gap-1.5'>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} aria-invalid={Boolean(error)} {...inputProps} />
      <FieldMessage error={error} hint={hint} />
    </div>
  );
}
