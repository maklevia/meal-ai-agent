import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { ProductRepository } from "src/modules/product/repositories/Product.repository";
import type { AddProductsInput } from "@meal/contracts";

type AddProductsResult = void;

export class AddProductsForFamilyUseCase extends FamilyUseCase<
  AddProductsInput,
  AddProductsResult
> {
  private readonly productRepository: ProductRepository =
    new ProductRepository();

  async executeFamily(options: AddProductsInput): Promise<AddProductsResult> {
    const { products } = options;

    await this.productRepository.addProductsToFamily({
      familyId: this.user.family.id,
      products,
    });
  }
}
