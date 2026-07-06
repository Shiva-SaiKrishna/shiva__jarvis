import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/checkout/', '/cart/', '/login/', '/profile/', '/status/', '/quick-approve/', '/design-system/'],
    },
    sitemap: 'https://srinivasa-computers.com/sitemap.xml',
  };
}
