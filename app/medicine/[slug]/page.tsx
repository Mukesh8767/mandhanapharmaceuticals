import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchAPI } from '@/lib/api';
import {
  Shield, FileText, ChevronRight, MessageSquare,
  Layers, FileSignature, HeartPulse, Activity, Package,
  Microscope, Tag
} from 'lucide-react';
import type { Metadata } from 'next';
import ImageCarousel from './ImageCarousel';
import { cache } from 'react';

export const revalidate = 600;

const formatPrice = (amount: number, currency: string = 'INR') => {
  const symbol = currency === 'INR' ? '₹' : (currency === 'USD' ? '$' : currency + ' ');
  return `${symbol}${amount.toLocaleString('en-IN')}`;
};

interface MedicinePageProps {
  params: Promise<{ slug: string }>;
}

const getProductData = cache(async (slug: string) => {
  try {
    return await fetchAPI<any>(`/products/${slug}`);
  } catch (error) {
    console.error('Error fetching product data:', error);
    return null;
  }
});

export async function generateMetadata({ params }: MedicinePageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductData(slug);
  if (!product) return { title: 'Medicine Not Found' };

  const title = `${product.name}${product.composition ? ` (${product.composition})` : ''} – Wholesale Supplier`;
  const description = product.seo?.metaDescription
    || `Buy ${product.name} in bulk. Manufactured by ${product.manufacturer || 'certified partner'}. ${product.composition || ''}. Wholesale supply available for domestic & export.`;
  const keywords = product.seo?.keywords
    || [product.name, product.composition, product.genericName, product.brandName, product.manufacturer].filter(Boolean) as string[];

  return {
    title,
    description,
    keywords,
    alternates: { canonical: `/medicine/${slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `/medicine/${slug}`,
      images: (product.images || []).map((img: any) => ({ url: img.url, alt: img.alt || product.name })),
    },
  };
}

export default async function MedicinePage({ params }: MedicinePageProps) {
  const { slug } = await params;
  const product = await getProductData(slug);

  if (!product) notFound();

  const images = (product.images || []).map((img: any) => ({
    url: img.url,
    alt: img.alt || '',
    isPrimary: !!img.isPrimary,
  }));

  const categoriesList = product.categories || [];
  const tagsList = product.tags || [];

  const productSchema = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    image: (product.images || []).map((i: any) => i.url),
    description: product.description || `${product.name} pharmaceutical formulation`,
    sku: product.slug,
    brand: { '@type': 'Brand', name: product.brandName || product.name },
    category: categoriesList.map((c: any) => c.name).join(', '),
    manufacturer: product.manufacturer,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: product.pricing?.currency || 'INR',
      lowPrice: product.pricing?.salePrice || 0,
      highPrice: product.pricing?.mrp || 0,
    },
  };

  const specRows = [
    { label: 'Brand Name', value: product.brandName },
    { label: 'Generic Name', value: product.genericName },
    { label: 'Manufacturer', value: product.manufacturer, isLink: product.manufacturer ? `/manufacturer/${product.manufacturer.toLowerCase().replace(/\s+/g, '-')}` : null },
    { label: 'Composition', value: product.composition },
    { label: 'Strength', value: product.strength },
    { label: 'Dosage Form', value: product.dosageForm },
    { label: 'Product Type', value: product.productType },
    { label: 'Packaging Size', value: product.packaging?.size },
    { label: 'Therapeutic Area', value: product.treatment },
    { label: 'Country of Origin', value: product.countryOfOrigin },
    { label: 'Prescription', value: product.prescriptionRequired ? 'Required (Rx)' : 'Not Required (OTC)' },
    { label: 'Market Scope', value: product.scope ? product.scope.charAt(0).toUpperCase() + product.scope.slice(1) : null },
  ].filter(({ value }) => value);

  return (
    <div className="min-h-screen bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-slate-400 font-medium flex-wrap">
          <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link href="/products" className="hover:text-teal-600 transition-colors">Products</Link>
          {categoriesList[0] && (
            <>
              <ChevronRight className="h-3 w-3 shrink-0" />
              <Link href={`/category/${categoriesList[0].slug}`} className="hover:text-teal-600 transition-colors capitalize">
                {categoriesList[0].name}
              </Link>
            </>
          )}
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="text-slate-700 font-semibold truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* LEFT: Image + Actions */}
          <div className="lg:col-span-4 space-y-5">
            {/* Image Box */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden relative">
              <ImageCarousel images={images} productName={product.name} />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
                {product.prescriptionRequired && (
                  <span className="text-[9px] font-extrabold uppercase px-2 py-1 rounded-lg bg-rose-600 text-white tracking-wide">
                    Rx Only
                  </span>
                )}
                {product.scope && (
                  <span className="text-[9px] font-extrabold uppercase px-2 py-1 rounded-lg bg-teal-600 text-white tracking-wide capitalize">
                    {product.scope}
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {product.brochure?.url ? (
                <a
                  href={product.brochure.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 rounded-xl transition-colors"
                >
                  <FileText className="h-4 w-4 text-rose-500" /> Download PDF
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 py-3 bg-slate-50 text-slate-300 font-bold text-xs border border-slate-100 rounded-xl cursor-not-allowed">
                  <FileText className="h-4 w-4" /> No Brochure
                </div>
              )}
              <Link
                href={`/contact?inquiry=${product.slug}`}
                className="flex items-center justify-center gap-2 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition-colors shadow-sm shadow-teal-600/20"
              >
                <MessageSquare className="h-4 w-4" /> Get Quote
              </Link>
            </div>

            {/* Tags */}
            {tagsList.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                  <Tag className="h-3.5 w-3.5" /> Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {tagsList.map((tag: any) => (
                    <span key={tag.slug} className="text-[10px] font-semibold text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Details */}
          <div className="lg:col-span-8 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7">
              <div className="flex flex-wrap gap-2 mb-4">
                {categoriesList.map((cat: any) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    className="badge-teal hover:bg-teal-100 transition-colors capitalize"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
                {product.name}
              </h1>

              {product.composition && (
                <p className="text-slate-600 text-sm font-medium border-l-4 border-teal-500 pl-3 py-0.5">
                  {product.composition}
                </p>
              )}

              {product.manufacturer && (
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <span className="text-slate-400 font-medium">Manufactured by</span>
                  <Link
                    href={`/manufacturer/${product.manufacturer.toLowerCase().replace(/\s+/g, '-')}`}
                    className="font-bold text-teal-700 hover:text-teal-800 hover:underline transition-colors"
                  >
                    {product.manufacturer}
                  </Link>
                </div>
              )}

              {/* Pricing & Order Info Box */}
              {product.pricing && (product.pricing.salePrice || product.pricing.mrp) ? (
                <div className="mt-6 p-5 bg-teal-50/30 border border-teal-100/50 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Wholesale Price</span>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      {product.pricing.salePrice ? (
                        <>
                          <span className="text-2xl font-black text-teal-600">
                            {formatPrice(product.pricing.salePrice, product.pricing.currency)}
                          </span>
                          {product.pricing.mrp && product.pricing.mrp > product.pricing.salePrice && (
                            <>
                              <span className="text-sm font-bold text-slate-400 line-through">
                                {formatPrice(product.pricing.mrp, product.pricing.currency)}
                              </span>
                              <span className="text-xs font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-100">
                                {Math.round(((product.pricing.mrp - product.pricing.salePrice) / product.pricing.mrp) * 100)}% OFF
                              </span>
                            </>
                          )}
                        </>
                      ) : (
                        <span className="text-2xl font-black text-slate-900">
                          {formatPrice(product.pricing.mrp, product.pricing.currency)}
                        </span>
                      )}
                      {product.pricing.unitLabel && (
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide bg-slate-200/60 px-2.5 py-0.5 rounded-md">
                          {product.pricing.unitLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 p-5 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Wholesale Price</span>
                    <span className="text-sm font-bold text-slate-500 italic">Price on request</span>
                  </div>
                  <Link
                    href={`/contact?inquiry=${product.slug}`}
                    className="text-xs font-extrabold text-teal-600 hover:text-teal-700 hover:underline"
                  >
                    Inquire Now →
                  </Link>
                </div>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-4">
                  <HeartPulse className="h-4 w-4 text-teal-600" /> Indication & Description
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{product.description}</p>
              </div>
            )}

            {/* Specification Table */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-7 py-5 border-b border-slate-100 flex items-center gap-2">
                <Layers className="h-4 w-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Product Specifications</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {specRows.map(({ label, value, isLink }: any) => (
                  <div key={label} className="grid grid-cols-5 px-7 py-3.5 hover:bg-slate-50/50 transition-colors">
                    <span className="col-span-2 text-xs font-bold text-slate-400 uppercase tracking-wide self-center">{label}</span>
                    <span className="col-span-3 text-sm font-medium text-slate-800">
                      {isLink ? (
                        <Link href={isLink} className="text-teal-700 hover:underline font-bold">{String(value)}</Link>
                      ) : (
                        String(value)
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Specs */}
            {product.additionalSpecs?.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-7 py-5 border-b border-slate-100 flex items-center gap-2">
                  <FileSignature className="h-4 w-4 text-teal-600" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Additional Specifications</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {product.additionalSpecs.map((spec: any, i: number) => (
                    <div key={i} className="grid grid-cols-5 px-7 py-3.5 hover:bg-slate-50/50 transition-colors">
                      <span className="col-span-2 text-xs font-bold text-slate-400 uppercase tracking-wide self-center">{spec.label}</span>
                      <span className="col-span-3 text-sm font-medium text-slate-800">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Compliance note */}
            <div className="flex gap-3.5 p-5 bg-teal-50 rounded-2xl border border-teal-100">
              <Activity className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-bold text-teal-900 mb-0.5">Quality & Compliance Notice</span>
                <span className="text-xs text-teal-700 leading-relaxed">
                  All products are supplied from WHO-GMP certified manufacturers for professional procurement, wholesale distribution, and export purposes only. Certificate of Analysis (COA) provided with every shipment.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
