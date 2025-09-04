import { createFileRoute } from '@tanstack/react-router'
import CVAssistant from '../pages/test'

export const Route = createFileRoute('/')({
  component: () => <CVAssistant />,
})
