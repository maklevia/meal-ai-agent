import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { NotFoundError } from "src/errors";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";
import type { ShoppingListItemRef, SetBoughtInput } from "@meal/contracts";

export class SetBoughtUseCase extends FamilyUseCase<ShoppingListItemRef & SetBoughtInput, void> {
  private readonly shoppingListRepository: ShoppingListRepository =
    new ShoppingListRepository();
  async executeFamily(options: ShoppingListItemRef & SetBoughtInput): Promise<void> {
    const isRowUpdated = await this.shoppingListRepository.setBought({
      ...options,
      familyId: this.user.family.id,
    });
    if (!isRowUpdated) {
      throw new NotFoundError("Shopping list items not found");
    }
  }
}
