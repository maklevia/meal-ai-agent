import type { ProductInput } from '@meal/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { pantryKeys } from 'src/features/pantry/constants';
import { pantryApi } from 'src/features/pantry/services/pantry.api';
import type { GlobalErrorMeta } from 'src/lib/query-meta';

type SaveProductVariables = ProductInput & { productId?: number };

export function useSaveProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, ...body }: SaveProductVariables) =>
      productId === undefined
        ? pantryApi.add({ products: [body] })
        : pantryApi.update({ productId }, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pantryKeys.all });
    },
    meta: { silentError: true } satisfies GlobalErrorMeta,
  });
}
