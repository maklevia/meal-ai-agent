import type { ReactNode } from 'react';
import { Page } from 'src/components/layout/Page';
import { PantryHeader } from 'src/features/pantry/components/PantryHeader';
import type { PantryView } from 'src/features/pantry/types';

type PantryContentProps = {
  view: Extract<PantryView, { status: 'ready' }>;
  addAction: ReactNode;
};

export function PantryContent({ view, addAction }: PantryContentProps) {
  return (
    <Page>
      <PantryHeader
        productCount={view.productCount}
        familyName={view.familyName}
        action={addAction}
      />
    </Page>
  );
}
