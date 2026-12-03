import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/account/', '/admin/', '/api/', '/auth/', '/dashboard/', '/login/', '/private/', '/register/', '/sign-in/', '/sign-up/', '/signup/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
