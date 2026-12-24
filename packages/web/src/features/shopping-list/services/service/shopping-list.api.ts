import type { AddShoppingItemsInput } from "@meal/contracts";
import { SHOPPING_LIST_ENDPOINTS } from "src/features/shopping-list/constants";
import { apiRequest } from "src/lib/api";
import { HTTP_METHOD } from "src/lib/api/constants";

export const shoppingListApi = {
    add: (input: AddShoppingItemsInput) =>
        apiRequest<void>({
            method: HTTP_METHOD.Post,
            url: SHOPPING_LIST_ENDPOINTS.add,
            data: input,
        })
}