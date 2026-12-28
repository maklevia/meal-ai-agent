import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { DeleteShoppingListItemsUseCase } from "src/modules/shoppingList/useCase/DeleteShoppingListItems.useCase";
import { deleteShoppingItemsBodySchema } from "@meal/contracts";

export const deleteShoppingListItemsRoute = defineRoute({
  method: HttpMethod.Delete,
  path: "/",
  auth: true,
  family: true,
  validators: { body: deleteShoppingItemsBodySchema },
  useCase: () => new DeleteShoppingListItemsUseCase(),
  map: (req) => ({
    ids: req.body.ids,
  }),
});
