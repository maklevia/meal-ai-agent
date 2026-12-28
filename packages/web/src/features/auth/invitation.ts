import { queryOptions } from '@tanstack/react-query';
import {
  AUTH_INVITATION_STALE_TIME,
  authKeys,
} from 'src/features/auth/constants';
import { authApi } from 'src/features/auth/services/auth.api';

export const invitationQueryOptions = (invitationCode: string) =>
  queryOptions({
    queryKey: authKeys.invitation(invitationCode),
    queryFn: () => authApi.validateInvitation(invitationCode),
    staleTime: AUTH_INVITATION_STALE_TIME,
  });
