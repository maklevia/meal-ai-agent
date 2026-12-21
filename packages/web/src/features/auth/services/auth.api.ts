import type { LoginInput, RegisterInput, RegistrationInvitationDto, UserDto } from '@meal/contracts';
import { apiRequest } from 'src/lib/api';
import { HTTP_METHOD } from 'src/lib/api/constants';
import { AUTH_ENDPOINTS } from 'src/features/auth/constants';
import { buildPath } from 'src/lib/api/paths';

export const authApi = {
  login: (body: LoginInput) =>
    apiRequest<UserDto>({
      method: HTTP_METHOD.Post,
      url: AUTH_ENDPOINTS.login,
      data: body,
      skipAuthRefresh: true,
    }),

  register: (body: RegisterInput) =>
    apiRequest<UserDto>({
      method: HTTP_METHOD.Post,
      url: AUTH_ENDPOINTS.register,
      data: body,
      skipAuthRefresh: true,
    }),

  validateInvitation: (invitationCode: string) =>
    apiRequest<RegistrationInvitationDto>({
      method: HTTP_METHOD.Get,
      url: buildPath(AUTH_ENDPOINTS.validateInvitation, { invitationCode }),
      skipAuthRefresh: true,
    }),

  me: () =>
    apiRequest<UserDto>({ method: HTTP_METHOD.Get, url: AUTH_ENDPOINTS.me }),

  logout: () =>
    apiRequest<void>({ method: HTTP_METHOD.Post, url: AUTH_ENDPOINTS.logout }),
};
