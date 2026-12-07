import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { ShoppingListItem } from "src/modules/shoppingList/entities/ShoppingListItem.entity";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";

type GetShoppingListResult = {
  shoppingList: ShoppingListItem[];
};

export class GetShoppingListUseCase extends FamilyUseCase<
  void,
  GetShoppingListResult
> {
  private readonly shoppingListRepository: ShoppingListRepository =
    new ShoppingListRepository();

  async executeFamily(): Promise<GetShoppingListResult> {
    const shoppingList = await this.shoppingListRepository.getShoppingList(
      this.user.family.id,
    );

    return { shoppingList };
  }
}
