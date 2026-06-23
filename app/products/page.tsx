import React from 'react';
import Link from 'next/link';
import dbConnect from '@/lib/db';
import { Product, Category, ProductStatus, ProductScope } from '@/lib/models';
import { Search, Filter, ChevronRight, SlidersHorizontal, X } from 'lucide-react';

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

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || '';
  const scope = params.scope || '';
  const categorySlug = params.category || '';
  const productType = params.type || '';
  const page = parseInt(params.page || '1', 10);
  const limit = 24;

  await dbConnect();

  const categoriesList = await Category.find({ isActive: true }).sort({ name: 1 }).lean();

  const filter: any = { status: ProductStatus.PUBLISHED };

  if (scope === 'domestic') filter.scope = { $in: [ProductScope.DOMESTIC, ProductScope.BOTH] };
  else if (scope === 'international') filter.scope = { $in: [ProductScope.INTERNATIONAL, ProductScope.BOTH] };
  if (productType) filter.productType = productType;

  if (categorySlug) {
    const cat = await Category.findOne({ slug: categorySlug, isActive: true });
    if (cat) filter.categories = cat._id;
  }

  if (search) {
    const r = new RegExp(search.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'), 'i');
    filter.$or = [
      { name: r }, { genericName: r }, { brandName: r },
      { composition: r }, { manufacturer: r }, { treatment: r },
    ];
  }

  const skip = (page - 1) * limit;
  const products = await Product.find(filter)
    .populate('categories', 'name slug')
    .sort({ name: 1 })
    .skip(skip)
    .limit(limit)
    .lean();

  const totalProducts = await Product.countDocuments(filter);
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">

          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-6">

            {/* Search */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Search className="h-3.5 w-3.5" /> Search
              </h3>
              <form action="/products" method="GET">
                {scope && <input type="hidden" name="scope" value={scope} />}
                {categorySlug && <input type="hidden" name="category" value={categorySlug} />}
                {productType && <input type="hidden" name="type" value={productType} />}
                <div className="relative">
                  <input
                    type="text"
                    name="search"
                    defaultValue={search}
                    placeholder="Medicine, composition..."
                    className="w-full text-sm rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-3 pr-8 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all"
                  />
                  <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-600">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>

            {/* Market Scope */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Filter className="h-3.5 w-3.5" /> Market Scope
              </h3>
              <div className="space-y-1">
                {[
                  { value: '', label: 'All Products', emoji: '💊' },
                  { value: 'domestic', label: 'Domestic', emoji: '🇮🇳' },
                  { value: 'international', label: 'International', emoji: '🌐' },
                ].map(({ value, label, emoji }) => (
                  <Link
                    key={value}
                    href={createLink({ scope: value, page: '1' })}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                      scope === value
                        ? 'bg-teal-50 text-teal-800 border border-teal-100'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="text-base">{emoji}</span> {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Dosage Form */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Dosage Form
              </h3>
              <div className="space-y-1">
                {PRODUCT_TYPES.map(({ value, label }) => (
                  <Link
                    key={value}
                    href={createLink({ type: value, page: '1' })}
                    className={`block px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                      productType === value
                        ? 'bg-teal-50 text-teal-800 border border-teal-100'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Categories</h3>
              <div className="space-y-0.5 max-h-80 overflow-y-auto pr-1">
                {(categoriesList as any[]).map((cat) => (
                  <Link
                    key={cat.slug}
                    href={createLink({ category: cat.slug, page: '1' })}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      categorySlug === cat.slug
                        ? 'bg-teal-50 text-teal-800 font-semibold border border-teal-100'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="capitalize truncate">{cat.name}</span>
                    <ChevronRight className="h-3 w-3 opacity-30 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0 space-y-6">

            {/* Results info bar */}
            <div className="bg-white rounded-2xl border border-slate-200 px-5 py-3.5 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <p className="text-sm text-slate-500">
                Showing <strong className="text-slate-900">{Math.min(skip + 1, totalProducts)}</strong>–<strong className="text-slate-900">{Math.min(skip + products.length, totalProducts)}</strong> of{' '}
                <strong className="text-slate-900">{totalProducts.toLocaleString()}</strong> results
              </p>

              {/* Mobile search */}
              <form action="/products" method="GET" className="relative sm:w-64 w-full lg:hidden">
                {scope && <input type="hidden" name="scope" value={scope} />}
                <input
                  type="text"
                  name="search"
                  defaultValue={search}
                  placeholder="Quick search..."
                  className="w-full text-sm rounded-xl border border-slate-200 bg-slate-50 py-2 px-3 pr-8 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
                />
                <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search className="h-3.5 w-3.5" />
                </button>
              </form>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {(products as any[]).map((product) => {
                  const catNames = (product.categories as any[]).map((c: any) => c.name).join(', ');
                  return (
                    <div
                      key={product.slug}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-teal-400 hover:shadow-md hover:shadow-teal-500/8 transition-all flex flex-col overflow-hidden group"
                    >
                      <div className="p-5 flex-1 space-y-3">
                        {/* Top row: manufacturer + type */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-md uppercase tracking-wide truncate max-w-[160px]">
                            {product.manufacturer || 'Mandhana Pharma'}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400 uppercase bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md tracking-wide capitalize shrink-0">
                            {product.productType}
                          </span>
                        </div>

                        {/* Name */}
                        <h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-teal-700 transition-colors line-clamp-2">
                          <Link href={`/medicine/${product.slug}`}>{product.name}</Link>
                        </h3>

                        {/* Composition */}
                        {product.composition && (
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{product.composition}</p>
                        )}

                        {/* Category chips */}
                        {catNames && (
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {(product.categories as any[]).slice(0, 2).map((c: any) => (
                              <Link
                                key={c.slug}
                                href={`/category/${c.slug}`}
                                className="text-[10px] font-semibold text-slate-500 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md capitalize hover:text-teal-600 hover:border-teal-100 hover:bg-teal-50 transition-colors"
                              >
                                {c.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Footer actions */}
                      <div className="px-5 pb-4 flex gap-2">
                        <Link
                          href={`/medicine/${product.slug}`}
                          className="flex-1 text-center py-2 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
                        >
                          View Details
                        </Link>
                        <Link
                          href={`/contact?inquiry=${product.slug}`}
                          className="flex-1 text-center py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors"
                        >
                          Get Quote
                        </Link>
                      </div>
                    </div>
                  );
                })}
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
      </div>
    </div>
  );
}
