import { Page } from 'src/components/layout/Page';
import { PantryHeader } from 'src/features/pantry/components/PantryHeader';
import type { PantryView } from 'src/features/pantry/types';

type PantryContentProps = {
  view: Extract<PantryView, { status: 'ready' }>;
};

export function PantryContent({ view }: PantryContentProps) {
  return (
    <Page>
      <PantryHeader
        productCount={view.productCount}
        familyName={view.familyName}
        action={<></>}
      />
    </Page>
  );
}
