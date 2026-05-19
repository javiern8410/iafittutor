import { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aifittutor.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/wizard', '/privacy', '/terms'],
      disallow: ['/checkout', '/generating-plan'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
