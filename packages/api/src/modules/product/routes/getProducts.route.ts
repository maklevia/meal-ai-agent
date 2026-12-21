import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { GetNotFinishedFamilyProductsUseCase } from "src/modules/product/useCases/GetNotFinishedFamilyProducts.useCase";

export const getProductsRoute = defineRoute({
  method: HttpMethod.Get,
  path: "/",
  auth: true,
  family: true,
  useCase: () => new GetNotFinishedFamilyProductsUseCase(),
});
