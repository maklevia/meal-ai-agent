import { ProductDto } from "@meal/contracts";
import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { toProductDto } from "src/modules/product/serializers";
import { ProductRepository } from "src/modules/product/repositories/Product.repository";

type GetNotFinishedProductsResult = {
  products: ProductDto[];
} | null;

export class GetNotFinishedFamilyProductsUseCase extends FamilyUseCase<
  void,
  GetNotFinishedProductsResult
> {
  private readonly productRepository: ProductRepository =
    new ProductRepository();

  async executeFamily(): Promise<GetNotFinishedProductsResult> {
    const products = await this.productRepository.getNotFinishedFamilyProducts(
      this.user.family.id,
    );

    if (products.length === 0) {
      return null;
    }

    return { products: products.map(toProductDto) };
  }
}
