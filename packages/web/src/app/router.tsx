import { QueryClient } from '@tanstack/react-query';
import { createRouter } from '@tanstack/react-router';
import {
  RootErrorComponent,
  RootNotFoundComponent,
} from 'src/app/error-components';
import { queryClient } from 'src/lib/query-client';
import { routeTree } from 'src/routeTree.gen';

export interface RouterContext {
  queryClient: QueryClient;
}

export const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultErrorComponent: RootErrorComponent,
  defaultNotFoundComponent: RootNotFoundComponent,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
