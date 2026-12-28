import { Link } from '@tanstack/react-router';
import { Page } from 'src/components/layout/Page';
import { EmptyState } from 'src/components/states/EmptyState';
import { ErrorState } from 'src/components/states/ErrorState';
import { FamilyGate } from 'src/components/states/FamilyGate';
import { LoadingRows } from 'src/components/states/LoadingRows';
import { Button } from 'src/components/ui/button';
import { AddItemForm } from 'src/features/shopping-list/components/AddItemForm';
import { ItemsList } from 'src/features/shopping-list/components/ItemsList';
import { ShoppingListFooter } from 'src/features/shopping-list/components/ShoppingListFooter';
import { ShoppingListHeader } from 'src/features/shopping-list/components/ShoppingListHeader';
import { useShoppingListView } from 'src/features/shopping-list/hooks/use-shopping-list-view';

export function ShoppingListScreen() {
  const view = useShoppingListView();

  const emptyAction = (
    <Button asChild>
      <Link to='/chat' />
      Find a recipe
    </Button>
  );

  switch (view.status) {
    case 'no-family':
      return (
        <Page>
          <FamilyGate resource='shopping list' />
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
          <ErrorState
            title={view.message}
            description='Check your connection, then try again'
            retryLabel='Try again'
            onRetry={view.retry}
          />
        </Page>
      );
    case 'empty':
      return (
        <Page>
          <ShoppingListHeader familyName={view.familyName} />
          <AddItemForm />
          <EmptyState resource='shopping list' action={emptyAction} />
        </Page>
      );
    case 'ready':
      return (
        <>
          <Page>
            <ShoppingListHeader
              familyName={view.familyName}
              itemsToBuyCount={view.toBuyItemsCount}
            />
            <AddItemForm />

            <ItemsList
              shoppingListItems={view.shoppingListItems.toBuy}
              mode='to buy'
            />
            {view.boughtItemsCount > 0 && (
              <ItemsList
                shoppingListItems={view.shoppingListItems.bought}
                mode='bought'
              />
            )}
          </Page>
          {view.boughtItemsCount > 0 && (
            <ShoppingListFooter boughtItems={view.shoppingListItems.bought} />
          )}
        </>
      );
  }
}
