import type { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from 'src/components/ui/button';

export function SubmitButton({
  pending,
  pendingLabel,
  children,
  ...props
}: {
  pending: boolean;
  pendingLabel: string;
  children: ReactNode;
} & React.ComponentProps<typeof Button>) {
  return (
    <Button type='submit' disabled={pending} className='w-full' {...props}>
      {pending ? (
        <>
          <Loader2 className='size-[18px] animate-spin' /> {pendingLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}
