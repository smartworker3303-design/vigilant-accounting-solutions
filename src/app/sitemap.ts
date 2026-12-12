import { MetadataRoute } from 'next'
import { services } from './services/data'
import { fetchPublishedBlogSitemapEntries } from '@/lib/blogs'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `https://vasbpo.net/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  const publishedBlogs = await fetchPublishedBlogSitemapEntries()
  const blogEntries: MetadataRoute.Sitemap = publishedBlogs.map((blog) => ({
    url: `https://vasbpo.net/blogs/${blog.slug}`,
    lastModified: blog.lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [
    {
      url: 'https://vasbpo.net',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://vasbpo.net/about-us',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://vasbpo.net/services',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://vasbpo.net/blogs',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: 'https://vasbpo.net/contact',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://vasbpo.net/privacy-policy',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: 'https://vasbpo.net/terms-of-service',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    ...serviceEntries,
    ...blogEntries,
  ]
}
