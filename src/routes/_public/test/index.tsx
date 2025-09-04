import CVAssistant from '@/pages/test/index'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/test/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CVAssistant />
}
