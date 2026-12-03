import type { Metadata } from 'next'

export const SITE_URL = 'https://www.nutecmasters.co.za'
export const SITE_NAME = 'Nutec Masters'
export const SOCIAL_IMAGE = '/nutec/nutec cover pic.jpeg'

type PageMetadataInput = {
  title: string
  description: string
  path: string
}

export function createPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_ZA',
      type: 'website',
      images: [{ url: SOCIAL_IMAGE, alt: 'Nutec Masters Nutec house project' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: SOCIAL_IMAGE, alt: 'Nutec Masters Nutec house project' }],
    },
  }
}
