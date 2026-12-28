export const shoppingListKeys = {
  all: ['shopping-list'] as const,
  list: ['shopping-list', 'list'] as const,
} as const;

export const SHOPPING_LIST_QUERY_DEFAULTS = {
  staleTime: Infinity,
  refetchOnMount: 'always',
  refetchOnWindowFocus: 'always',
} as const;

export const SHOPPING_LIST_ENDPOINTS = {
  add: '/shopping-list',
  get: '/shopping-list',
  delete: '/shopping-list/:shoppingListItemId',
  deleteMany: '/shopping-list',
  setBought: '/shopping-list/:shoppingListItemId',
} as const;
