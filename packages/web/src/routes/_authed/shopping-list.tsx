import { createFileRoute } from '@tanstack/react-router';
import { ShoppingListScreen } from 'src/features/shopping-list/ShoppingListScreen';

export const Route = createFileRoute('/_authed/shopping-list')({
  component: ShoppingListScreen,
});
