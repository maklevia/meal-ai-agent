import type { AddProductsInput, ProductDto } from '@meal/contracts';
import { PANTRY_ENDPOINTS } from 'src/features/pantry/constants';
import { apiRequest } from 'src/lib/api';
import { HTTP_METHOD } from 'src/lib/api/constants';

export const pantryApi = {
  list: () =>
    apiRequest<ProductDto[]>({
      method: HTTP_METHOD.Get,
      url: PANTRY_ENDPOINTS.list,
    }),
  add: (products: AddProductsInput) =>
    apiRequest<void>({
      method: HTTP_METHOD.Post,
      url: PANTRY_ENDPOINTS.add,
      data: products,
    }),
};
