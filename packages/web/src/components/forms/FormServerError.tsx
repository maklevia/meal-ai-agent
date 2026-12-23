import { CircleAlert } from 'lucide-react';

type FormServerErrorProps = {
  message: string | null;
};

export function FormServerError({ message }: FormServerErrorProps) {
  if (!message) return null;

  return (
    <p
      role='alert'
      className='flex items-start gap-1.5 text-sm font-medium text-destructive'
    >
      <CircleAlert className='mt-0.5 size-4 shrink-0' />
      <span>{message}</span>
    </p>
  );
}
