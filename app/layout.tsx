import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { PriceGuideEdgeButton } from '@/components/price-guide-edge-button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { Preloader } from '@/components/preloader'
import { SeoJsonLd } from '@/components/seo-json-ld'
import { WHATSAPP_LINK } from '@/lib/whatsapp'
import { SITE_NAME, SITE_URL } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Nutec Masters | Nutec & Wendy Houses in Cape Town',
  description: 'Nutec Masters builds Nutec and Wendy houses and provides plumbing, electrical, flooring, painting and paving services in Cape Town and the Western Cape. Request a quote.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nutec Masters | Nutec & Wendy Houses in Cape Town',
    description: 'Nutec Masters builds Nutec and Wendy houses and provides property improvement services in Cape Town and the Western Cape.',
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_ZA',
    type: 'website',
    images: [{ url: '/nutec/nutec cover pic.jpeg', alt: 'Nutec Masters Nutec house project' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nutec Masters | Nutec & Wendy Houses in Cape Town',
    description: 'Nutec houses, Wendy houses and property improvement services in Cape Town and the Western Cape.',
    images: [{ url: '/nutec/nutec cover pic.jpeg', alt: 'Nutec Masters Nutec house project' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  generator: 'Nutec Masters',
  icons: {
    icon: '/logos/logo.jpeg',
    apple: '/logos/logo.jpeg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-ZA">
      <body className="antialiased">
        <SeoJsonLd
          data={[
            {
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/logos/logo.jpeg`,
              telephone: '+27 75 107 9569',
              email: 'nutecmasters1@gmail.com',
              areaServed: [
                { '@type': 'City', name: 'Cape Town' },
                { '@type': 'AdministrativeArea', name: 'Western Cape' },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              name: SITE_NAME,
              url: SITE_URL,
              inLanguage: 'en-ZA',
              publisher: { '@id': `${SITE_URL}/#organization` },
            },
          ]}
        />
        <Preloader />
        {children}
        <PriceGuideEdgeButton />
        <a
          className="whatsapp-edge-button"
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Nutec Masters on WhatsApp"
        >
          <WhatsAppIcon />
        </a>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
