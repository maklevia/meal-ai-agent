import type { ShoppingListItemDto } from '@meal/contracts';

type FilterShoppingListItemsResult = {
  boughtItems: ShoppingListItemDto[];
  toBuyItems: ShoppingListItemDto[];
};
export function filterShoppingListItems(
  shoppingListItems: ShoppingListItemDto[],
): FilterShoppingListItemsResult {
  const boughtItems: ShoppingListItemDto[] = [];
  const toBuyItems: ShoppingListItemDto[] = [];

  shoppingListItems.forEach((item) => {
    if (item.isBought) boughtItems.push(item);
    else toBuyItems.push(item);
  });

  return { boughtItems, toBuyItems };
}
