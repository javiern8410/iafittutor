import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/wizard', '/privacy', '/terms'],
      disallow: ['/checkout', '/generating-plan'],
    },
    sitemap: 'https://www.aifittutor.com/sitemap.xml',
  }
}
