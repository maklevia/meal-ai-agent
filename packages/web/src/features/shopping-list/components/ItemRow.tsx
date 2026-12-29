import type { ShoppingListItemDto } from '@meal/contracts';
import { cn } from 'cn';
import { Trash2 } from 'lucide-react';
import { AppDialog } from 'src/components/dialogs/AppDialog';
import { rowClassName } from 'src/components/list/ItemList';
import { Button } from 'src/components/ui/button';
import { Checkbox } from 'src/components/ui/checkbox';
import { SHOPPING_LIST_LABELS } from 'src/features/shopping-list/constants';
import { useBuyShoppingListItem } from 'src/features/shopping-list/hooks/use-buy-shopping-list-item';
import { useDeleteShoppingListItems } from 'src/features/shopping-list/hooks/use-delete-shopping-list-items';

type ItemRowProps = {
  item: ShoppingListItemDto;
};

export function ItemRow({ item }: ItemRowProps) {
  const { mutate: setBought } = useBuyShoppingListItem();
  const { mutate: deleteItem, isPending: isDeleting } =
    useDeleteShoppingListItems();

  const handleCheckedChange = (value: boolean) => {
    setBought({ shoppingListItemId: item.id, isBought: value === true });
  };

  const handleDelete = () => {
    try {
      deleteItem({ ids: [item.id] });
      return true;
    } catch {
      return false;
    }
  };

  return (
    <li className={rowClassName}>
      <label
        htmlFor={`shopping-item-${item.id}`}
        className='flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3.5'
      >
        <Checkbox
          id={`shopping-item-${item.id}`}
          checked={item.isBought}
          onCheckedChange={handleCheckedChange}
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
      <span className='w-24 text-right tabular-nums text-muted-foreground'>
        {item.details.amount} {item.details.units}
      </span>
      <AppDialog
        title={SHOPPING_LIST_LABELS.deleteTitle(item.name)}
        description={SHOPPING_LIST_LABELS.deleteDescription}
        actionLabel={SHOPPING_LIST_LABELS.delete}
        onSubmit={handleDelete}
        actionVariant='destructive'
        actionDisabled={isDeleting}
        trigger={
          <Button
            variant='ghost'
            size='icon'
            className='text-muted-foreground'
            title={SHOPPING_LIST_LABELS.delete}
            aria-label={SHOPPING_LIST_LABELS.deleteAria(item.name)}
          >
            <Trash2 className='size-[18px]' />
          </Button>
        }
      />
    </li>
  );
}
