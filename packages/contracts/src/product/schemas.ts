import { productNameSchema, quantitySchema } from 'src/shared';
import { z } from 'zod';

const productBodySchema = z.object({
  name: productNameSchema,
  details: quantitySchema,
});

export const addProductsBodySchema = z.object({
  products: z.array(productBodySchema).min(1),
});

export type AddProductsInput = z.infer<typeof addProductsBodySchema>;

export const productParamSchema = z.object({
  productId: z.coerce.number().int().positive(),
});

export type ProductRef = z.infer<typeof productParamSchema>;

export const editProductBodySchema = productBodySchema;

export type ProductInput = z.infer<typeof productBodySchema>;
