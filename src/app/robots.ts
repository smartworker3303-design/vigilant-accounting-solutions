import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin-panel/', '/api/', '/blogs/edit/', '/blogs/new'],
    },
    sitemap: 'https://vasbpo.net/sitemap.xml',
  }
}
