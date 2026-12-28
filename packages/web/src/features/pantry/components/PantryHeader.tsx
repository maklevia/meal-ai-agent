import type { ReactNode } from 'react';
import { PageHeader } from 'src/components/layout/PageHeader';
import { pluralize } from 'src/lib/format';

type PantryHeaderProps = {
  productCount: number;
  familyName: string;
  action: ReactNode;
};

export function PantryHeader({
  productCount,
  familyName,
  action,
}: PantryHeaderProps) {
  return (
    <PageHeader
      title='Pantry'
      subtitle={`${pluralize(productCount, 'product')}, shared with ${familyName} family.`}
      action={action}
    />
  );
}
