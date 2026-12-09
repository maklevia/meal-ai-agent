import { z } from "zod";

export const addProductsBodySchema = z.object({
  products: z.array(
    z.object({
      name: z.string(),
      details: z.object({
        amount: z.number(),
        units: z.string(),
      }),
    })
  ),
});

export const markProductParamsSchema = z.object({
  productId: z.coerce.number().int().positive(),
});
