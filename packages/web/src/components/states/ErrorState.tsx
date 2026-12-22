import { CloudOff } from 'lucide-react';
import { Button } from 'src/components/ui/button';
import { StateView } from 'src/components/states/StateView';

type ErrorStateProps = {
  title: string;
  description?: string;
  retryLabel?: string;
  onRetry: () => void;
};

export function ErrorState({
  title,
  description = 'Check your connection, then try again.',
  retryLabel = 'Try again',
  onRetry,
}: ErrorStateProps) {
  return (
    <StateView
      media={<CloudOff className='size-10 text-destructive' aria-hidden='true' />}
      title={title}
      description={description}
      action={
        <Button onClick={onRetry}>{retryLabel}</Button>
      }
    />
  );
}
