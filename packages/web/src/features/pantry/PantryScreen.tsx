import { Plus } from 'lucide-react';
import { Page } from 'src/components/layout/Page';
import { PageHeader } from 'src/components/layout/PageHeader';
import { EmptyState } from 'src/components/states/EmptyState';
import { ErrorState } from 'src/components/states/ErrorState';
import { FamilyGate } from 'src/components/states/FamilyGate';
import { LoadingRows } from 'src/components/states/LoadingRows';
import { Button } from 'src/components/ui/button';
import { useSession } from 'src/features/auth/hooks/use-session';
import { useFamily } from 'src/features/family/hooks/use-family';
import { useProducts } from 'src/features/pantry/hooks/use-products';

export function PantryScreen() {
  const { data: user } = useSession();
  const hasFamily = !!user?.familyId;
  const familyQ = useFamily();
  const productsQ = useProducts({ enabled: hasFamily });

  const count = productsQ.data?.length ?? 0;
  const subtitle = familyQ.data
    ? `${count} products, shared with ${familyQ.data.name} family`
    : `${count} products`;

  return (
    <Page>
      {!hasFamily && <FamilyGate resource='pantry' />}
      {hasFamily && productsQ.isPending && <LoadingRows />}
      {hasFamily && productsQ.isError && (
        <ErrorState
          title='The pantry didn’t load'
          onRetry={() => productsQ.refetch()}
        />
      )}
      {hasFamily && productsQ.isSuccess && productsQ.data.length === 0 && (
        <EmptyState
          resource='pantry'
          action={
            <Button>
              <Plus className='size-4' />
              Add product
            </Button>
          }
        />
      )}
      {hasFamily && productsQ.isSuccess && productsQ.data.length > 0 && (
        <PageHeader
          title='Pantry'
          subtitle={subtitle}
          action={
            <Button>
              <Plus className='size-4' />
              Add product
            </Button>
          }
        />
      )}
    </Page>
  );
}
