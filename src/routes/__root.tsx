import AppProviders from '@/providers/AppProviders'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createRootRoute, Outlet, ErrorComponent } from '@tanstack/react-router'
const enableTanstackRouterDevtools = import.meta.env.DEV

export const Route = createRootRoute({
  component: () => (
    <AppProviders>
      <Outlet />
      <ReactQueryDevtools initialIsOpen={false} />
    </AppProviders>
  ),
  errorComponent: ({ error }) => {
    // Fallback other error
    return <ErrorComponent error={error} />
  },
})
