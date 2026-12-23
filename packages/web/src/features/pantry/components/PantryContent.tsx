import { useState, type ReactNode } from 'react';
import { Page } from 'src/components/layout/Page';
import { PantryHeader } from 'src/features/pantry/components/PantryHeader';
import { PantrySearch } from 'src/features/pantry/components/PantrySearch';
import { filterProducts } from 'src/features/pantry/lib/filter-products';
import type { PantryView } from 'src/features/pantry/types';

type PantryContentProps = {
  view: Extract<PantryView, { status: 'ready' }>;
  addAction: ReactNode;
};

export function PantryContent({ view, addAction }: PantryContentProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const onSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const productsLists = filterProducts({products: view.products, query: searchQuery});

  return (
    <Page>
      <PantryHeader
        productCount={view.productCount}
        familyName={view.familyName}
        action={addAction}
      />

      <PantrySearch value={searchQuery} onChange={onSearchChange} />
    </Page>
  );
}
