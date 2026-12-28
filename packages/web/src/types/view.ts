export const ViewStatus = {
  NoFamily: 'no-family',
  Loading: 'loading',
  Error: 'error',
  Empty: 'empty',
  Ready: 'ready',
} as const;

export type ViewStatus = (typeof ViewStatus)[keyof typeof ViewStatus];
