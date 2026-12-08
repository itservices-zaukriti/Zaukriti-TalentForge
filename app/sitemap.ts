import type { MetadataRoute } from 'next'
import { routes } from '@/lib/site-data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://zaukriti.ai' },
    ...routes.map((route) => ({ url: `https://zaukriti.ai/${route}` })),
  ]
}
