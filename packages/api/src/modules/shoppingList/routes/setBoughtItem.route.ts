import { defineRoute } from "src/core/RouteBuilder";
import { SetBoughtUseCase } from "src/modules/shoppingList/useCase/SetBought.useCase";
import {
  setBoughtBodySchema,
  setBoughtParamsSchema,
} from "src/modules/shoppingList/validators";

export const setBoughtItemRoute = defineRoute({
  method: "patch",
  path: "/:shoppingListItemId",
  auth: true,
  family: true,
  validators: { params: setBoughtParamsSchema, body: setBoughtBodySchema },
  useCase: () => new SetBoughtUseCase(),
  map: (req) => ({
    isBought: req.body.isBought,
    shoppingListItemId: Number(req.params.shoppingListItemId),
  }),
});
