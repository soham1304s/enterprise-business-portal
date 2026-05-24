import { MetadataRoute } from 'next';
import api from '@/services/api';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://business-services-portal.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static Routes
  const staticRoutes = [
    '',
    '/about',
    '/contact',
    '/pricing',
    '/careers',
    '/blog',
    '/services/hr',
    '/services/marketing',
    '/services/finance',
    '/services/crm',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic Blog Posts
  let dynamicBlogRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await api.get('/blog');
    const posts = res.data;
    
    dynamicBlogRoutes = posts.map((post: any) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Failed to fetch blog posts for sitemap', error);
  }

  return [...staticRoutes, ...dynamicBlogRoutes];
}
