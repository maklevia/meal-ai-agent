import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import {
  PANTRY_QUERY_DEFAULTS,
  pantryKeys,
} from 'src/features/pantry/constants';
import { pantryApi } from 'src/features/pantry/services/pantry.api';

type UseProductOptions = {
  enabled?: boolean;
};

export function useProducts({ enabled }: UseProductOptions) {
  const { data: user } = useSession();
  return useQuery({
    queryKey: pantryKeys.list,
    queryFn: pantryApi.list,
    ...PANTRY_QUERY_DEFAULTS,
    enabled: enabled && !!user?.familyId,
  });
}
