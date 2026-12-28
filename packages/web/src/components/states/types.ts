export const Resource = {
  Pantry: 'pantry',
  ShoppingList: 'shopping list',
} as const;

export type Resource = (typeof Resource)[keyof typeof Resource];
