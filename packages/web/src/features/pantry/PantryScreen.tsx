import { Plus } from 'lucide-react';
import { Page } from 'src/components/layout/Page';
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
      return (
        <Page>
          <FamilyGate resource='pantry' />
        </Page>
      );
    case 'loading':
      return (
        <Page>
          <LoadingRows />
        </Page>
      );
    case 'error':
      return (
        <Page>
          <ErrorState title={view.message} onRetry={view.retry} />
        </Page>
      );
    case 'empty':
      return (
        <Page>
          <EmptyState resource='pantry' action={addAction} />
        </Page>
      );
    case 'ready':
      return <PantryContent view={view} addAction={addAction} />;
  }
}
