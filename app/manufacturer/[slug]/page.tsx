import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import dbConnect from '@/lib/db';
import { Product, ProductStatus } from '@/lib/models';
import { Award } from 'lucide-react';
import type { Metadata } from 'next';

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
  
  await dbConnect();

  // Create a regex to match manufacturer name flexibly (e.g. 'Sun Pharma' or 'sun-pharma')
  const manufacturerRegex = new RegExp(`^${manufacturerName.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}$`, 'i');

  // Query products matching this manufacturer
  const products = await Product.find({
    status: ProductStatus.PUBLISHED,
    manufacturer: { $regex: manufacturerRegex },
  }).sort({ name: 1 });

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
          {products.map((product) => {
            const primaryImage = product.images.find(img => img.isPrimary)?.url || product.images[0]?.url || '/placeholder-medicine.png';
            const composition = product.composition || 'Generic Formulation';

            return (
              <div
                key={product.slug}
                className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-teal-500/30 transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-4 space-y-3.5">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[9px] font-bold text-teal-850 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded uppercase tracking-wide">
                      {product.manufacturer}
                    </span>
                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wide">
                      {product.productType}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-slate-950 dark:text-white text-base group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors line-clamp-1">
                    <Link href={`/medicine/${product.slug}`}>
                      {product.name}
                    </Link>
                  </h3>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 font-medium">
                    {composition}
                  </p>
                </div>

                {/* View Details CTAs */}
                <div className="p-4 bg-slate-50/50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800/50 flex gap-2">
                  <Link
                    href={`/medicine/${product.slug}`}
                    className="flex-1 text-center bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 active:scale-95 text-xs font-bold py-2 rounded-xl transition-all dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
                  >
                    Details
                  </Link>
                  <Link
                    href={`/contact?inquiry=${product.slug}`}
                    className="flex-1 text-center bg-teal-800 text-white hover:bg-teal-700 active:scale-95 text-xs font-bold py-2 rounded-xl transition-all dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    Inquire
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
