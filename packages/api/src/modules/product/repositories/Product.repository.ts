import { BaseRepository } from 'src/db/BaseRepository';
import { NotFoundError } from 'src/errors/http/NotFoundError';
import { Family } from 'src/modules/family/entities/Family.entity';
import { Product } from 'src/modules/product/entities/Product.entity';
import { EntityManager, IsNull, MoreThanOrEqual } from 'typeorm';
import { FINISHED_PRODUCTS_WINDOW_DAYS } from '@meal/contracts';
import type { ProductInput, ProductRef } from '@meal/contracts';

type AddProductsOptions = {
  products: ProductInput[];
  familyId: number;
};

type MarkProductAsFinishedOptions = ProductRef & {
  familyId: number;
  finishedAt: Date;
};

type DeleteProductOptions = ProductRef & {
  familyId: number;
};

type UpdateProductOptions = ProductRef & ProductInput & {
  familyId: number;
};

export class ProductRepository extends BaseRepository<Product> {
  constructor(manager?: EntityManager) {
    super(manager);
  }

  protected get entity() {
    return Product;
  }

  async getNotFinishedFamilyProducts(familyId: number): Promise<Product[]> {
    return this.repo.find({
      where: {
        family: {
          id: familyId,
        },
        finishedAt: IsNull(),
      },
      order: { createdAt: 'DESC' },
    });
  }

  async getWeeklyFinishedFamilyProducts(familyId: number): Promise<Product[]> {
    const since = new Date(
      Date.now() - FINISHED_PRODUCTS_WINDOW_DAYS * 24 * 60 * 1000,
    );
    return this.repo.find({
      where: {
        family: { id: familyId },
        finishedAt: MoreThanOrEqual(since),
      },
      order: { finishedAt: 'DESC' },
    });
  }

  async addProductsToFamily(options: AddProductsOptions): Promise<Product[]> {
    const { products, familyId } = options;
    const productsToSave = products.map((product) => ({
      ...product,
      family: { id: familyId } as Family,
    }));

    return this.repo.save(productsToSave);
  }

  private async assertOwnedOrGone(
    productId: number,
    familyId: number,
  ): Promise<void> {
    const existing = await this.repo.findOne({
      where: { id: productId },
      relations: { family: true },
    });
    if (!existing) return;
    if (existing.family.id !== familyId) {
      throw new NotFoundError('Product not found');
    }
  }

  async markProductAsFinished(options: MarkProductAsFinishedOptions): Promise<void> {
    const { productId, familyId, finishedAt } = options;
    await this.assertOwnedOrGone(productId, familyId);

    await this.repo
      .createQueryBuilder()
      .update(Product)
      .set({ finishedAt, updatedAt: new Date() })
      .where('id = :productId AND family_id = :familyId', {
        productId,
        familyId,
      })
      .execute();
  }

  async deleteProduct(options: DeleteProductOptions): Promise<void> {
    const { familyId, productId } = options;
    await this.assertOwnedOrGone(productId, familyId);
    await this.repo.delete({
      id: productId,
      family: { id: familyId },
    });
  }

  async updateProduct(options: UpdateProductOptions): Promise<void> {
  const { productId, familyId, name, details } = options;

  const result = await this.repo
    .createQueryBuilder()
    .update(Product)
    .set({ name, details, updatedAt: new Date() })
    .where("id = :productId AND family_id = :familyId", { productId, familyId })
    .execute();

  if (!result.affected) {
    throw new NotFoundError("Product not found");
  }
}
}
