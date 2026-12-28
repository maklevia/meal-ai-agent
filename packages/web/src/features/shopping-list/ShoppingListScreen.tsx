import { Link } from '@tanstack/react-router';
import { Page } from 'src/components/layout/Page';
import { EmptyState } from 'src/components/states/EmptyState';
import { ErrorState } from 'src/components/states/ErrorState';
import { FamilyGate } from 'src/components/states/FamilyGate';
import { LoadingRows } from 'src/components/states/LoadingRows';
import { Button } from 'src/components/ui/button';
import { ItemList } from 'src/components/list/ItemList';
import { AddItemForm } from 'src/features/shopping-list/components/AddItemForm';
import { ItemRow } from 'src/features/shopping-list/components/ItemRow';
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

            {view.shoppingListItems.toBuy.length > 0 && (
              <ItemList
                title='To buy'
                items={view.shoppingListItems.toBuy}
                row={ItemRow}
              />
            )}
            {view.shoppingListItems.bought.length > 0 && (
              <ItemList
                title='Bought'
                items={view.shoppingListItems.bought}
                row={ItemRow}
              />
            )}
          </Page>
          {view.shoppingListItems.bought.length > 0 && (
            <ShoppingListFooter boughtItems={view.shoppingListItems.bought} />
          )}
        </>
      );
  }
}
