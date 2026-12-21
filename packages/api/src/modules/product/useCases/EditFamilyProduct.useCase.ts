import type { ProductInput, ProductRef } from "@meal/contracts";
import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { ProductRepository } from "src/modules/product/repositories/Product.repository";

type EditProductOptions = ProductRef & ProductInput;

export class EditFamilyProductUseCase extends FamilyUseCase<EditProductOptions, void> {
  private readonly productRepository: ProductRepository = new ProductRepository();

  async executeFamily(options: EditProductOptions): Promise<void> {
    await this.productRepository.updateProduct({
      productId: options.productId,
      familyId: this.user.family.id,
      name: options.name,
      details: options.details,
    });
  }
}

