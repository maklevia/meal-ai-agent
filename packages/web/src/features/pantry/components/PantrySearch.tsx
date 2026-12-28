import { Plus, Search, X } from 'lucide-react';
import type { ChangeEvent } from 'react';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { ProductDialog } from 'src/features/pantry/components/ProductDialog';
import { PANTRY_LABELS } from 'src/features/pantry/constants';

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
  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) =>
    onChange(event.target.value);
  const handleClear = () => onChange('');

  return (
    <>
      <div className='relative'>
        <Search className='absolute left-3.5 top-[13px] size-5 text-muted-foreground' />
        <Input
          type='search'
          aria-label={PANTRY_LABELS.search}
          className='pl-11 pr-[50px]'
          placeholder={PANTRY_LABELS.search}
          value={value}
          onChange={handleQueryChange}
        />
        {value && (
          <button
            type='button'
            className='absolute right-px top-px grid size-11 place-items-center rounded-xl bg-transparent text-muted-foreground'
            title={PANTRY_LABELS.clearSearch}
            aria-label={PANTRY_LABELS.clearSearch}
            onClick={handleClear}
          >
            <X className='size-4' />
          </button>
        )}
      </div>

      {noMatches && (
        <div className='flex flex-col items-center justify-center gap-3.5 p-6 text-center'>
          <h2>{PANTRY_LABELS.noMatchesTitle(value)}</h2>
          <ProductDialog
            trigger={
              <Button variant='outline'>
                <Plus className='size-4' />
                {PANTRY_LABELS.addMatch(value)}
              </Button>
            }
            initialName={value.charAt(0).toUpperCase() + value.slice(1)}
          />
        </div>
      )}
    </>
  );
}
