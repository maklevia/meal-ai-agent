import { createFileRoute } from '@tanstack/react-router';
import { HomeScreen } from 'src/features/home/HomeScreen';

export const Route = createFileRoute('/_authed/')({
  component: () => <HomeScreen />,
});
