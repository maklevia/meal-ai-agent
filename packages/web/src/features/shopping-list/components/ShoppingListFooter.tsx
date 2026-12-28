import type { ShoppingListItemDto } from '@meal/contracts';
import { Refrigerator } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from 'src/components/ui/button';
import { useAddProducts } from 'src/features/pantry/hooks/use-add-products';
import { useDeleteShoppingListItems } from 'src/features/shopping-list/hooks/use-delete-shopping-list-items';
import { pluralize } from 'src/lib/format';

type ShoppingListFooterProps = {
  boughtItems: ShoppingListItemDto[];
};
export function ShoppingListFooter({ boughtItems }: ShoppingListFooterProps) {
  const deleteItems = useDeleteShoppingListItems();
  const addProducts = useAddProducts();

  const isBusy = addProducts.isPending || deleteItems.isPending;
  const ids = boughtItems.map((item) => item.id);

  const handleClear = () =>
    deleteItems.mutate(
      { ids },
      {
        onSuccess: () =>
          toast.success(`${pluralize(boughtItems.length, 'item')} cleared`),
        onError: () => toast.error('Could not clear items. Try again later.'),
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
      toast.success(
        `${pluralize(boughtItems.length, 'item')} moved to pantry`,
      );
    } catch {
      toast.error('Could not move items. Try again later.');
    }
  };

  return (
    <div className='sticky bottom-0 flex items-center border-t border-border min-h-[65px] px-[max(40px,calc((100%-780px)/2))] bg-card gap-2.5'>
      <p className='flex-1 font-semibold'>
        {pluralize(boughtItems.length, 'item')} bought
      </p>
      <div className='flex'>
        <Button variant='ghost' onClick={handleClear} disabled={isBusy}>
          Clear bought
        </Button>
        <Button onClick={handleMove} disabled={isBusy}>
          <Refrigerator className='size-[18px]' />
          Move to pantry
        </Button>
      </div>
    </div>
  );
}
