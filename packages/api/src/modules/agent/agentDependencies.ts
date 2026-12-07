import { ToolDependencies } from "src/modules/agent/typedefs";
import { ProductRepository } from "src/modules/product/repositories/Product.repository";
import { RecipeService } from "src/modules/recipe/Recipe.service";
import { ShoppingListRepository } from "src/modules/shoppingList/repositories/ShoppingList.repository";

function buildAgentToolDependencies(): ToolDependencies {
  return {
    products: new ProductRepository(),
    recipes: new RecipeService(),
    shoppingLists: new ShoppingListRepository(),
  };
}

let instance: ToolDependencies | undefined;

export function getAgentToolDependencies(): ToolDependencies {
  return (instance ??= buildAgentToolDependencies())
}

export function setAgentToolDependencies(next: ToolDependencies): void {
  instance = next;
}
