import type { AxiosRequestConfig } from 'axios';
import { http } from 'src/lib/api/client';
import { toApiError } from 'src/lib/api/errors';

export async function apiRequest<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await http.request<T>(config);
    return response.status === 204 ? (undefined as T) : response.data;
  } catch (error) {
    throw toApiError(error);
  }
}
