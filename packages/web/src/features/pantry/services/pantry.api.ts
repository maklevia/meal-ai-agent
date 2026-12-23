import type {
  AddProductsInput,
  ProductDto,
  ProductInput,
  ProductRef,
} from '@meal/contracts';
import { PANTRY_ENDPOINTS } from 'src/features/pantry/constants';
import { apiRequest } from 'src/lib/api';
import { HTTP_METHOD } from 'src/lib/api/constants';
import { buildPath } from 'src/lib/api/paths';

export const pantryApi = {
  list: () =>
    apiRequest<ProductDto[]>({
      method: HTTP_METHOD.Get,
      url: PANTRY_ENDPOINTS.list,
    }),
  finished: () =>
    apiRequest<ProductDto[]>({
      method: HTTP_METHOD.Get,
      url: PANTRY_ENDPOINTS.finished,
    }),
  add: (products: AddProductsInput) =>
    apiRequest<void>({
      method: HTTP_METHOD.Post,
      url: PANTRY_ENDPOINTS.add,
      data: products,
    }),
  update: (ref: ProductRef, body: ProductInput) =>
    apiRequest<void>({
      method: HTTP_METHOD.Patch,
      url: buildPath(PANTRY_ENDPOINTS.update, {
        productId: String(ref.productId),
      }),
      data: body,
    }),
  delete: (ref: ProductRef) =>
    apiRequest<void>({
      method: HTTP_METHOD.Delete,
      url: buildPath(PANTRY_ENDPOINTS.delete, {
        productId: String(ref.productId),
      }),
    }),
  markAsFinished: (ref: ProductRef) =>
    apiRequest<void>({
      method: HTTP_METHOD.Patch,
      url: buildPath(PANTRY_ENDPOINTS.markAsFinished, {
        productId: String(ref.productId),
      }),
    }),
};
