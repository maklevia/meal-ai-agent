import { defineRoute } from "src/core/RouteBuilder";
import { AddShoppingListItemsUseCase } from "src/modules/shoppingList/useCase/AddShoppingListItems.useCase";
import { addShoppingItemsBodySchema } from "src/modules/shoppingList/validators";

export const addShoppingListItemsRoute = defineRoute({
  method: "post",
  path: "/",
  auth: true,
  family: true,
  validators: { body: addShoppingItemsBodySchema },
  useCase: () => new AddShoppingListItemsUseCase(),
  map: (req) => ({
    items: req.body.items,
  }),
});
