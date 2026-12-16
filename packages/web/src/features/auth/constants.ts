export const AUTH_ENDPOINTS = {
  login: '/auth/login',
  register: '/auth/register',
  validateInvitation: '/auth/invitation/:invitationCode/validate',
  refresh: '/auth/refresh',
  me: '/auth/me',
  logout: '/auth/logout',
} as const;

export const authKeys = {
  session: ['auth', 'session'] as const,
};

export const AUTH_SESSION_STALE_TIME = 5 * 60 * 1000;
