import { ServiceDetailPage } from '@/components/service-detail-page'
import { createPageMetadata } from '@/lib/seo'
import { servicePages } from '@/lib/service-pages'

export const metadata = createPageMetadata({
  title: 'Flooring Services in Cape Town | Nutec Masters',
  description: 'Get tile or hardwood flooring installed by Nutec Masters in Cape Town and the Western Cape. Discuss your flooring project and request a quote.',
  path: '/flooring',
})

export default function FlooringPage() {
  return <ServiceDetailPage service={servicePages.flooring} />
}
