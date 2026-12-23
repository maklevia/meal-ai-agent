export const pantryKeys = {
  all: ['pantry'] as const,
  list: ['pantry', 'list'] as const,
  finished: ['pantry', 'finished'] as const,
};

export const PANTRY_QUERY_DEFAULTS = {
  staleTime: Infinity,
  refetchOnMount: false,
  refetchOnWindowFocus: false,
} as const;

export const PANTRY_ENDPOINTS = {
  list: '/products',
  finished: '/products/finished',
  add: '/products',
  update: '/products/:productId',
  delete: '/products/:productId',
  markAsFinished: '/products/:productId/finish',
} as const;
