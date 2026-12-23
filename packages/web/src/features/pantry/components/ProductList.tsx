import type { ProductDto } from '@meal/contracts';
import type { ComponentType } from 'react';

type ProductListProps = {
  products: ProductDto[];
  title?: string;
  row: ComponentType<{ product: ProductDto }>;
};

export function ProductList({ products, title, row: Row }: ProductListProps) {
  const list = (
    <ul className='overflow-hidden rounded-2xl border border-border bg-card'>
      {products.map((product) => (
        <Row key={product.id} product={product} />
      ))}
    </ul>
  );

  if (!title) return list;

  return (
    <section className='flex flex-col gap-2.5'>
      <h2 className='text-[17px] font-semibold'>{title}</h2>
      {list}
    </section>
  );
}
