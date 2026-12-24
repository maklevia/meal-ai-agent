import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { DeleteShoppingListItemUseCase } from "src/modules/shoppingList/useCase/DeleteShoppingListItem.useCase";
import { setBoughtParamsSchema } from "@meal/contracts";

export const deleteShoppingListItemRoute = defineRoute({
  method: HttpMethod.Delete,
  path: "/:shoppingListItemId",
  auth: true,
  family: true,
  validators: { params: setBoughtParamsSchema },
  useCase: () => new DeleteShoppingListItemUseCase(),
  map: (req) => ({
    shoppingListItemId: Number(req.params.shoppingListItemId),
  }),
});
