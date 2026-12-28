import type { ShoppingListItemDto } from '@meal/contracts';
import { ViewStatus } from 'src/types/view';

export type ShoppingListView =
  | { status: typeof ViewStatus.NoFamily }
  | { status: typeof ViewStatus.Loading }
  | { status: typeof ViewStatus.Error; message: string; retry: () => void }
  | { status: typeof ViewStatus.Empty; familyName: string }
  | {
      status: typeof ViewStatus.Ready;
      shoppingListItems: {
        bought: ShoppingListItemDto[];
        toBuy: ShoppingListItemDto[];
      };
      toBuyItemsCount: number;
      familyName: string;
    };
