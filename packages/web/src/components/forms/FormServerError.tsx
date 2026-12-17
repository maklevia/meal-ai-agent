import { CircleAlert } from 'lucide-react';

export function FormServerError({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div
      role='alert'
      className='flex items-start gap-2.5 rounded-xl bg-destructive-soft p-[12px_14px] font-medium text-destructive'
    >
      <CircleAlert className='size-5 shrink-0' />
      <span>{message}</span>
    </div>
  );
}
