import { ShoppingListItemRef } from '@meal/contracts';
import { FamilyUseCase } from 'src/core/useCases/FamilyUseCase.base';
import { ShoppingListRepository } from 'src/modules/shoppingList/repositories/ShoppingList.repository';

export class DeleteShoppingListItemUseCase extends FamilyUseCase<
  ShoppingListItemRef,
  void
> {
  private readonly shoppingListRepository: ShoppingListRepository =
    new ShoppingListRepository();

  async executeFamily({
    shoppingListItemId,
  }: ShoppingListItemRef): Promise<void> {
    await this.shoppingListRepository.deleteShoppingListItem({
      shoppingListItemId,
      familyId: this.user.family.id,
    });
  }
}
