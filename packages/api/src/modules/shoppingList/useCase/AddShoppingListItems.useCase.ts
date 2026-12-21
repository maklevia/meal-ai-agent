import { ShoppingListItemDto } from "@meal/contracts";
import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { toShoppingListItemDto } from "src/modules/shoppingList/serializers";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";
import type { AddShoppingItemsInput } from "@meal/contracts";

type AddItemsResult = {
  addedItems: ShoppingListItemDto[];
};

export class AddShoppingListItemsUseCase extends FamilyUseCase<
  AddShoppingItemsInput,
  AddItemsResult
> {
  private readonly shoppingListRepository: ShoppingListRepository =
    new ShoppingListRepository();

  async executeFamily(options: AddShoppingItemsInput): Promise<AddItemsResult> {
    const { items } = options;

    const addedItems = await this.shoppingListRepository.createMultiple({
      familyId: this.user.family.id,
      items: items,
    });

    return { addedItems: addedItems.map(toShoppingListItemDto) };
  }
}
