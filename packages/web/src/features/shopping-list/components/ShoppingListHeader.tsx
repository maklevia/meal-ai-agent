import { PageHeader } from 'src/components/layout/PageHeader';

type ShoppingListHeaderOptions = {
  familyName: string;
  itemsToBuyCount: string;
};

export function ShoppingListHeader({
  familyName,
  itemsToBuyCount,
}: ShoppingListHeaderOptions) {
  const subtitle = `${itemsToBuyCount} items to buy, shared with ${familyName} family`;
  const title = 'Shopping list';
  return <PageHeader title={title} subtitle={subtitle} />;
}
