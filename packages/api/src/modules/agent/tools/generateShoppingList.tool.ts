import { tool } from "ai";
import { ToolContext, ToolDependencies } from "src/modules/agent/typedefs";
import { Product } from "src/modules/product/entities/Product.entity";
import { RecipeDetailsIngredients } from "src/modules/recipe/typedefs";
import z from "zod";

export function createGenerateShoppingListTool(
  ctx: ToolContext,
  deps: ToolDependencies,
) {
  return tool({
    description:
      "Create and persist a shopping list for a recipe, containing only the " +
      "ingredients the user doesn't already have. ",
    inputSchema: z.object({
      recipeId: z
        .number()
        .int()
        .positive()
        .describe("id of the recipe for which the shopping list is created"),
    }),

    execute: async ({ recipeId }) => {
      if (!ctx.familyId)
        return {
          created: 0,
          items: [],
          error: "Shopping list is not available without a family",
        };

      const [ownProducts, recipe] = await Promise.all([
        deps.products.getNotFinishedFamilyProducts(ctx.familyId),
        deps.recipes.getDetails(recipeId),
      ]);

      const missingProducts = diffByName(ownProducts, recipe?.ingredients);

      await deps.shoppingLists.createMultiple({familyId: ctx.familyId, items: missingProducts});

      return missingProducts;
    },
  });
}

function diffByName(
  products: Product[],
  ingredients: RecipeDetailsIngredients[],
) {
  const productsMap = new Map(products.map((p) => [p.name, p.details]));

  const missingProducts = ingredients.filter((ingredient) => {
    const ownedProduct = productsMap.get(ingredient.name);
    if (
      ownedProduct === undefined ||
      (ownedProduct.units === ingredient.details.units &&
        ownedProduct.amount < ingredient.details.amount)
    ) {
      return true;
    }

    return false;
  });

  return missingProducts;
}
