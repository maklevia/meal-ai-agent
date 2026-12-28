import type { ProductDto, ShoppingListItemInput } from '@meal/contracts';
import { ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { rowClassName } from 'src/components/list/ItemList';
import { Button } from 'src/components/ui/button';
import { MESSAGES, PANTRY_LABELS } from 'src/features/pantry/constants';
import { formatFinishedAt } from 'src/features/pantry/lib/format-finished-at';
import { useAddShoppingListItem } from 'src/features/shopping-list/hooks/use-add-shopping-list-item';

type FinishedProductRowProps = {
  item: ProductDto;
};

export function FinishedProductRow({ item }: FinishedProductRowProps) {
  const { mutate: addShoppingListItem, isPending: isAdding } =
    useAddShoppingListItem();

  const handleAdded = () =>
    toast.success(MESSAGES.addedToShoppingList(item.name));

  const handleBuyAgain = () => {
    const shoppingItem: ShoppingListItemInput = {
      name: item.name,
      details: {
        amount: item.details.amount,
        units: item.details.units,
      },
    };
    addShoppingListItem(shoppingItem, {
      onSuccess: handleAdded,
    });
  };

  return (
    <li className={rowClassName}>
      <span className='min-w-0 flex-1 font-medium text-muted-foreground line-through [overflow-wrap:anywhere]'>
        {item.name}
      </span>
      {item.finishedAt && (
        <span className='text-[13px] text-muted-foreground'>
          Finished {formatFinishedAt(item.finishedAt)}
        </span>
      )}
      <Button
        variant='ghost'
        className='px-3'
        aria-label={PANTRY_LABELS.buyAgainAria(item.name)}
        disabled={isAdding}
        onClick={handleBuyAgain}
      >
        <ShoppingCart className='size-[18px]' />
        {PANTRY_LABELS.buyAgain}
      </Button>
    </li>
  );
}
