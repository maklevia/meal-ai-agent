import type { DeleteShoppingItemsInput } from '@meal/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';

export function useDeleteShoppingListItems() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: DeleteShoppingItemsInput) =>
      shoppingListApi.deleteMany(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: shoppingListKeys.all }),
  });
}
