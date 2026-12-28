import type { AxiosRequestConfig } from 'axios';
import { http } from 'src/lib/api/client';
import { HTTP_STATUS } from 'src/lib/api/constants';
import { toApiError } from 'src/lib/api/errors';

export async function apiRequest<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await http.request<T>(config);
    return response.status === HTTP_STATUS.NoContent
      ? (undefined as T)
      : response.data;
  } catch (error) {
    throw toApiError(error);
  }
}
