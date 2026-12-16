import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import type { RouterContext } from 'src/app/router';

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => <Outlet />,
});
