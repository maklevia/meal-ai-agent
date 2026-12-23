import { Plus } from 'lucide-react';
import { EmptyState } from 'src/components/states/EmptyState';
import { ErrorState } from 'src/components/states/ErrorState';
import { FamilyGate } from 'src/components/states/FamilyGate';
import { LoadingRows } from 'src/components/states/LoadingRows';
import { Button } from 'src/components/ui/button';
import { PantryContent } from 'src/features/pantry/components/PantryContent';
import { ProductDialog } from 'src/features/pantry/components/ProductDialog';
import { usePantryView } from 'src/features/pantry/hooks/use-pantry-view';

export function PantryScreen() {
  const view = usePantryView();

  const addAction = (
    <ProductDialog
      trigger={
        <Button>
          <Plus className='size-4' />
          Add product
        </Button>
      }
    />
  );

  switch (view.status) {
    case 'no-family':
      return <FamilyGate resource='pantry' />;
    case 'loading':
      return <LoadingRows />;
    case 'error':
      return <ErrorState title={view.message} onRetry={view.retry} />;
    case 'empty':
      return <EmptyState resource='pantry' action={addAction} />;
    case 'ready':
      return <PantryContent view={view} addAction={addAction} />;
  }
}
