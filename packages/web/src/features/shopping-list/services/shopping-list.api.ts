import type {
  AddShoppingItemsInput,
  DeleteShoppingItemsInput,
  SetBoughtInput,
  ShoppingListItemDto,
  ShoppingListItemRef,
} from '@meal/contracts';
import { SHOPPING_LIST_ENDPOINTS } from 'src/features/shopping-list/constants';
import { apiRequest } from 'src/lib/api';
import { HTTP_METHOD } from 'src/lib/api/constants';
import { buildPath } from 'src/lib/api/paths';

export const shoppingListApi = {
  add: (input: AddShoppingItemsInput) =>
    apiRequest<void>({
      method: HTTP_METHOD.Post,
      url: SHOPPING_LIST_ENDPOINTS.add,
      data: input,
    }),
  list: () =>
    apiRequest<ShoppingListItemDto[]>({
      method: HTTP_METHOD.Get,
      url: SHOPPING_LIST_ENDPOINTS.get,
    }),
  delete: (ref: ShoppingListItemRef) =>
    apiRequest<void>({
      method: HTTP_METHOD.Delete,
      url: buildPath(SHOPPING_LIST_ENDPOINTS.delete, {
        shoppingListItemId: String(ref.shoppingListItemId),
      }),
    }),
  deleteMany: (input: DeleteShoppingItemsInput) =>
    apiRequest<void>({
      method: HTTP_METHOD.Delete,
      url: SHOPPING_LIST_ENDPOINTS.deleteMany,
      data: input,
    }),
  setBought: (ref: ShoppingListItemRef, input: SetBoughtInput) =>
    apiRequest<void>({
      method: HTTP_METHOD.Patch,
      url: buildPath(SHOPPING_LIST_ENDPOINTS.setBought, {
        shoppingListItemId: String(ref.shoppingListItemId),
      }),
      data: input,
    }),
};
