import type { QuantityDto } from "src/shared";

export interface ShoppingListItemDto {
  id: number;
  name: string;
  details: QuantityDto;
  isBought: boolean;
  createdAt: string;
}
