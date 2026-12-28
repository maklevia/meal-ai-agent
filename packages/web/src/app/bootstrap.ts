import { ROUTES } from 'src/app/nav';
import { router } from 'src/app/router';
import { authKeys } from 'src/features/auth/constants';
import { installAuthInterceptors } from 'src/features/auth/services/auth.interceptors';
import { http } from 'src/lib/api/client';
import { queryClient } from 'src/lib/query-client';

export function bootstrap() {
  installAuthInterceptors(http, {
    onSessionExpired: () => {
      queryClient.setQueryData(authKeys.session, null);

      if (
        !router.state.isLoading &&
        router.state.location.pathname !== ROUTES.login
      ) {
        void router.navigate({ to: ROUTES.login, replace: true });
      }
    },
  });
}
