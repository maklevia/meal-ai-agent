import { useSession } from 'src/features/auth/hooks/use-session';
import { useFamily } from 'src/features/family/hooks/use-family';
import { useFinishedProducts } from 'src/features/pantry/hooks/use-finished-products';
import { useProducts } from 'src/features/pantry/hooks/use-products';
import { derivePantryView } from 'src/features/pantry/lib/derive-pantry-view';

export function usePantryView() {
  const user = useSession();
  const family = useFamily();
  const enabled = !!user?.familyId;
  const products = useProducts({ enabled });
  const finishedProducts = useFinishedProducts({ enabled });

  return derivePantryView({
    user,
    family,
    products,
    finishedProducts,
  });
}
