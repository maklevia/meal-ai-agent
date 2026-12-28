import { useQuery } from '@tanstack/react-query';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';
import { toServerState } from 'src/lib/query';

export function useShoppingList() {
  const query = useQuery({
    queryKey: shoppingListKeys.list,
    queryFn: shoppingListApi.get,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  return toServerState(query);
}
