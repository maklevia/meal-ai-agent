import { createFileRoute, redirect } from '@tanstack/react-router';
import z from 'zod';
import { ROUTES } from 'src/app/nav';
import { RegisterPendingScreen } from 'src/features/auth/components/RegisterPendingScreen';
import { invitationQueryOptions } from 'src/features/auth/invitation';
import { sessionQueryOptions } from 'src/features/auth/session';
import { RegisterScreen } from 'src/features/auth/RegisterScreen';
import { ApiError } from 'src/lib/api';
import { HTTP_STATUS } from 'src/lib/api/constants';

export const Route = createFileRoute('/register')({
  validateSearch: (input: Record<string, unknown>) => {
    const parsed = z
      .object({ token: z.string().uuid().optional() })
      .safeParse(input);
    return parsed.success ? parsed.data : { token: undefined };
  },
  beforeLoad: async ({ context, search }) => {
    const user = await context.queryClient.query(sessionQueryOptions);
    if (user) throw redirect({ to: ROUTES.home });

    if (!search.token) return { invitation: null };

    try {
      const invitation = await context.queryClient.query(
        invitationQueryOptions(search.token),
      );
      return { invitation };
    } catch (error) {
      if (error instanceof ApiError && error.status === HTTP_STATUS.BadRequest) {
        return { invitation: null };
      }
      throw error;
    }
  },
  pendingComponent: RegisterPendingScreen,
  component: RegisterScreen,
});
