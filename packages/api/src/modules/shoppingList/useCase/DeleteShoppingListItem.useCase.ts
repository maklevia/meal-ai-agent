import { ShoppingListItemRef } from '@meal/contracts';
import { FamilyUseCase } from 'src/core/useCases/FamilyUseCase.base';
import { NotFoundError } from 'src/errors';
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
    const isRowDeleted = await this.shoppingListRepository.deleteShoppingListItem({
      shoppingListItemId,
      familyId: this.user.family.id,
    });
    if (!isRowDeleted) {
      throw new NotFoundError('Shopping list item not found');
    }
  }
}
