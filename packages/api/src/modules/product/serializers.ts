import type { ProductDto } from "@meal/contracts";
import type { Product } from "src/modules/product/entities/Product.entity";

export function toProductDto(product: Product): ProductDto {
  return {
    id: product.id,
    name: product.name,
    details: product.details,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
    finishedAt: product.finishedAt?.toISOString() ?? null,
  };
}
