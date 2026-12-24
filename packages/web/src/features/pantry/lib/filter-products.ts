import type { ProductDto } from '@meal/contracts';

type FilterProductsInput = {
  products: {
    current: ProductDto[];
    finished: ProductDto[];
  };
  query: string;
};

type FilterProductsResult = {
  current: ProductDto[];
  finished: ProductDto[];
};

export function filterProducts({
  products,
  query,
}: FilterProductsInput): FilterProductsResult {
  const q = query.trim().toLowerCase();
  const matches = (name: string) =>
    name
      .toLowerCase()
      .split(/\s+/)
      .some((word) => word.startsWith(q));
  const byQuery = (list: ProductDto[]) => list.filter((p) => matches(p.name));

  return {
    current: byQuery(products.current),
    finished: byQuery(products.finished),
  };
}
