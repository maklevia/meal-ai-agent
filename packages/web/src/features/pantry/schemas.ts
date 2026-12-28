import { zodResolver } from '@hookform/resolvers/zod';
import { editProductBodySchema, type ProductInput } from '@meal/contracts';
import { itemFormParseOptions } from 'src/components/forms/item-form';

export type ProductFormValues = ProductInput;

export const productFormResolver = zodResolver(
  editProductBodySchema,
  itemFormParseOptions,
);
