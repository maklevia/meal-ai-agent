import { EmptyState } from 'src/components/states/EmptyState';
import { ErrorState } from 'src/components/states/ErrorState';
import { FamilyGate } from 'src/components/states/FamilyGate';
import { LoadingRows } from 'src/components/states/LoadingRows';
import { PantryContent } from 'src/features/pantry/components/PantryContent';
import { usePantryView } from 'src/features/pantry/hooks/use-pantry-view';

export function PantryScreen() {
  const view = usePantryView();

  switch (view.status) {
    case 'no-family':
      return <FamilyGate resource='pantry' />;
    case 'loading':
      return <LoadingRows />;
    case 'error':
      return <ErrorState title={view.message} onRetry={view.retry} />;
    case 'empty':
      return <EmptyState resource='pantry' action={<></>} />;
    case 'ready':
      return <PantryContent view={view} />;
  }
}
