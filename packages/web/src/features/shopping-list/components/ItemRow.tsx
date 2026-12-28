import type { ShoppingListItemDto } from '@meal/contracts';
import { cn } from 'cn';
import { Checkbox } from 'src/components/ui/checkbox';
import { useBuyShoppingListItem } from 'src/features/shopping-list/hooks/use-buy-shopping-list-item';

type ItemRowProps = {
  item: ShoppingListItemDto;
};

export function ItemRow({ item }: ItemRowProps) {
  const { mutate: setBought } = useBuyShoppingListItem();

  return (
    <li className='flex min-h-[60px] items-center gap-3.5 border-t border-border px-2.5 py-2 pl-[18px] first:border-t-0'>
      {/* design .ck: whole row is a label, click toggles the checkbox */}
      <label
        htmlFor={`shopping-item-${item.id}`}
        className='flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3.5'
      >
        <Checkbox
          id={`shopping-item-${item.id}`}
          checked={item.isBought}
          onCheckedChange={(v) =>
            setBought({ shoppingListItemId: item.id, isBought: v === true })
          }
        />
        <span
          className={cn(
            'min-w-0 flex-1 font-semibold [overflow-wrap:anywhere]',
            item.isBought && 'font-medium text-muted-foreground line-through',
          )}
        >
          {item.name}
        </span>
      </label>
      <span className='w-24 pr-2.5 text-right tabular-nums text-muted-foreground'>
        {item.details.amount} {item.details.units}
      </span>
    </li>
  );
}
