import { MetadataRoute } from 'next';
import { fetchAPI } from '@/lib/api';

export const revalidate = 86400; // Revalidate sitemap at most once per day (86400 seconds)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.mandhanapharma.in';
  if (baseUrl.includes('localhost')) {
    baseUrl = 'https://www.mandhanapharma.in';
  }

  // 1. Static Pages
  const staticPaths = [
    '',
    '/about',
    '/products',
    '/products?scope=domestic',
    '/products?scope=international',
    '/certifications',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  try {
    // 2. Fetch all published products
    const { products = [] } = await fetchAPI<{ products: any[] }>('/products?limit=5000') || {};

    const productPaths = products.map((prod: any) => ({
      url: `${baseUrl}/medicine/${prod.slug}`,
      lastModified: prod.updatedAt ? new Date(prod.updatedAt) : new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    }));

    // 3. Fetch all active categories
    const categories = await fetchAPI<any[]>('/categories') || [];
    const categoryPaths = categories.map((cat: any) => ({
      url: `${baseUrl}/category/${cat.slug}`,
      lastModified: cat.updatedAt ? new Date(cat.updatedAt) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

    // 4. Fetch all unique manufacturers from the products list
    const manufacturers = Array.from(
      new Set(products.map((p: any) => p.manufacturer).filter(Boolean))
    );
    const manufacturerPaths = manufacturers.map((mfg: any) => {
      const slug = mfg.toLowerCase().replace(/\s+/g, '-');
      return {
        url: `${baseUrl}/manufacturer/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      };
    });

    return [...staticPaths, ...productPaths, ...categoryPaths, ...manufacturerPaths];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return staticPaths;
  }
}
