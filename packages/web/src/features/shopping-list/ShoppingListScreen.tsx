import { Page } from 'src/components/layout/Page';
import { ShoppingListHeader } from 'src/features/shopping-list/components/ShoppingListHeader';

export function ShoppingListScreen() {
  return (
    <Page>
      <ShoppingListHeader familyName='Meow' itemsToBuyCount='3' />
    </Page>
  );
}
