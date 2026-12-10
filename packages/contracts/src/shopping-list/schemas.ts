import z from "zod";

export const addShoppingItemsBodySchema = z.object({
  items: z.array(
    z.object({
      name: z.string(),
      details: z.object({
        amount: z.number().positive(),
        units: z.string(),
      }),
    }),
  ),
});

export type addShoppindItemsBody = z.infer<typeof addShoppingItemsBodySchema>;

export const setBoughtParamsSchema = z.object({
  shoppingListItemId: z.coerce.number().int().positive(),
})

export type setBoughtParams = z.infer<typeof setBoughtParamsSchema>;

export const setBoughtBodySchema = z.object({
  isBought: z.boolean(),
})

export type setBoughtBody = z.infer<typeof setBoughtBodySchema>;
