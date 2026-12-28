import type { ShoppingListItemInput } from '@meal/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';
import { REFETCH_ALL } from 'src/lib/constants';
import type { GlobalErrorMeta } from 'src/lib/query-meta';

type UseAddShoppingListItemOptions = {
  silentError?: boolean;
};

export function useAddShoppingListItem(
  options: UseAddShoppingListItemOptions = {},
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (item: ShoppingListItemInput) =>
      shoppingListApi.add({ items: [item] }),
    meta: options.silentError
      ? ({ silentError: true } satisfies GlobalErrorMeta)
      : undefined,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: shoppingListKeys.all,
        ...REFETCH_ALL,
      }),
  });
}
