import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { NotFoundError } from "src/errors";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";

type SetBoughtOptions = {
  shoppingListItemId: number;
  isBought: boolean;
};

export class SetBoughtUseCase extends FamilyUseCase<SetBoughtOptions, void> {
  private readonly shoppingListRepository: ShoppingListRepository =
    new ShoppingListRepository();
  async executeFamily(options: SetBoughtOptions): Promise<void> {
    const isRowUpdated = await this.shoppingListRepository.setBought({
      ...options,
      familyId: this.user.family.id,
    });
    if (!isRowUpdated) {
      throw new NotFoundError("Shopping list items not found");
    }
  }
}
