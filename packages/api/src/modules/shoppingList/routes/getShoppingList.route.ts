import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { GetShoppingListUseCase } from "src/modules/shoppingList/useCase/GetShoppingList.useCase";

export const getShoppingListRoute = defineRoute({
    method: HttpMethod.Get,
    path: "/",
    auth: true,
    family: true,
    useCase: () => new GetShoppingListUseCase(),
})
