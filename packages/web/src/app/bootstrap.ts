import { router } from 'src/app/router';
import { authKeys } from 'src/features/auth/constants';
import { installAuthInterceptors } from 'src/features/auth/services/auth.interceptors';
import { http } from 'src/lib/api/client';
import { queryClient } from 'src/lib/query-client';

export function bootstrap() {
  installAuthInterceptors(http, {
    onSessionExpired: () => {
      queryClient.setQueryData(authKeys.session, null);

      // don't race an in-flight initial load — its beforeLoad redirect owns that case
      if (!router.state.isLoading && router.state.location.pathname !== '/login') {
        void router.navigate({ to: '/login', replace: true });
      }
    },
  });
}
