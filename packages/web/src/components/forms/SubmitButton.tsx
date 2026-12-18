import type { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from 'src/components/ui/button';

type SubmitButtonProps = {
  pending: boolean;
  pendingLabel: string;
  children: ReactNode;
} & React.ComponentProps<typeof Button>;

export function SubmitButton({
  pending,
  pendingLabel,
  children,
  ...props
}: SubmitButtonProps) {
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
