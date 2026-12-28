import { Link } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';
import { Page } from 'src/components/layout/Page';
import { EmptyState } from 'src/components/states/EmptyState';
import { ErrorState } from 'src/components/states/ErrorState';
import { FamilyGate } from 'src/components/states/FamilyGate';
import { LoadingRows } from 'src/components/states/LoadingRows';
import { Resource } from 'src/components/states/types';
import { Button } from 'src/components/ui/button';
import { ItemList } from 'src/components/list/ItemList';
import { SHOPPING_LIST_LABELS } from 'src/features/shopping-list/constants';
import { AddItemForm } from 'src/features/shopping-list/components/AddItemForm';
import { ItemRow } from 'src/features/shopping-list/components/ItemRow';
import { ShoppingListFooter } from 'src/features/shopping-list/components/ShoppingListFooter';
import { ShoppingListHeader } from 'src/features/shopping-list/components/ShoppingListHeader';
import { useShoppingListView } from 'src/features/shopping-list/hooks/use-shopping-list-view';
import { ViewStatus } from 'src/types/view';

export function ShoppingListScreen() {
  const view = useShoppingListView();

  const emptyAction = (
    <Button asChild>
      <Link to={ROUTES.chat} />
      {SHOPPING_LIST_LABELS.findRecipe}
    </Button>
  );

  switch (view.status) {
    case ViewStatus.NoFamily:
      return (
        <Page>
          <FamilyGate resource={Resource.ShoppingList} />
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
          <ShoppingListHeader familyName={view.familyName} />
          <AddItemForm />
          <EmptyState resource={Resource.ShoppingList} action={emptyAction} />
        </Page>
      );
    case ViewStatus.Ready:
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
                title={SHOPPING_LIST_LABELS.toBuyList}
                items={view.shoppingListItems.toBuy}
                row={ItemRow}
              />
            )}
            {view.shoppingListItems.bought.length > 0 && (
              <ItemList
                title={SHOPPING_LIST_LABELS.boughtList}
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
