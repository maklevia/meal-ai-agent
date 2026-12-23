import type { ProductDto } from '@meal/contracts';
import { ShoppingCart } from 'lucide-react';
import { Button } from 'src/components/ui/button';
import { formatFinishedAt } from 'src/features/pantry/lib/format-finished-at';

type FinishedProductRowProps = {
  product: ProductDto;
};

export function FinishedProductRow({ product }: FinishedProductRowProps) {
  return (
    <li className='flex min-h-[60px] items-center gap-3.5 border-t border-border px-2.5 py-2 pl-[18px] first:border-t-0'>
      <span className='min-w-0 flex-1 font-medium text-muted-foreground line-through [overflow-wrap:anywhere]'>
        {product.name}
      </span>
      {product.finishedAt && (
        <span className='text-[13px] text-muted-foreground'>
          Finished {formatFinishedAt(product.finishedAt)}
        </span>
      )}
      <Button
        variant='ghost'
        className='px-3'
        aria-label={`Add ${product.name} to shopping list`}
      >
        <ShoppingCart className='size-[18px]' />
        Buy again
      </Button>
    </li>
  );
}
