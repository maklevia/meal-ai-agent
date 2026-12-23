import type { ProductDto } from '@meal/contracts';
import { CircleCheck, Pencil, Trash2 } from 'lucide-react';
import { Button } from 'src/components/ui/button';

type ProductRowProps = {
  product: ProductDto;
};

export function ProductRow({ product }: ProductRowProps) {
  return (
    <li className='flex min-h-[60px] items-center gap-3.5 border-t border-border px-2.5 py-2 pl-[18px] first:border-t-0'>
      <span className='min-w-0 flex-1 font-semibold [overflow-wrap:anywhere]'>
        {product.name}
      </span>
      <span className='w-24 text-right tabular-nums text-muted-foreground'>
        {product.details.amount} {product.details.units}
      </span>
      <span className='flex'>
        <Button
          variant='ghost'
          size='icon'
          className='text-muted-foreground'
          title='Mark as finished'
          aria-label={`Mark ${product.name} as finished`}
        >
          <CircleCheck className='size-5' />
        </Button>
        <Button
          variant='ghost'
          size='icon'
          className='text-muted-foreground'
          title='Edit'
          aria-label={`Edit ${product.name}`}
        >
          <Pencil className='size-[18px]' />
        </Button>
        <Button
          variant='ghost'
          size='icon'
          className='text-muted-foreground'
          title='Delete'
          aria-label={`Delete ${product.name}`}
        >
          <Trash2 className='size-[18px]' />
        </Button>
      </span>
    </li>
  );
}
