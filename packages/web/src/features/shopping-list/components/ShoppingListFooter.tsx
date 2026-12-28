import type { ShoppingListItemDto } from '@meal/contracts';
import { Refrigerator } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from 'src/components/ui/button';
import { useAddProducts } from 'src/features/pantry/hooks/use-add-products';
import {
  MESSAGES,
  SHOPPING_LIST_LABELS,
} from 'src/features/shopping-list/constants';
import { useDeleteShoppingListItems } from 'src/features/shopping-list/hooks/use-delete-shopping-list-items';

type ShoppingListFooterProps = {
  boughtItems: ShoppingListItemDto[];
};
export function ShoppingListFooter({ boughtItems }: ShoppingListFooterProps) {
  const deleteItems = useDeleteShoppingListItems();
  const addProducts = useAddProducts();

  const isBusy = addProducts.isPending || deleteItems.isPending;
  const ids = boughtItems.map((item) => item.id);

  const handleCleared = () =>
    toast.success(MESSAGES.itemsCleared(boughtItems.length));
  const handleClearFailed = () => toast.error(MESSAGES.clearError);

  const handleClear = () =>
    deleteItems.mutate(
      { ids },
      {
        onSuccess: handleCleared,
        onError: handleClearFailed,
      },
    );
  const handleMove = async () => {
    const products = boughtItems.map((i) => ({
      name: i.name,
      details: i.details,
    }));
    try {
      await addProducts.mutateAsync(products);
      await deleteItems.mutateAsync({ ids });
      toast.success(MESSAGES.itemsMovedToPantry(boughtItems.length));
    } catch {
      toast.error(MESSAGES.moveError);
    }
  };

  return (
    <div className='sticky bottom-0 flex items-center border-t border-border min-h-[65px] px-[max(40px,calc((100%-780px)/2))] bg-card gap-2.5'>
      <p className='flex-1 font-semibold'>
        {SHOPPING_LIST_LABELS.boughtCount(boughtItems.length)}
      </p>
      <div className='flex'>
        <Button variant='ghost' onClick={handleClear} disabled={isBusy}>
          {SHOPPING_LIST_LABELS.clearBought}
        </Button>
        <Button onClick={handleMove} disabled={isBusy}>
          <Refrigerator className='size-[18px]' />
          {SHOPPING_LIST_LABELS.moveToPantry}
        </Button>
      </div>
    </div>
  );
}
