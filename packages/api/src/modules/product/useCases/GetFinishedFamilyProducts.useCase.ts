import { ProductDto } from '@meal/contracts';
import { FamilyUseCase } from 'src/core/useCases/FamilyUseCase.base';
import { ProductRepository } from 'src/modules/product/repositories/Product.repository';
import { toProductDto } from 'src/modules/product/serializers';

type GetFinishedProductsResult = {
  products: ProductDto[];
} | null;

export class GetFinishedFamilyProductsUseCase extends FamilyUseCase<
  void,
  GetFinishedProductsResult
> {
  private readonly productRepository: ProductRepository =
    new ProductRepository();
  async executeFamily(): Promise<GetFinishedProductsResult> {
    const products =
      await this.productRepository.getWeeklyFinishedFamilyProducts(
        this.user.family.id,
      );

    if (products.length === 0) return null;

    return { products: products.map((product) => toProductDto(product)) };
  }
}

