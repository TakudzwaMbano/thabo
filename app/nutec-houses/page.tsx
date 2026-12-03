import { ServiceDetailPage } from '@/components/service-detail-page'
import { createPageMetadata } from '@/lib/seo'
import { servicePages } from '@/lib/service-pages'

export const metadata = createPageMetadata({
  title: 'Nutec Houses in Cape Town | Nutec Masters',
  description: 'Explore custom Nutec board houses in Cape Town and the Western Cape. Nutec Masters builds durable, weather-resistant spaces tailored to your project.',
  path: '/nutec-houses',
})

export default function NutecHousesPage() {
  return <ServiceDetailPage service={servicePages['nutec-houses']} />
}
