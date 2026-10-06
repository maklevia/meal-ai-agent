import { defineRoute } from "src/core/RouteBuilder";
import { GetShoppingListUseCase } from "src/modules/shoppingList/useCase/GetShoppingList.useCase";

export const getShoppingListRoute = defineRoute({
    method: "get",
    path: "/",
    auth: true,
    family: true,
    useCase: () => new GetShoppingListUseCase(),
})
