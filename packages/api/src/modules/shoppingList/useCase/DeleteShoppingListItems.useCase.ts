import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { NotFoundError } from "src/errors";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";
import type { DeleteShoppingItemsInput } from "@meal/contracts";

export class DeleteShoppingListItemsUseCase extends FamilyUseCase<
  DeleteShoppingItemsInput,
  void
> {
  private readonly shoppingListRepository: ShoppingListRepository =
    new ShoppingListRepository();

  async executeFamily({ ids }: DeleteShoppingItemsInput): Promise<void> {
    const affected = await this.shoppingListRepository.deleteMany({
      ids,
      familyId: this.user.family.id,
    });
    if (affected < ids.length) {
      throw new NotFoundError("Some shopping list items not found");
    }
  }
}
