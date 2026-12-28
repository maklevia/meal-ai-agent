import { useState, type ReactNode } from 'react';
import { Page } from 'src/components/layout/Page';
import { ItemList } from 'src/components/list/ItemList';
import { FinishedProductRow } from 'src/features/pantry/components/FinishedProductRow';
import { PantryHeader } from 'src/features/pantry/components/PantryHeader';
import { PantrySearch } from 'src/features/pantry/components/PantrySearch';
import { ProductRow } from 'src/features/pantry/components/ProductRow';
import { filterProducts } from 'src/features/pantry/lib/filter-products';
import type { PantryView } from 'src/features/pantry/types';

type PantryContentProps = {
  view: Extract<PantryView, { status: 'ready' }>;
  addAction: ReactNode;
};

export function PantryContent({ view, addAction }: PantryContentProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const lists = filterProducts({ products: view.products, query: searchQuery });
  const noMatches =
    lists.current.length === 0 && lists.finished.length === 0;

  return (
    <Page>
      <PantryHeader
        productCount={view.productCount}
        familyName={view.familyName}
        action={addAction}
      />

      <PantrySearch
        value={searchQuery}
        onChange={setSearchQuery}
        noMatches={noMatches}
      />

      {lists.current.length > 0 && (
        <ItemList items={lists.current} row={ProductRow} />
      )}

      {lists.finished.length > 0 && (
        <ItemList title='Finished' items={lists.finished} row={FinishedProductRow} />
      )}
    </Page>
  );
}
