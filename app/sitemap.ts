import type { MetadataRoute } from 'next'
import { API_BASE_URL, SITE_URL } from '@/constants/app'

type SitemapProduct = {
  id: string
  updatedAt: string
}

async function fetchProductEntries(): Promise<SitemapProduct[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/gcoin/products`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    const body: { data: SitemapProduct[] } = await res.json()
    return body.data
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await fetchProductEntries()

  return [
    {
      url: SITE_URL,
      changeFrequency: 'daily',
      priority: 1,
    },
    ...products.map((product) => ({
      url: `${SITE_URL}/products/${product.id}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
  ]
}
