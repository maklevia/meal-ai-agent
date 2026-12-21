import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { ProductRepository } from "src/modules/product/repositories/Product.repository";
import type { ProductRef } from "@meal/contracts";

type MarkProductResult = void;

export class MarkProductAsFinishedUseCase extends FamilyUseCase<
  ProductRef,
  MarkProductResult
> {
  private readonly productRepository: ProductRepository =
    new ProductRepository();

  async executeFamily(options: ProductRef): Promise<MarkProductResult> {
    const { productId } = options;

    await this.productRepository.markProductAsFinished({
      productId,
      familyId: this.user.family.id,
      finishedAt: new Date(),
    });
  }
}
