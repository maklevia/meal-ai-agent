import type { ProductDto } from '@meal/contracts';
import { CircleCheck, Pencil, Trash2 } from 'lucide-react';
import { AppDialog } from 'src/components/dialogs/AppDialog';
import { rowClassName } from 'src/components/list/ItemList';
import { Button } from 'src/components/ui/button';
import { ProductDialog } from 'src/features/pantry/components/ProductDialog';
import { PANTRY_LABELS } from 'src/features/pantry/constants';
import { useDeleteProduct } from 'src/features/pantry/hooks/use-delete-product';
import { useFinishProduct } from 'src/features/pantry/hooks/use-finish-product';

type ProductRowProps = {
  item: ProductDto;
};

export function ProductRow({ item }: ProductRowProps) {
  const { mutateAsync: deleteProduct, isPending: isDeleting } =
    useDeleteProduct();
  const { mutate: finishProduct } = useFinishProduct();

  const handleFinish = () => finishProduct(item.id);
  const handleDelete = async () => {
    try {
      await deleteProduct(item.id);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <li className={rowClassName}>
      <span className='min-w-0 flex-1 font-semibold [overflow-wrap:anywhere]'>
        {item.name}
      </span>
      <span className='w-24 text-right tabular-nums text-muted-foreground'>
        {item.details.amount} {item.details.units}
      </span>
      <span className='flex'>
        <Button
          variant='ghost'
          size='icon'
          className='text-muted-foreground'
          title={PANTRY_LABELS.markAsFinished}
          aria-label={PANTRY_LABELS.markAsFinishedAria(item.name)}
          onClick={handleFinish}
        >
          <CircleCheck className='size-5' />
        </Button>
        <ProductDialog
          trigger={
            <Button
              variant='ghost'
              size='icon'
              className='text-muted-foreground'
              title={PANTRY_LABELS.edit}
              aria-label={PANTRY_LABELS.editAria(item.name)}
            >
              <Pencil className='size-[18px]' />
            </Button>
          }
          product={item}
        />
        <AppDialog
          trigger={
            <Button
              variant='ghost'
              size='icon'
              className='text-muted-foreground'
              title={PANTRY_LABELS.delete}
              aria-label={PANTRY_LABELS.deleteAria(item.name)}
            >
              <Trash2 className='size-[18px]' />
            </Button>
          }
          title={PANTRY_LABELS.deleteTitle(item.name)}
          description={PANTRY_LABELS.deleteDescription}
          actionLabel={PANTRY_LABELS.delete}
          actionVariant='destructive'
          actionDisabled={isDeleting}
          onSubmit={handleDelete}
        />
      </span>
    </li>
  );
}
