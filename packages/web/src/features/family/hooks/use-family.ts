import type { FamilyDto } from '@meal/contracts';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import { familyKeys } from 'src/features/family/constants';
import { familyApi } from 'src/features/family/services/family.api';
import { toServerState } from 'src/lib/query';
import type { ServerState } from 'src/types/server-state';

export function useFamily(): ServerState<FamilyDto> {
  const query = useQuery({
    queryKey: familyKeys.current,
    queryFn: familyApi.current,
    staleTime: Infinity,
    refetchOnMount: false,
    enabled: !!useSession().data?.familyId,
  });

  return toServerState(query);
}
