import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import { familyKeys } from 'src/features/family/constants';
import { familyApi } from 'src/features/family/services/family.api';

export function useFamily() {
  return useQuery({
    queryKey: familyKeys.current,
    queryFn: familyApi.current,
    staleTime: Infinity,
    refetchOnMount: false,
    enabled: !!useSession().data?.familyId,
  });
}
