import { MetadataRoute } from 'next';
import dbConnect from '@/lib/db';
import { Product, Category, ProductStatus } from '@/lib/models';

export const revalidate = 86400; // Revalidate sitemap at most once per day (86400 seconds)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://mandhanapharma.in';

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
    await dbConnect();

    // 2. Fetch all published products
    const products = await Product.find({ status: ProductStatus.PUBLISHED }).select('slug updatedAt').lean();

    const productPaths = products.map((prod: any) => ({
      url: `${baseUrl}/medicine/${prod.slug}`,
      lastModified: prod.updatedAt ? new Date(prod.updatedAt) : new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    }));

    // 3. Fetch all active categories
    const categories = await Category.find({ isActive: true }).select('slug updatedAt').lean();
    const categoryPaths = categories.map((cat: any) => ({
      url: `${baseUrl}/category/${cat.slug}`,
      lastModified: cat.updatedAt ? new Date(cat.updatedAt) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

    // 4. Fetch all unique manufacturers
    const manufacturers = await Product.distinct('manufacturer', { status: ProductStatus.PUBLISHED });
    const manufacturerPaths = manufacturers
      .filter(Boolean)
      .map((mfg: string) => {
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
    // Return static paths if database connection fails
    return staticPaths;
  }
}
