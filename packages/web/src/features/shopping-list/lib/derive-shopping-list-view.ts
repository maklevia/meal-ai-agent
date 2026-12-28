import type { FamilyDto, ShoppingListItemDto, UserDto } from '@meal/contracts';
import { MESSAGES } from 'src/features/shopping-list/constants';
import { filterShoppingListItems } from 'src/features/shopping-list/lib/filter-shopping-list-items';
import type { ShoppingListView } from 'src/features/shopping-list/types';
import { getErrorMessage } from 'src/lib/api';
import { ServerPhase, type ServerState } from 'src/types/server-state';
import { ViewStatus } from 'src/types/view';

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
  if (!user?.familyId) return { status: ViewStatus.NoFamily };
  if (shoppingList.phase === ServerPhase.Pending)
    return { status: ViewStatus.Loading };
  if (shoppingList.phase === ServerPhase.Error)
    return {
      status: ViewStatus.Error,
      message: getErrorMessage(shoppingList.error, MESSAGES.loadError),
      retry: shoppingList.retry,
    };
  if (family.phase === ServerPhase.Error)
    return {
      status: ViewStatus.Error,
      message: getErrorMessage(family.error, MESSAGES.loadError),
      retry: family.retry,
    };
  if (family.phase !== ServerPhase.Ready) return { status: ViewStatus.Loading };
  if (shoppingList.data.length === 0)
    return { status: ViewStatus.Empty, familyName: family.data.name };
  const { bought, toBuy } = filterShoppingListItems(shoppingList.data);

  return {
    status: ViewStatus.Ready,
    shoppingListItems: { bought, toBuy },
    familyName: family.data.name,
    toBuyItemsCount: toBuy.length,
  };
}
