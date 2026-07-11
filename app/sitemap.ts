import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/constants/app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: 'daily',
      priority: 1,
    },
  ]
}
