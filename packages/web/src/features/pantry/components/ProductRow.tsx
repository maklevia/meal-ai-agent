import type { ProductDto } from '@meal/contracts';
import { CircleCheck, Pencil, Trash2 } from 'lucide-react';
import { AppDialog } from 'src/components/dialogs/AppDialog';
import { rowClassName } from 'src/components/list/ItemList';
import { Button } from 'src/components/ui/button';
import { ProductDialog } from 'src/features/pantry/components/ProductDialog';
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
          title='Mark as finished'
          aria-label={`Mark ${item.name} as finished`}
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
              title='Edit'
              aria-label={`Edit ${item.name}`}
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
              title='Delete'
              aria-label={`Delete ${item.name}`}
            >
              <Trash2 className='size-[18px]' />
            </Button>
          }
          title={`Delete ${item.name}?`}
          description='It disappears from the pantry for everyone in your family. If you ran out, mark it as finished instead.'
          actionLabel='Delete'
          actionVariant='destructive'
          actionDisabled={isDeleting}
          onSubmit={() =>
            deleteProduct(item.id).then(
              () => true,
              () => false,
            )
          }
        />
      </span>
    </li>
  );
}
