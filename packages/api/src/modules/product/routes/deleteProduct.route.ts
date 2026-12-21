import { productParamSchema } from '@meal/contracts';
import { HttpMethod } from 'src/core/HttpMethod';
import { defineRoute } from 'src/core/RouteBuilder';
import { DeleteFamilyProductUseCase } from 'src/modules/product/useCases/DeleteFamilyProduct.useCase';

export const deleteProductRoute = defineRoute({
  method: HttpMethod.Delete,
  path: '/:productId',
  auth: true,
  family: true,
  validators: { params: productParamSchema },
  useCase: () => new DeleteFamilyProductUseCase(),
  map: (req) => ({
    productId: Number(req.params.productId),
  }),
});

