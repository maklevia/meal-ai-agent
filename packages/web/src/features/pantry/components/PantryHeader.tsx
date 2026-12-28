import type { ReactNode } from 'react';
import { PageHeader } from 'src/components/layout/PageHeader';
import { PANTRY_LABELS } from 'src/features/pantry/constants';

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
      title={PANTRY_LABELS.title}
      subtitle={PANTRY_LABELS.subtitle(productCount, familyName)}
      action={action}
    />
  );
}
