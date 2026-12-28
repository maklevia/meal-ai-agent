import { useMutation, useQueryClient } from '@tanstack/react-query';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';

export function useDeleteShoppingListItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (shoppingListItemId: number) =>
      shoppingListApi.delete({ shoppingListItemId }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: shoppingListKeys.all }),
  });
}
