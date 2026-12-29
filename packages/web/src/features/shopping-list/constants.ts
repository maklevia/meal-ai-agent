import { ALWAYS_FRESH_QUERY } from 'src/lib/constants';
import { pluralize } from 'src/lib/format';

export const shoppingListKeys = {
  all: ['shopping-list'] as const,
  list: ['shopping-list', 'list'] as const,
} as const;

export const SHOPPING_LIST_QUERY_DEFAULTS = ALWAYS_FRESH_QUERY;

export const SHOPPING_LIST_ENDPOINTS = {
  add: '/shopping-list',
  get: '/shopping-list',
  delete: '/shopping-list/:shoppingListItemId',
  deleteMany: '/shopping-list',
  setBought: '/shopping-list/:shoppingListItemId',
} as const;

export const MESSAGES = {
  loadError: 'The shopping list didn`t load',
  addError: 'Could not add the item. Try again.',
  itemsCleared: (count: number) => `${pluralize(count, 'item')} cleared`,
  itemsMovedToPantry: (count: number) =>
    `${pluralize(count, 'item')} moved to pantry`,
  addedToShoppingList: (name: string) => `${name} added to shopping list`,
} as const;

export const SHOPPING_LIST_LABELS = {
  title: 'Shopping list',
  toBuyList: 'To buy',
  boughtList: 'Bought',
  findRecipe: 'Find a recipe',
  clearBought: 'Clear bought',
  moveToPantry: 'Move to pantry',
  add: 'Add',
  delete: 'Delete',
  deleteAria: (name: string) => `Delete ${name}`,
  deleteTitle: (name: string) => `Delete ${name}?`,
  deleteDescription: `It disappears from the shopping list for everyone in your family. If you bought the item, move it to pantry instead.`,
  subtitleEmpty: (familyName: string) => `Shared with ${familyName} family`,
  subtitle: (count: number, familyName: string) =>
    `${count} items to buy, shared with ${familyName} family`,
  boughtCount: (count: number) => `${pluralize(count, 'item')} bought`,
} as const;
