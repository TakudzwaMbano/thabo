import { ServiceDetailPage } from '@/components/service-detail-page'
import { createPageMetadata } from '@/lib/seo'
import { servicePages } from '@/lib/service-pages'

export const metadata = createPageMetadata({
  title: 'Electrical Services in Cape Town | Nutec Masters',
  description: 'Nutec Masters provides electrical wiring, installations and safety inspections for properties in Cape Town and the Western Cape.',
  path: '/electrical',
})

export default function ElectricalPage() {
  return <ServiceDetailPage service={servicePages.electrical} />
}
