import { toast } from 'sonner';
import {
  CONNECTION_ERROR_MESSAGE,
  GENERIC_ERROR_MESSAGE,
  HTTP_STATUS,
} from 'src/lib/api/constants';
import { getErrorMessage, toApiError } from 'src/lib/api/errors';
import type { GlobalErrorMeta } from 'src/lib/query-meta';

export function handleGlobalQueryError(
  error: unknown,
  query?: { queryKey: readonly unknown[] },
): void {
  console.error('[query]', toApiError(error), query?.queryKey);
}

export function handleGlobalMutationError(
  error: unknown,
  meta?: GlobalErrorMeta,
): void {
  const apiError = toApiError(error);

  console.error('[mutation]', apiError);

  if (apiError.status === HTTP_STATUS.Unauthorized) return;
  if (meta?.silentError) return;

  if (apiError.status === 0) {
    toast.error(CONNECTION_ERROR_MESSAGE);
    return;
  }
  if (apiError.status >= HTTP_STATUS.InternalServerError) {
    toast.error(GENERIC_ERROR_MESSAGE);
    return;
  }
  toast.error(getErrorMessage(apiError, GENERIC_ERROR_MESSAGE));
}
