import type { FamilyDto } from '@meal/contracts';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import { FAMILY_QUERY_OPTIONS, familyKeys } from 'src/features/family/constants';
import { familyApi } from 'src/features/family/services/family.api';
import { toServerState } from 'src/lib/query';
import type { ServerState } from 'src/types/server-state';

export function useFamily(): ServerState<FamilyDto> {
  const query = useQuery({
    queryKey: familyKeys.current,
    queryFn: familyApi.current,
    ...FAMILY_QUERY_OPTIONS,
    enabled: !!useSession().data?.familyId,
  });

  return toServerState(query);
}
