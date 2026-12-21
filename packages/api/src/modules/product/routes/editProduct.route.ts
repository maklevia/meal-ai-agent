import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { editProductBodySchema, productParamSchema } from "@meal/contracts";
import { EditFamilyProductUseCase } from "src/modules/product/useCases/EditFamilyProduct.useCase";

export const editProductRoute = defineRoute({
  method: HttpMethod.Patch,
  path: "/:productId",
  auth: true,
  family: true,
  validators: { params: productParamSchema, body: editProductBodySchema },
  useCase: () => new EditFamilyProductUseCase(),
  map: (req) => ({
    productId: Number(req.params.productId),
    name: req.body.name,
    details: req.body.details,
  }),
});

