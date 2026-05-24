import { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://business-services-portal.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: [
        '/',
        '/blog',
        '/careers',
        '/pricing',
        '/services/*',
        '/about',
        '/contact'
      ],
      disallow: [
        '/dashboard/',
        '/dashboard/*',
        '/api/',
        '/api/*',
        '/login',
        '/register',
        '/forgot-password',
        '/reset-password'
      ],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
