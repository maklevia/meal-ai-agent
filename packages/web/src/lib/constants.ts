export const QUERY_STALE_TIME = 30_000;

export const ALWAYS_FRESH_QUERY = {
  staleTime: Infinity,
  refetchOnMount: 'always',
  refetchOnWindowFocus: 'always',
} as const;

export const REFETCH_ALL = { refetchType: 'all' } as const;

export const LOCALE = 'en-GB';

export const Theme = {
  Light: 'light',
  Dark: 'dark',
} as const;

export type Theme = (typeof Theme)[keyof typeof Theme];

export const THEME_STORAGE_KEY = 'theme';

export const DARK_CLASS = 'dark';

export const ASSETS = {
  logo: '/assets/logo.png',
  foodBread: '/assets/food-bread.svg',
  foodApple: '/assets/food-apple.svg',
  foodCitrus: '/assets/food-citrus.svg',
} as const;
