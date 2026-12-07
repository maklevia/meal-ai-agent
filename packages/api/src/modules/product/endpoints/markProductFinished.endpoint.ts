import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { MarkProductsAsFinishedUseCase } from "src/modules/product/useCases/MarkProductAsFinished.useCase";
import { markProductParamsSchema } from "src/modules/product/validators";

export const markProductFinishedRoute = defineRoute({
  method: HttpMethod.Patch,
  path: "/:productId/finish",
  auth: true,
  family: true,
  validators: { params: markProductParamsSchema },
  useCase: () => new MarkProductsAsFinishedUseCase(),
  map: (req) => ({
    productId: Number(req.params.productId),
  }),
});
