import { createFileRoute, redirect } from '@tanstack/react-router';
import { RegisterPendingScreen } from 'src/features/auth/components/RegisterPendingScreen';
import { sessionQueryOptions } from 'src/features/auth/session';
import { RegisterScreen } from 'src/features/auth/RegisterScreen';
import { authApi } from 'src/features/auth/services/auth.api';
import { ApiError } from 'src/lib/api';
import z from 'zod';

export const Route = createFileRoute('/register')({
  validateSearch: (input: Record<string, unknown>) => {
    const parsed = z
      .object({ token: z.string().uuid().optional() })
      .safeParse(input);
    return parsed.success ? parsed.data : { token: undefined };
  },
  beforeLoad: async ({ context, search }) => {
    const user = await context.queryClient.query(sessionQueryOptions);
    if (user) throw redirect({ to: '/' });

    if (!search.token) return { invitation: null };

    try {
      const invitation = await authApi.validateInvitation(search.token);
      return { invitation };
    } catch (error) {
      if (error instanceof ApiError && error.status === 400) {
        return { invitation: null };
      }
      throw error;
    }
  },
  pendingComponent: RegisterPendingScreen,
  component: RegisterScreen,
});
