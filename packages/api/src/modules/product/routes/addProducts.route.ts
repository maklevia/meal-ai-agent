import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { AddProductsForFamilyUseCase } from "src/modules/product/useCases/AddProductsForFamily.useCase";
import { addProductsBodySchema } from "@meal/contracts";

export const addProductsRoute = defineRoute({
  method: HttpMethod.Post,
  path: "/",
  auth: true,
  family: true,
  validators: { body: addProductsBodySchema },
  useCase: () => new AddProductsForFamilyUseCase(),
  map: (req) => ({
    products: req.body.products,
  }),
});
