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
  invitation: (invitationCode: string) =>
    ['auth', 'invitation', invitationCode] as const,
};

export const AUTH_SESSION_STALE_TIME = 5 * 60 * 1000;

export const AUTH_INVITATION_STALE_TIME = 5 * 60 * 1000;

export const PASSWORD_MIN_LENGTH = 8;

export const AUTH_LABELS = {
  loginTitle: 'Log in',
  loginSubtitle: 'Find dinner in what you already have.',
  loginFooter:
    'Meal AI is invitation only. To join, open the link in your invitation.',
  loginButton: 'Log in',
  loggingIn: 'Logging in…',
  registerTitle: 'Create your account',
  createAccount: 'Create account',
  creatingAccount: 'Creating account…',
  invalidInvitationTitle: 'This invitation link doesn’t work',
  invalidInvitationSubtitle:
    'It may have expired, been used already, or been copied incompletely. Links last 24 hours. Ask the person who invited you for a new one.',
  checkingInvitation: 'Checking your invitation…',
  goToLogin: 'Go to login',
  email: 'Email',
  name: 'Name',
  password: 'Password',
  confirmPassword: 'Confirm password',
  passwordHint: 'At least 8 characters',
  invitedAs: 'Invited as',
} as const;

export const MESSAGES = {
  signInError: 'Could not sign in. Try again.',
  createAccountError: 'Could not create the account. Try again.',
  passwordMinLength: 'Password must contain at least 8 characters',
  nameRequired: 'Name is required',
  passwordsDoNotMatch: 'Passwords don’t match',
} as const;
