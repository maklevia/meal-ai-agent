import { createFileRoute } from '@tanstack/react-router';
import { PantryScreen } from 'src/features/pantry/PantryScreen';

export const Route = createFileRoute('/_authed/pantry')({
  component: PantryScreen,
});
