import type { LoginBody, UserDto } from '@meal/contracts';
import { apiRequest } from 'src/lib/api';
import { HTTP_METHOD } from 'src/lib/api/constants';
import { AUTH_ENDPOINTS } from 'src/features/auth/constants';

export const authApi = {
  login: (body: LoginBody) =>
    apiRequest<UserDto>({
      method: HTTP_METHOD.Post,
      url: AUTH_ENDPOINTS.login,
      data: body,
      skipAuthRefresh: true,
    }),

  me: () =>
    apiRequest<UserDto>({ method: HTTP_METHOD.Get, url: AUTH_ENDPOINTS.me }),

  logout: () =>
    apiRequest<void>({ method: HTTP_METHOD.Post, url: AUTH_ENDPOINTS.logout }),
};
