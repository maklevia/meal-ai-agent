import type { ShoppingListItemDto } from '@meal/contracts';

type FilterShoppingListItemsResult = {
  bought: ShoppingListItemDto[];
  toBuy: ShoppingListItemDto[];
};

export function filterShoppingListItems(
  shoppingListItems: ShoppingListItemDto[],
): FilterShoppingListItemsResult {
  const bought: ShoppingListItemDto[] = [];
  const toBuy: ShoppingListItemDto[] = [];

  shoppingListItems.forEach((item) => {
    if (item.isBought) bought.push(item);
    else toBuy.push(item);
  });

  return { bought, toBuy };
}
