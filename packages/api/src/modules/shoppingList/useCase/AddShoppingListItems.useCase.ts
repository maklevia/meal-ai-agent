import { ShoppingListItemDto } from "@meal/contracts";
import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { toShoppingListItemDto } from "src/modules/shoppingList/serializers";
import type { ShoppingListItem } from "src/modules/shoppingList/entities/ShoppingListItem.entity";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";
import { DeepPartial } from "typeorm";

type AddItemsOptions = {
  items: DeepPartial<ShoppingListItem>[];
};

type AddItemsResult = {
  addedItems: ShoppingListItemDto[];
};

export class AddShoppingListItemsUseCase extends FamilyUseCase<
  AddItemsOptions,
  AddItemsResult
> {
  private readonly shoppingListRepository: ShoppingListRepository =
    new ShoppingListRepository();

  async executeFamily(options: AddItemsOptions): Promise<AddItemsResult> {
    const { items } = options;

    const addedItems = await this.shoppingListRepository.createMultiple({
      familyId: this.user.family.id,
      items: items,
    });

    return { addedItems: addedItems.map(toShoppingListItemDto) };
  }
}
