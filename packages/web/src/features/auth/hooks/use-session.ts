import type { UserDto } from '@meal/contracts';
import { useQuery } from '@tanstack/react-query';
import { deriveSessionUser } from 'src/features/auth/lib/derive-session-user';
import { sessionQueryOptions } from 'src/features/auth/session';
import { toServerState } from 'src/lib/query';

export function useSession(): UserDto | null {
  return deriveSessionUser(toServerState(useQuery(sessionQueryOptions)));
}
