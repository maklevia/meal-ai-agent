export const shoppingListKeys = {
  all: ['shopping-list'] as const,
  list: ['shopping-list', 'list'] as const,
} as const;

export const SHOPPING_LIST_ENDPOINTS = {
  add: '/shopping-list',
  get: '/shopping-list',
  delete: '/shopping-list/:shoppingListItemId',
  setBought: '/shopping-list/:shoppingListItemId',
} as const;
