import { ServiceDetailPage } from '@/components/service-detail-page'
import { createPageMetadata } from '@/lib/seo'
import { servicePages } from '@/lib/service-pages'

export const metadata = createPageMetadata({
  title: 'Wendy Houses in Cape Town | Nutec Masters',
  description: 'Choose a custom Wendy house for extra living space, a home office or garden room. View starting prices and request a quote from Nutec Masters.',
  path: '/wendy-houses',
})

export default function WendyHousesPage() {
  return <ServiceDetailPage service={servicePages['wendy-houses']} />
}
