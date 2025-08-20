import { createFileRoute } from '@tanstack/react-router'
import Geospatials from '@/features/geospatials'

export const Route = createFileRoute('/_authenticated/geospatial/')({
  component: Geospatials,
})
