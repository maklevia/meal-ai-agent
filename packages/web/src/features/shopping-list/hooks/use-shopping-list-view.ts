import { useSession } from 'src/features/auth/hooks/use-session';
import { useFamily } from 'src/features/family/hooks/use-family';
import { useShoppingList } from 'src/features/shopping-list/hooks/use-shopping-list';
import { deriveShoppingListView } from 'src/features/shopping-list/lib/derive-shopping-list-view';

export function useShoppingListView() {
  const sessionQuery = useSession();
  const family = useFamily();
  const enabled = !!sessionQuery.data?.familyId;
  const shoppingList = useShoppingList({ enabled: enabled });

  return deriveShoppingListView({
    user: sessionQuery.data,
    family: family,
    shoppingList: shoppingList,
  });
}
