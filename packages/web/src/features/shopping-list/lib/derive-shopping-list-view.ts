import type { FamilyDto, ShoppingListItemDto, UserDto } from '@meal/contracts';
import { filterShoppingListItems } from 'src/features/shopping-list/lib/filter-shopping-list-items';
import type { ShoppingListView } from 'src/features/shopping-list/types';
import { getErrorMessage } from 'src/lib/api';
import type { ServerState } from 'src/types/server-state';

type DeriveShoppingListViewInput = {
  user: UserDto | undefined | null;
  family: ServerState<FamilyDto>;
  shoppingList: ServerState<ShoppingListItemDto[]>;
};

export function deriveShoppingListView({
  user,
  family,
  shoppingList,
}: DeriveShoppingListViewInput): ShoppingListView {
  if (!user?.familyId) return { status: 'no-family' };
  if (shoppingList.phase === 'pending') return { status: 'loading' };
  if (shoppingList.phase === 'error')
    return {
      status: 'error',
      message: getErrorMessage(
        shoppingList.error,
        'The shopping list didn`t load',
      ),
      retry: shoppingList.retry,
    };
  if (family.phase !== 'ready') return { status: 'loading' };
  if (shoppingList.data.length === 0)
    return { status: 'empty', familyName: family.data.name };
  const { boughtItems, toBuyItems } = filterShoppingListItems(
    shoppingList.data,
  );

  return {
    status: 'ready',
    shoppingListItems: {
      bought: boughtItems,
      toBuy: toBuyItems,
    },
    familyName: family.data.name,
    boughtItemsCount: boughtItems.length,
    toBuyItemsCount: toBuyItems.length,
  };
}
