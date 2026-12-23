import { ProductDto } from '@meal/contracts';
import { FamilyUseCase } from 'src/core/useCases/FamilyUseCase.base';
import { ProductRepository } from 'src/modules/product/repositories/Product.repository';
import { toProductDto } from 'src/modules/product/serializers';

type GetFinishedProductsResult = ProductDto[];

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

    return products.map((product) => toProductDto(product));
  }
}

