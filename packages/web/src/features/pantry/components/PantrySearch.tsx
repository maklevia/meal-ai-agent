import { Search } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { Input } from 'src/components/ui/input';

type PantrySearchProps = {
  value: string;
  onChange: (query: string) => void;
};

export function PantrySearch({ value, onChange }: PantrySearchProps) {
  return (
    <div className='relative'>
      <Search className='absolute left-3.5 top-[13px] size-5 text-muted-foreground' />
      <Input
        className='pl-11'
        placeholder='Search your pantry'
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
