import type { ShoppingListItemDto } from '@meal/contracts';
import { ItemRow } from 'src/features/shopping-list/components/ItemRow';

type ItemsListProps = {
  mode: 'to buy' | 'bought';
  shoppingListItems: ShoppingListItemDto[];
};

const TITLES: Record<ItemsListProps['mode'], string> = {
  'to buy': 'To buy',
  bought: 'Bought',
};

export function ItemsList({ mode, shoppingListItems }: ItemsListProps) {
  return (
    <section className='flex flex-col gap-2.5'>
      <h2 className='text-[17px] font-semibold'>{TITLES[mode]}</h2>
      <ul className='overflow-hidden rounded-2xl border border-border bg-card'>
        {shoppingListItems.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
