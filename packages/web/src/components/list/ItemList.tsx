import type { ComponentType } from 'react';

export const rowClassName =
  'flex min-h-[60px] items-center gap-3.5 border-t border-border px-2.5 py-2 pl-[18px] first:border-t-0';

type ItemListProps<T extends { id: number }> = {
  title?: string;
  items: T[];
  row: ComponentType<{ item: T }>;
};

export function ItemList<T extends { id: number }>({
  title,
  items,
  row: Row,
}: ItemListProps<T>) {
  const list = (
    <ul className='overflow-hidden rounded-2xl border border-border bg-card'>
      {items.map((item) => (
        <Row key={item.id} item={item} />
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
