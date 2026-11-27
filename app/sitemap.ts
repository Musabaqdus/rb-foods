import { RB_PRODUCTS } from '../data/products';
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rbfoods.com.pk';
  const lastModified = new Date();

  return [
    ...RB_PRODUCTS.map(p => ({ url: `${baseUrl}/products/${p.id}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${baseUrl}/buying-guide`, changeFrequency: 'monthly' as const, priority: 0.7 },
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/purees`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/facility`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/quality`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/packaging`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.80,
    },
    {
      url: `${baseUrl}/harvest`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.80,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/rfq`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.90,
    },
  ];
}
