import z from "zod";
import { quantitySchema } from "src/shared";

export const shoppingListItemInputSchema = z.object({
  name: z.string().trim().min(1).max(255),
  details: quantitySchema,
});

export type ShoppingListItemInput = z.infer<typeof shoppingListItemInputSchema>;

export const addShoppingItemsBodySchema = z.object({
  items: z.array(shoppingListItemInputSchema).min(1),
});

export type AddShoppingItemsInput = z.infer<typeof addShoppingItemsBodySchema>;

export const setBoughtParamsSchema = z.object({
  shoppingListItemId: z.coerce.number().int().positive(),
})

export type ShoppingListItemRef = z.infer<typeof setBoughtParamsSchema>;

export const setBoughtBodySchema = z.object({
  isBought: z.boolean(),
})

export type SetBoughtInput = z.infer<typeof setBoughtBodySchema>;
