import type { ShoppingListItemDto } from '@meal/contracts';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';
import { toServerState } from 'src/lib/query';
import type { ServerState } from 'src/types/server-state';

type UseShoppingListOptions = {
  enabled?: boolean;
};

export function useShoppingList({
  enabled,
}: UseShoppingListOptions): ServerState<ShoppingListItemDto[]> {
  const { data: user } = useSession();

  const query = useQuery({
    queryKey: shoppingListKeys.list,
    queryFn: shoppingListApi.list,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    enabled: enabled && !!user?.familyId,
  });

  return toServerState(query);
}
