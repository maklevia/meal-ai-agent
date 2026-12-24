import type { ProductDto } from '@meal/contracts';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import {
  PANTRY_QUERY_DEFAULTS,
  pantryKeys,
} from 'src/features/pantry/constants';
import { pantryApi } from 'src/features/pantry/services/pantry.api';
import { toServerState } from 'src/lib/query';
import type { ServerState } from 'src/types/server-state';

type UseFinishedProductsOptions = {
  enabled?: boolean;
};

export function useFinishedProducts({
  enabled,
}: UseFinishedProductsOptions): ServerState<ProductDto[]> {
  const { data: user } = useSession();
  const query = useQuery({
    queryKey: pantryKeys.finished,
    queryFn: pantryApi.finished,
    ...PANTRY_QUERY_DEFAULTS,
    enabled: enabled && !!user?.familyId,
  });

  return toServerState(query);
}
