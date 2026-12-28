import type { ShoppingListItemDto } from '@meal/contracts';

export type ShoppingListView =
  | { status: 'no-family' }
  | { status: 'loading' }
  | { status: 'error'; message: string; retry: () => void }
  | { status: 'empty'; familyName: string }
  | {
      status: 'ready';
      shoppingListItems: {
        bought: ShoppingListItemDto[];
        toBuy: ShoppingListItemDto[];
      };
      toBuyItemsCount: number;
      boughtItemsCount: number;
      familyName: string;
    };
