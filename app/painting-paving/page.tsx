import { ServiceDetailPage } from '@/components/service-detail-page'
import { createPageMetadata } from '@/lib/seo'
import { servicePages } from '@/lib/service-pages'

export const metadata = createPageMetadata({
  title: 'Painting & Paving in Cape Town | Nutec Masters',
  description: 'Find painting services and driveway paving from Nutec Masters in Cape Town and the Western Cape. Contact us to discuss your outdoor project.',
  path: '/painting-paving',
})

export default function PaintingPavingPage() {
  return <ServiceDetailPage service={servicePages['painting-paving']} />
}
