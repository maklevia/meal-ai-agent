import type { QuantityDto } from "src/shared";

export interface ProductDto {
  id: number;
  name: string;
  details: QuantityDto;
  createdAt: string;
  updatedAt: string;
  finishedAt: string | null;
}
