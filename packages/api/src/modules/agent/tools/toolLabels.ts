const TOOL_LABELS: Record<string, string> = {
  "searchRecipe": "Searching for suitable recipes...",
  "getRecipeDetails": "Getting ingredients and instructions for your recipe...",
  "getUserProducts": "Checking your products...",
  "generateShoppingList": "Creating a shopping list for you...",
}

export const defineToolLabel = (toolName: string): string => {
    return TOOL_LABELS[toolName] ?? "Generating response..."
}
