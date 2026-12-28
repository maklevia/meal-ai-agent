import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import { shoppingListKeys } from 'src/features/shopping-list/constants';
import { shoppingListApi } from 'src/features/shopping-list/services/shopping-list.api';
import { toServerState } from 'src/lib/query';

type UseShoppingListInput = {
  enabled?: boolean;
};

export function useShoppingList({ enabled }: UseShoppingListInput) {
  const { data: user } = useSession();

  const query = useQuery({
    queryKey: shoppingListKeys.list,
    queryFn: shoppingListApi.get,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    enabled: enabled && !!user?.familyId,
  });

  return toServerState(query);
}
