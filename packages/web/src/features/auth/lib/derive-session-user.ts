import type { UserDto } from '@meal/contracts';
import { ServerPhase, type ServerState } from 'src/types/server-state';

export function deriveSessionUser(
  session: ServerState<UserDto | null>,
): UserDto | null {
  return session.phase === ServerPhase.Ready ? session.data : null;
}
