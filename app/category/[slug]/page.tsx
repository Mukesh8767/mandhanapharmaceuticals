import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchAPI } from '@/lib/api';
import { ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import { cache } from 'react';
import ProductCard from '@/components/ProductCard';

export const revalidate = 3600;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

const getCategoryData = cache(async (slug: string) => {
  try {
    const categoriesList = await fetchAPI<any[]>('/categories') || [];
    const category = categoriesList.find((c: any) => c.slug === slug);
    if (!category) return null;

    const { products = [] } = await fetchAPI<{ products: any[] }>(
      `/products?category=${category._id}&limit=1000`
    ) || {};

    return { category, products };
  } catch (error) {
    console.error('Error fetching category page data:', error);
    return null;
  }
});

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCategoryData(slug);
  if (!data) return { title: 'Category Not Found' };
  const { category } = data;

  return {
    title: `${category.name} – Medicines Wholesale Supplier`,
    description: category.description || `Browse wholesale ${category.name} pharmaceutical formulations. WHO-GMP certified supply for domestic & export markets.`,
    alternates: { canonical: `/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const data = await getCategoryData(slug);
  if (!data) notFound();
  const { category, products } = data;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-4 flex-wrap">
            <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-teal-600 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-slate-700 font-semibold capitalize">{category.name}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 capitalize">{category.name}</h1>
          <p className="text-sm text-slate-500 mt-1">{products.length} medicines available in this category</p>
          {category.description && (
            <p className="text-sm text-slate-600 mt-3 max-w-2xl leading-relaxed">{category.description}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {products.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-sm">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No Medicines Listed Yet</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6">
              There are no published medicines in the {category.name} category right now.
            </p>
            <Link href="/products" className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl transition-colors">
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                slug={product.slug}
                name={product.name}
                manufacturer={product.manufacturer}
                productType={product.productType}
                composition={product.composition}
                genericName={product.genericName}
                pricing={product.pricing}
                categories={(product.categories || []).map((c: any) => ({ slug: c.slug, name: c.name }))}
                images={(product.images || []).map((img: any) => ({
                  url: img.url,
                  alt: img.alt || '',
                  isPrimary: img.isPrimary || false,
                }))}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
