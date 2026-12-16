import { useQuery } from '@tanstack/react-query';
import { sessionQueryOptions } from 'src/features/auth/session';

export function useSession() {
  return useQuery(sessionQueryOptions);
}
