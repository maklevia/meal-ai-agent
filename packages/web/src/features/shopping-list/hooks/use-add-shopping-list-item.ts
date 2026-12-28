import type { ShoppingListItemInput } from '@meal/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';
import { REFETCH_ALL } from 'src/lib/constants';

export function useAddShoppingListItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (item: ShoppingListItemInput) =>
      shoppingListApi.add({ items: [item] }),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: shoppingListKeys.all,
        ...REFETCH_ALL,
      }),
  });
}
