import type { ApiErrorBody } from '@meal/contracts';
import axios from 'axios';

export class ApiError extends Error {
  readonly status: number;
  readonly details?: ApiErrorBody['details'];

  constructor(
    status: number,
    message: string,
    details?: ApiErrorBody['details'],
    options?: { cause?: unknown },
  ) {
    super(message, options);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  if (value === null || typeof value !== 'object') return false;
  const body = value as Partial<ApiErrorBody>;
  return typeof body.error === 'string';
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const body = isApiErrorBody(error.response?.data)
      ? error.response.data
      : undefined;

    return new ApiError(
      status,
      body?.error ?? error.message ?? 'Request failed',
      body?.details,
      { cause: error },
    );
  }

  return new ApiError(
    0,
    error instanceof Error ? error.message : 'Request failed',
    undefined,
    { cause: error },
  );
}

/** User-facing message for a mutation/query error: api message when available, fallback otherwise. */
export function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof ApiError ? error.message : fallback;
}
