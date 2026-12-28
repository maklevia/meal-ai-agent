import { useSession } from "src/features/auth/hooks/use-session";
import { useFamily } from "src/features/family/hooks/use-family";
import { useShoppingList } from "src/features/shopping-list/hooks/use-shopping-list";
import { filterShoppingListItems } from "src/features/shopping-list/lib/filter-shopping-list-items";

export function useShoppingListView() {
    const sessionQuery = useSession();
    const family = useFamily();
    const enabled = !!sessionQuery.data?.familyId;
    const shopppingList = useShoppingList();
    }