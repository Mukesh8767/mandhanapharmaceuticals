import React from 'react';
import Link from 'next/link';
import { fetchAPI } from '@/lib/api';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pharmaceutical Products Catalog | Mandhana Pharmaceuticals Nagpur',
  description: 'Browse our complete catalog of pharmaceutical formulations. We distribute WHO-GMP compliant tablets, capsules, injections, syrups, ointments, and drops globally.',
  alternates: { canonical: '/products' },
};

import { X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    scope?: string;
    category?: string;
    type?: string;
    page?: string;
  }>;
}

const PRODUCT_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'tablet', label: 'Tablets' },
  { value: 'capsule', label: 'Capsules' },
  { value: 'injection', label: 'Injections' },
  { value: 'syrup', label: 'Syrups' },
  { value: 'cream', label: 'Creams' },
  { value: 'drops', label: 'Drops' },
  { value: 'sachet', label: 'Sachets' },
];

import ProductFilters from './ProductFilters';

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || '';
  const scope = params.scope || '';
  const categorySlug = params.category || '';
  const productType = params.type || '';
  const page = parseInt(params.page || '1', 10);
  const limit = 24;

  const categoriesList = await fetchAPI<any[]>('/categories') || [];

  let categoryId = '';
  if (categorySlug) {
    const cat = categoriesList.find((c: any) => c.slug === categorySlug);
    if (cat) categoryId = cat._id;
  }

  const queryParams = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    sort: 'name:asc',
  });
  if (search) queryParams.set('search', search);
  if (scope) queryParams.set('scope', scope);
  if (productType) queryParams.set('productType', productType);
  if (categoryId) queryParams.set('category', categoryId);

  const skip = (page - 1) * limit;
  let products = [];
  let totalProducts = 0;

  try {
    const res = await fetchAPI<{ products: any[]; total: number }>(
      `/products?${queryParams.toString()}`
    ) || {};
    const allProducts = res.products || [];
    
    if (scope) {
      const targetScope = scope.toLowerCase();
      products = allProducts.filter((product: any) => {
        const prodScope = (product.scope || '').toLowerCase();
        if (targetScope === 'domestic') {
          return prodScope === 'domestic' || prodScope === 'both';
        } else if (targetScope === 'international') {
          return prodScope === 'international' || prodScope === 'both';
        }
        return prodScope === targetScope;
      });
      totalProducts = products.length;
    } else {
      products = allProducts;
      totalProducts = res.total || 0;
    }
  } catch (error) {
    console.error('Error fetching products from API filter:', error);
  }

  const totalPages = Math.ceil(totalProducts / limit);

  const createLink = (overrides: Record<string, string>) => {
    const p = new URLSearchParams();
    if (search) p.set('search', search);
    if (scope) p.set('scope', scope);
    if (categorySlug) p.set('category', categorySlug);
    if (productType) p.set('type', productType);
    p.set('page', '1');
    Object.entries(overrides).forEach(([k, v]) => v ? p.set(k, v) : p.delete(k));
    return `/products?${p.toString()}`;
  };

  const hasFilters = !!(search || scope || categorySlug || productType);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-4">
            <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-700">Products</span>
            {scope && <><span>/</span><span className="capitalize text-teal-600 font-semibold">{scope}</span></>}
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 capitalize">
                {scope === 'domestic' ? 'Domestic Products' : scope === 'international' ? 'International Exports' : 'All Pharmaceutical Products'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {totalProducts.toLocaleString()} medicines available
                {search && <span> for &ldquo;<strong>{search}</strong>&rdquo;</span>}
              </p>
            </div>
            {hasFilters && (
              <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-colors">
                <X className="h-3.5 w-3.5" /> Clear Filters
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Interactive Filters Bar */}
        <ProductFilters
          categories={categoriesList}
          productTypes={PRODUCT_TYPES}
          currentCategory={categorySlug}
          currentType={productType}
          currentScope={scope}
          currentSearch={search}
        />

        {/* Results info bar */}
        <div className="bg-white rounded-2xl border border-slate-200 px-5 py-3.5 shadow-sm flex justify-between items-center">
          <p className="text-sm text-slate-500">
            Showing <strong className="text-slate-900">{Math.min(skip + 1, totalProducts)}</strong>–<strong className="text-slate-900">{Math.min(skip + products.length, totalProducts)}</strong> of{' '}
            <strong className="text-slate-900">{totalProducts.toLocaleString()}</strong> results
          </p>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-sm">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No Products Found</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6">
              No medicines match your current filters. Try clearing filters or using different search terms.
            </p>
            <Link href="/products" className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl transition-colors">
              View All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(products as any[]).map((product) => (
              <ProductCard
                key={product.slug}
                slug={product.slug}
                name={product.name}
                manufacturer={product.manufacturer}
                productType={product.productType}
                composition={product.composition}
                genericName={product.genericName}
                pricing={product.pricing}
                categories={(product.categories as any[]).map((c: any) => ({ slug: c.slug, name: c.name }))}
                images={(product.images || []).map((img: any) => ({
                  url: img.url,
                  alt: img.alt || '',
                  isPrimary: img.isPrimary || false,
                }))}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 pt-4">
            {page > 1 && (
              <Link href={createLink({ page: String(page - 1) })} className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                ← Prev
              </Link>
            )}
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              let pageNum = i + 1;
              if (totalPages > 7) {
                if (page <= 4) pageNum = i + 1;
                else if (page >= totalPages - 3) pageNum = totalPages - 6 + i;
                else pageNum = page - 3 + i;
              }
              return (
                <Link
                  key={pageNum}
                  href={createLink({ page: String(pageNum) })}
                  className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors ${
                    pageNum === page
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {pageNum}
                </Link>
              );
            })}
            {page < totalPages && (
              <Link href={createLink({ page: String(page + 1) })} className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                Next →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
