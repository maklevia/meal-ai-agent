import { useSession } from 'src/features/auth/hooks/use-session';
import { useFamily } from 'src/features/family/hooks/use-family';
import { useFinishedProducts } from 'src/features/pantry/hooks/use-finished-products';
import { useProducts } from 'src/features/pantry/hooks/use-products';
import { derivePantryView } from 'src/features/pantry/lib/derive-pantry-view';

export function usePantryView() {
  const sessionQuery = useSession();
  const family = useFamily();
  const products = useProducts({ enabled: !!sessionQuery.data?.familyId });
  const finishedProducts = useFinishedProducts({enabled: !!sessionQuery.data?.familyId})

  return derivePantryView({ user: sessionQuery.data, family, products, finishedProducts });
}
