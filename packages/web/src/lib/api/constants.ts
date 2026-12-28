export const API_TIMEOUT_MS = 20_000;

export const HTTP_METHOD = {
  Get: 'GET',
  Post: 'POST',
  Put: 'PUT',
  Patch: 'PATCH',
  Delete: 'DELETE',
} as const;

export type HttpMethod = (typeof HTTP_METHOD)[keyof typeof HTTP_METHOD];

export const HTTP_STATUS = {
  NoContent: 204,
  BadRequest: 400,
  Unauthorized: 401,
  InternalServerError: 500,
} as const;

export type HttpStatus = (typeof HTTP_STATUS)[keyof typeof HTTP_STATUS];

export const DEFAULT_ERROR_MESSAGE = 'Request failed';

export const GENERIC_ERROR_MESSAGE = 'Something went wrong. Please try again.';

export const CONNECTION_ERROR_MESSAGE = 'Check your connection, then try again.';

export const MAX_QUERY_RETRIES = 2;
