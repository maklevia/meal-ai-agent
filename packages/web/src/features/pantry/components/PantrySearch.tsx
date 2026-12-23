import { Plus, Search, X } from 'lucide-react';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { ProductDialog } from 'src/features/pantry/components/ProductDialog';

type PantrySearchProps = {
  value: string;
  onChange: (query: string) => void;
  noMatches: boolean;
};

export function PantrySearch({
  value,
  onChange,
  noMatches,
}: PantrySearchProps) {
  return (
    <>
      <div className='relative'>
        <Search className='absolute left-3.5 top-[13px] size-5 text-muted-foreground' />
        <Input
          type='search'
          aria-label='Search pantry'
          className='pl-11 pr-[50px]'
          placeholder='Search pantry'
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button
            type='button'
            className='absolute right-px top-px grid size-11 place-items-center rounded-xl bg-transparent text-muted-foreground'
            title='Clear search'
            aria-label='Clear search'
            onClick={() => onChange('')}
          >
            <X className='size-4' />
          </button>
        )}
      </div>

      {noMatches && (
        <div className='flex flex-col items-center justify-center gap-3.5 p-6 text-center'>
          <h2>No “{value}” in your pantry</h2>
          <ProductDialog
            trigger={
              <Button variant='outline'>
                <Plus className='size-4' />
                Add “{value}”
              </Button>
            }
            initialName={value.charAt(0).toUpperCase() + value.slice(1)}
          />
        </div>
      )}
    </>
  );
}
