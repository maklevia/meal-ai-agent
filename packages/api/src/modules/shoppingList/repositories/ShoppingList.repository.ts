import { BaseRepository } from 'src/db/BaseRepository';
import { NotFoundError } from 'src/errors/http/NotFoundError';
import { Family } from 'src/modules/family/entities/Family.entity';
import { ShoppingListItem } from 'src/modules/shoppingList/entities/ShoppingListItem.entity';
import { EntityManager, In } from 'typeorm';
import type {
  SetBoughtInput,
  ShoppingListItemInput,
  ShoppingListItemRef,
} from '@meal/contracts';

type CreateMultipleOptions = {
  familyId: number;
  items: ShoppingListItemInput[];
};

type MarkIsBoughtOptions = ShoppingListItemRef &
  SetBoughtInput & {
    familyId: number;
  };

type DeleteManyOptions = {
  familyId: number;
  ids: number[];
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

    return this.repo.manager.transaction(async (tm) => {
      await tm.findOneOrFail(Family, {
        where: { id: familyId },
        lock: { mode: 'pessimistic_write' },
      });

      const existing = await tm.findBy(ShoppingListItem, {
        family: { id: familyId },
      });
      const existingNames = new Set(
        existing.map((item) => item.name.trim().toLowerCase()),
      );

      const records = items
        .filter((item) => !existingNames.has(item.name.trim().toLowerCase()))
        .map((item) => ({
          ...item,
          family: { id: familyId } as Family,
        }));

      if (records.length === 0) return [];

      return tm.save(ShoppingListItem, records);
    });
  }

  private async assertOwnedOrGone(
    itemId: number,
    familyId: number,
  ): Promise<void> {
    const existing = await this.repo.findOne({
      where: { id: itemId },
      relations: { family: true },
    });
    if (!existing) return;
    if (existing.family.id !== familyId) {
      throw new NotFoundError('Shopping list item not found');
    }
  }

  async setBought(options: MarkIsBoughtOptions): Promise<void> {
    const { familyId, shoppingListItemId, isBought } = options;
    await this.assertOwnedOrGone(shoppingListItemId, familyId);
    await this.repo
      .createQueryBuilder()
      .update(ShoppingListItem)
      .set({ isBought: isBought })
      .where('id = :itemId AND family_id = :familyId', {
        itemId: shoppingListItemId,
        familyId,
      })
      .execute();
  }

  async getShoppingList(familyId: number): Promise<ShoppingListItem[]> {
    const result = await this.repo.find({
      where: { family: { id: familyId } },
      order: { createdAt: 'DESC' },
    });

    return result;
  }

  async deleteShoppingListItem(
    options: ShoppingListItemRef & { familyId: number },
  ): Promise<void> {
    const { shoppingListItemId, familyId } = options;
    await this.assertOwnedOrGone(shoppingListItemId, familyId);
    await this.repo
      .createQueryBuilder()
      .delete()
      .where('id = :itemId AND family_id = :familyId', {
        itemId: shoppingListItemId,
        familyId,
      })
      .execute();
  }

  async deleteMany(options: DeleteManyOptions): Promise<void> {
    const { ids, familyId } = options;

    await this.repo.manager.transaction(async (tm) => {
      // same serialization as createMultiple: lock the family row so the
      // bulk delete is atomic with concurrent adds
      await tm.findOneOrFail(Family, {
        where: { id: familyId },
        lock: { mode: 'pessimistic_write' },
      });

      const rows = await tm.find(ShoppingListItem, {
        where: { id: In(ids) },
        relations: { family: true },
      });
      if (rows.some((row) => row.family.id !== familyId)) {
        throw new NotFoundError('Shopping list item not found');
      }
      const ownedIds = rows.map((row) => row.id);
      if (ownedIds.length === 0) return;

      await tm
        .createQueryBuilder()
        .delete()
        .from(ShoppingListItem)
        .where('family_id = :familyId AND id IN (:...ids)', {
          familyId,
          ids: ownedIds,
        })
        .execute();
    });
  }
}
