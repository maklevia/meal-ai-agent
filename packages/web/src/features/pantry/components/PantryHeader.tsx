import type { ReactNode } from 'react';
import { PageHeader } from 'src/components/layout/PageHeader';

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
      subtitle={`${productCount} products, shared with ${familyName} family.`}
      action={action}
    />
  );
}
