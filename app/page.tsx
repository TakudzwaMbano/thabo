import { GreenbuildHome } from '@/components/greenbuild-home'
import { SeoJsonLd } from '@/components/seo-json-ld'
import { SITE_NAME, SITE_URL } from '@/lib/seo'

export default function Page() {
  return (
    <>
      <SeoJsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${SITE_URL}/#webpage`,
          name: `${SITE_NAME} | Nutec & Wendy Houses in Cape Town`,
          description: 'Nutec and Wendy houses, plumbing, electrical, flooring, painting and paving services in Cape Town and the Western Cape.',
          url: SITE_URL,
          inLanguage: 'en-ZA',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` },
        }}
      />
      <GreenbuildHome />
    </>
  )
}
