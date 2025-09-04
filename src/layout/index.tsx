import { Outlet } from '@tanstack/react-router'

import { Suspense } from 'react'
import { Loader2 } from 'lucide-react'
import { SidebarProvider } from '@/components/ui/sidebar'

const Layout = () => {
  return (
    <SidebarProvider>
      <Suspense
        fallback={
          <div className="w-full h-full flex justify-center items-center">
            <Loader2 className="h-8 w-8 animate-spin text-yellow-500 mr-2" />
            <span>Loading...</span>
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </SidebarProvider>
  )
}

export default Layout
