import { FamilyUseCase } from 'src/core/useCases/FamilyUseCase.base';
import { ProductRepository } from 'src/modules/product/repositories/Product.repository';
import type { ProductRef } from "@meal/contracts";

export class DeleteFamilyProductUseCase extends FamilyUseCase<
  ProductRef,
  void
> {
  private readonly productRepository: ProductRepository =
    new ProductRepository();

  async executeFamily({
    productId,
  }: ProductRef): Promise<void> {
    await this.productRepository.deleteProduct({
      productId,
      familyId: this.user.family.id,
    });
  }
}

