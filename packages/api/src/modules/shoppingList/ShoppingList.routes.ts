import { Router } from "express";
import { registerRoutes } from "src/core/RouteBuilder";
import { addShoppingListItemsRoute } from "src/modules/shoppingList/routes/addShoppingListItems.route";
import { getShoppingListRoute } from "src/modules/shoppingList/routes/getShoppingList.route";
import { setBoughtItemRoute } from "src/modules/shoppingList/routes/setBoughtItem.route";

const router = Router();

registerRoutes(router, [
  addShoppingListItemsRoute,
  getShoppingListRoute,
  setBoughtItemRoute,
]);

export { router as shoppingListRouter };
