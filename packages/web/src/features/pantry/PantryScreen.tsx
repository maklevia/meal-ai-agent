import { Plus } from 'lucide-react';
import { Page } from 'src/components/layout/Page';
import { EmptyState } from 'src/components/states/EmptyState';
import { ErrorState } from 'src/components/states/ErrorState';
import { FamilyGate } from 'src/components/states/FamilyGate';
import { LoadingRows } from 'src/components/states/LoadingRows';
import { Resource } from 'src/components/states/types';
import { Button } from 'src/components/ui/button';
import { PantryContent } from 'src/features/pantry/components/PantryContent';
import { ProductDialog } from 'src/features/pantry/components/ProductDialog';
import { PANTRY_LABELS } from 'src/features/pantry/constants';
import { usePantryView } from 'src/features/pantry/hooks/use-pantry-view';
import { ViewStatus } from 'src/types/view';

export function PantryScreen() {
  const view = usePantryView();

  const addAction = (
    <ProductDialog
      trigger={
        <Button>
          <Plus className='size-4' />
          {PANTRY_LABELS.addProduct}
        </Button>
      }
    />
  );

  switch (view.status) {
    case ViewStatus.NoFamily:
      return (
        <Page>
          <FamilyGate resource={Resource.Pantry} />
        </Page>
      );
    case ViewStatus.Loading:
      return (
        <Page>
          <LoadingRows />
        </Page>
      );
    case ViewStatus.Error:
      return (
        <Page>
          <ErrorState title={view.message} onRetry={view.retry} />
        </Page>
      );
    case ViewStatus.Empty:
      return (
        <Page>
          <EmptyState resource={Resource.Pantry} action={addAction} />
        </Page>
      );
    case ViewStatus.Ready:
      return <PantryContent view={view} addAction={addAction} />;
  }
}
