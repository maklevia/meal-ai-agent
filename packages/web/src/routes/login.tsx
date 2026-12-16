import { createFileRoute, redirect } from '@tanstack/react-router';
import { authKeys } from 'src/features/auth/constants';

export const Route = createFileRoute('/login')({
  beforeLoad: ({ context }) => {
    if (context.queryClient.getQueryData(authKeys.session)) {
      throw redirect({ to: '/' });
    }
  },
});
