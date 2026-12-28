import type { SetBoughtInput, ShoppingListItemRef } from '@meal/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';

export function useBuyShoppingListItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (vars: ShoppingListItemRef & SetBoughtInput) =>
      shoppingListApi.setBought(vars, { isBought: vars.isBought }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: shoppingListKeys.all }),
  });
}
