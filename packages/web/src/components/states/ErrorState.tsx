import { CloudOff } from 'lucide-react';
import { UI_LABELS } from 'src/components/constants';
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
  description = UI_LABELS.connectionError,
  retryLabel = UI_LABELS.tryAgain,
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
