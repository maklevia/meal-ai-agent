import { useState, type ReactNode } from 'react';
import { Page } from 'src/components/layout/Page';
import { PantryHeader } from 'src/features/pantry/components/PantryHeader';
import { PantrySearch } from 'src/features/pantry/components/PantrySearch';
import { ProductRow } from 'src/features/pantry/components/ProductRow';
import { ProductList } from 'src/features/pantry/components/ProductList';
import { filterProducts } from 'src/features/pantry/lib/filter-products';
import type { PantryView } from 'src/features/pantry/types';
import { FinishedProductRow } from 'src/features/pantry/components/FinishedProductRow';

type PantryContentProps = {
  view: Extract<PantryView, { status: 'ready' }>;
  addAction: ReactNode;
};

export function PantryContent({ view, addAction }: PantryContentProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const onSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const productsLists = filterProducts({
    products: view.products,
    query: searchQuery,
  });

  const noMatches =
    productsLists.current.length === 0 && productsLists.finished.length === 0;

  return (
    <Page>
      <PantryHeader
        productCount={view.productCount}
        familyName={view.familyName}
        action={addAction}
      />

      <PantrySearch value={searchQuery} onChange={onSearchChange} noMatches={noMatches}/>

      {productsLists.current.length > 0 && (
        <ProductList products={productsLists.current} row={ProductRow} />
      )}

      {productsLists.finished.length > 0 && (
        <ProductList
          products={productsLists.finished}
          title='Finished products'
          row={FinishedProductRow}
        />
      )}
    </Page>
  );
}
