import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  let baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.mandhanapharma.in';
  if (baseUrl.includes('localhost')) {
    baseUrl = 'https://www.mandhanapharma.in';
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/*.json$',
        '/_next/',
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
