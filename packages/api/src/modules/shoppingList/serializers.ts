import type { ShoppingListItemDto } from "@meal/contracts";
import type { ShoppingListItem } from "src/modules/shoppingList/entities/ShoppingListItem.entity";

export function toShoppingListItemDto(
  item: ShoppingListItem,
): ShoppingListItemDto {
  return {
    id: item.id,
    name: item.name,
    details: item.details,
    isBought: item.isBought,
    createdAt: item.createdAt.toISOString(),
  };
}
