import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchAPI } from '@/lib/api';
import { Award } from 'lucide-react';
import type { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';

export const revalidate = 3600; // Cache pages for 1 hour

interface ManufacturerPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Simple helper to unslugify manufacturer names (e.g. sun-pharma -> Sun Pharma)
function parseManufacturerName(slug: string): string {
  return slug
    .split('-')
    .map(word => {
      if (word.toLowerCase() === 'pharma') return 'Pharma';
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export async function generateMetadata({ params }: ManufacturerPageProps): Promise<Metadata> {
  const { slug } = await params;
  const manufacturerName = parseManufacturerName(slug);

  return {
    title: `${manufacturerName} Products Wholesale Supplier | Mandhana Pharma`,
    description: `Procure wholesale and export-ready pharmaceutical formulations manufactured by ${manufacturerName}. Full dossier clearance and compliance validation.`,
    alternates: {
      canonical: `/manufacturer/${slug}`,
    },
  };
}

export default async function ManufacturerPage({ params }: ManufacturerPageProps) {
  const { slug } = await params;
  const manufacturerName = parseManufacturerName(slug);
  
  const { products = [] } = await fetchAPI<{ products: any[] }>(
    `/products?manufacturer=${encodeURIComponent(manufacturerName)}&limit=1000&sort=name:asc`
  ) || {};

  // If no products match, we return notFound to prevent infinite empty manufacturer pages from being crawled
  if (products.length === 0) {
    notFound();
  }


  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900/10">
      {/* Header */}
      <section className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <div className="text-xs text-teal-400 font-semibold uppercase tracking-wider flex items-center gap-1">
              <Award className="h-4 w-4" /> Partner Manufacturer
            </div>
            <h1 className="text-3xl font-extrabold capitalize">{manufacturerName} Catalog</h1>
            <p className="text-slate-400 text-xs sm:text-sm">
              Displaying {products.length} formulations manufactured by {manufacturerName}.
            </p>
          </div>

          {/* Breadcrumbs */}
          <div className="text-xs text-slate-400 font-medium">
            <Link href="/" className="hover:underline hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:underline hover:text-white">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-teal-400 capitalize">{manufacturerName}</span>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product: any) => (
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
      </section>
    </div>
  );
}
