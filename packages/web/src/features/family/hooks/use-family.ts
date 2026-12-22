import { useQuery } from '@tanstack/react-query';
import { useSession } from 'src/features/auth/hooks/use-session';
import { familyKeys } from 'src/features/family/constants';
import { familyApi } from 'src/features/family/services/family.api';

export function useFamily() {
  const { data, isLoading, error } = useQuery({
    queryKey: familyKeys.current,
    queryFn: familyApi.get,
    staleTime: Infinity,
    refetchOnMount: false,
    enabled: !!useSession().data?.familyId,
  });

  return { data, isLoading, error };
}
