import { zodResolver } from '@hookform/resolvers/zod';
import {
  shoppingListItemInputSchema,
  type ShoppingListItemInput,
} from '@meal/contracts';
import { itemFormParseOptions } from 'src/components/forms/item-form';

export type ShoppingListFormValues = ShoppingListItemInput;

export const shoppingListItemFormResolver = zodResolver(
  shoppingListItemInputSchema,
  itemFormParseOptions,
);
