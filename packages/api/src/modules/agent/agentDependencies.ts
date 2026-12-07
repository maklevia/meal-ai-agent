import { ToolDependencies } from "src/modules/agent/typedefs";
import { ProductRepository } from "src/modules/product/repositories/Product.repository";
import { RecipeService } from "src/modules/recipe/Recipe.service";

function buildAgentToolDependencies(): ToolDependencies {
  return {
    products: new ProductRepository(),
    recipes: new RecipeService(),
  };
}

let instance: ToolDependencies | undefined;

export function getAgentToolDependencies(): ToolDependencies {
  return (instance ??= buildAgentToolDependencies())
}

export function setAgentToolDependencies(next: ToolDependencies): void {
  instance = next;
}
