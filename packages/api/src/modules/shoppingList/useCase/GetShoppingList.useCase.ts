import { ShoppingListItemDto } from "@meal/contracts";
import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { toShoppingListItemDto } from "src/modules/shoppingList/serializers";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";

type GetShoppingListResult = {
  shoppingList: ShoppingListItemDto[];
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

    return { shoppingList: shoppingList.map(toShoppingListItemDto) };
  }
}
