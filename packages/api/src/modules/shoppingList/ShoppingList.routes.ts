import { Router } from "express";
import { registerRoutes } from "src/core/RouteBuilder";
import { addShoppingListItemsRoute } from "src/modules/shoppingList/routes/addShoppingListItems.route";
import { deleteShoppingListItemRoute } from "src/modules/shoppingList/routes/deleteShoppingListItem.route";
import { deleteShoppingListItemsRoute } from "src/modules/shoppingList/routes/deleteShoppingListItems.route";
import { getShoppingListRoute } from "src/modules/shoppingList/routes/getShoppingList.route";
import { setBoughtItemRoute } from "src/modules/shoppingList/routes/setBoughtItem.route";

const router = Router();

registerRoutes(router, [
  addShoppingListItemsRoute,
  deleteShoppingListItemRoute,
  deleteShoppingListItemsRoute,
  getShoppingListRoute,
  setBoughtItemRoute,
]);

export { router as shoppingListRouter };
