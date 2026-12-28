import { ALWAYS_FRESH_QUERY } from 'src/lib/constants';
import { pluralize } from 'src/lib/format';

export const pantryKeys = {
  all: ['pantry'] as const,
  list: ['pantry', 'list'] as const,
  finished: ['pantry', 'finished'] as const,
};

export const PANTRY_QUERY_DEFAULTS = ALWAYS_FRESH_QUERY;

export const PANTRY_ENDPOINTS = {
  list: '/products',
  finished: '/products/finished',
  add: '/products',
  update: '/products/:productId',
  delete: '/products/:productId',
  markAsFinished: '/products/:productId/finish',
} as const;

export const MESSAGES = {
  loadError: 'The pantry didn`t load',
  saveError: 'Could not save the product. Try again.',
  productAdded: (name: string) => `${name} added`,
  productUpdated: (name: string) => `${name} updated`,
  addedToShoppingList: (name: string) => `${name} added to shopping list`,
} as const;

export const PANTRY_LABELS = {
  title: 'Pantry',
  addProduct: 'Add product',
  editProduct: 'Edit product',
  saveChanges: 'Save changes',
  delete: 'Delete',
  deleteTitle: (name: string) => `Delete ${name}?`,
  deleteDescription:
    'It disappears from the pantry for everyone in your family. If you ran out, mark it as finished instead.',
  markAsFinished: 'Mark as finished',
  markAsFinishedAria: (name: string) => `Mark ${name} as finished`,
  edit: 'Edit',
  editAria: (name: string) => `Edit ${name}`,
  deleteAria: (name: string) => `Delete ${name}`,
  buyAgain: 'Buy again',
  buyAgainAria: (name: string) => `Add ${name} to shopping list`,
  search: 'Search pantry',
  clearSearch: 'Clear search',
  finishedList: 'Finished',
  noMatchesTitle: (query: string) => `No “${query}” in your pantry`,
  addMatch: (query: string) => `Add “${query}”`,
  subtitle: (productCount: number, familyName: string) =>
    `${pluralize(productCount, 'product')}, shared with ${familyName} family.`,
} as const;
