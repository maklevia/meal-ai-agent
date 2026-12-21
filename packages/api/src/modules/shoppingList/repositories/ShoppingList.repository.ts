import { BaseRepository } from "src/db/BaseRepository";
import { Family } from "src/modules/family/entities/Family.entity";
import { ShoppingListItem } from "src/modules/shoppingList/entities/ShoppingListItem.entity";
import { EntityManager } from "typeorm";
import type {
  SetBoughtInput,
  ShoppingListItemInput,
  ShoppingListItemRef,
} from "@meal/contracts";

type CreateMultipleOptions = {
  familyId: number;
  items: ShoppingListItemInput[];
};

type MarkIsBoughtOptions = ShoppingListItemRef & SetBoughtInput & {
  familyId: number;
};

export class ShoppingListRepository extends BaseRepository<ShoppingListItem> {
  constructor(manager?: EntityManager) {
    super(manager);
  }

  get entity() {
    return ShoppingListItem;
  }

  async createMultiple(
    options: CreateMultipleOptions,
  ): Promise<ShoppingListItem[]> {
    const { items, familyId } = options;

    const records = items.map((item) => ({
      ...item,
      family: { id: familyId } as Family,
    }));

    return this.repo.save(records);
  }

  async setBought(options: MarkIsBoughtOptions): Promise<boolean> {
    const { familyId, shoppingListItemId, isBought } = options;
    const result = await this.repo
      .createQueryBuilder()
      .update(ShoppingListItem)
      .set({ isBought: isBought })
      .where("id = :itemId AND family_id = :familyId", {
        itemId: shoppingListItemId,
        familyId,
      })
      .execute();

    if (!result.affected) return false;

    return true;
  }

  async getShoppingList(familyId: number): Promise<ShoppingListItem[]> {
    const result = await this.repo.findBy({ family: { id: familyId } });

    return result;
  }
}
