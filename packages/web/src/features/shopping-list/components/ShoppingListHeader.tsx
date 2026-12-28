import { PageHeader } from 'src/components/layout/PageHeader';
import { SHOPPING_LIST_LABELS } from 'src/features/shopping-list/constants';

type ShoppingListHeaderProps = {
  familyName: string;
  itemsToBuyCount?: number;
};

export function ShoppingListHeader({
  familyName,
  itemsToBuyCount,
}: ShoppingListHeaderProps) {
  const subtitle =
    itemsToBuyCount === undefined
      ? SHOPPING_LIST_LABELS.subtitleEmpty(familyName)
      : SHOPPING_LIST_LABELS.subtitle(itemsToBuyCount, familyName);
  return (
    <PageHeader title={SHOPPING_LIST_LABELS.title} subtitle={subtitle} />
  );
}
