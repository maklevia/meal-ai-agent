import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { MarkProductAsFinishedUseCase } from "src/modules/product/useCases/MarkProductAsFinished.useCase";
import { productParamSchema } from "@meal/contracts";

export const markProductFinishedRoute = defineRoute({
  method: HttpMethod.Patch,
  path: "/:productId/finish",
  auth: true,
  family: true,
  validators: { params: productParamSchema },
  useCase: () => new MarkProductAsFinishedUseCase(),
  map: (req) => ({
    productId: Number(req.params.productId),
  }),
});
