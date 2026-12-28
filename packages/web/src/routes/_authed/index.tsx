import { createFileRoute, redirect } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';

export const Route = createFileRoute('/_authed/')({
  beforeLoad: () => {
    throw redirect({ to: ROUTES.chat });
  },
});
