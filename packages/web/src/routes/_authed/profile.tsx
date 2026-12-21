import { createFileRoute } from '@tanstack/react-router';
import { ProfileScreen } from 'src/features/profile/ProfileScreen';

export const Route = createFileRoute('/_authed/profile')({
  component: ProfileScreen,
});
