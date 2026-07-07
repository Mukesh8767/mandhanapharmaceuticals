'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Category {
  slug: string;
  name: string;
}

interface ProductImage {
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

interface ProductCardProps {
  slug: string;
  name: string;
  manufacturer?: string;
  productType: string;
  composition?: string;
  genericName?: string;
  categories?: Category[];
  images?: ProductImage[];
  pricing?: {
    currency?: string;
    salePrice?: number;
    mrp?: number;
    unitLabel?: string;
  };
}

const formatPrice = (amount: number, currency: string = 'INR') => {
  const symbol = currency === 'INR' ? '₹' : (currency === 'USD' ? '$' : currency + ' ');
  return `${symbol}${amount.toLocaleString('en-IN')}`;
};

export default function ProductCard({
  slug,
  name,
  manufacturer,
  productType,
  composition,
  genericName,
  categories = [],
  images = [],
  pricing,
}: ProductCardProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const primaryImage = images?.find((img) => img.isPrimary) || images?.[0];
  const genericText = genericName || composition || '';
  const isLong = genericText.length > 60;

  return (
    <div className={`relative bg-white rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden group ${
      isExpanded
        ? 'border-teal-500 shadow-xl shadow-teal-500/10 scale-[1.02] z-20'
        : 'border-slate-200 hover:border-teal-400 hover:shadow-md hover:shadow-teal-500/8'
    }`}>
      {/* Invisible stretched link for SEO crawler indexation and main click action */}
      <Link href={`/medicine/${slug}`} className="absolute inset-0 z-0">
        <span className="sr-only">View details of {name}</span>
      </Link>

      {/* Product Image */}
      <div className="relative w-full h-44 bg-slate-50 overflow-hidden">
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt || name}
            fill
            className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <div className="text-4xl opacity-20">💊</div>
            <span className="text-[10px] text-slate-300 font-semibold uppercase tracking-wide">No Image</span>
          </div>
        )}
        <span className="absolute top-2 right-2 text-[10px] font-bold text-slate-500 bg-white/90 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wide capitalize shadow-sm z-10">
          {productType}
        </span>
      </div>

      <div className="p-5 flex-1 space-y-3 z-10 pointer-events-none">
        {/* Manufacturer badge */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-md uppercase tracking-wide truncate">
            {manufacturer || 'Mandhana Pharma'}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-extrabold text-slate-900 text-[15px] tracking-tight leading-snug group-hover:text-teal-700 transition-colors line-clamp-2">
          {name}
        </h3>

        {/* Generic Name */}
        {genericText && (
          <p className="text-[12.5px] text-slate-600 font-medium italic leading-relaxed">
            {isLong && !isExpanded ? (
              <>
                {genericText.slice(0, 55)}...{' '}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsExpanded(true);
                  }}
                  className="relative z-20 pointer-events-auto text-[11px] font-extrabold text-teal-600 hover:text-teal-700 hover:underline cursor-pointer not-italic ml-1 inline-block"
                >
                  more
                </button>
              </>
            ) : (
              <>
                {genericText}
                {isLong && isExpanded && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsExpanded(false);
                    }}
                    className="relative z-20 pointer-events-auto text-[11px] font-extrabold text-teal-600 hover:text-teal-700 hover:underline cursor-pointer not-italic ml-1 inline-block"
                  >
                    less
                  </button>
                )}
              </>
            )}
          </p>
        )}
        {/* Pricing Section */}
        {pricing && (Number(pricing.salePrice) > 0 || Number(pricing.mrp) > 0) ? (
          <div className="space-y-0.5">
            <div className="flex items-baseline gap-2">
              {Number(pricing.salePrice) > 0 ? (
                <>
                  <span className="text-[14px] font-extrabold text-slate-900">
                    {formatPrice(pricing.salePrice!, pricing.currency)}
                  </span>
                  {Number(pricing.mrp) > 0 && Number(pricing.mrp) > Number(pricing.salePrice) && (
                    <span className="text-[12px] text-slate-400 line-through font-semibold">
                      {formatPrice(pricing.mrp!, pricing.currency)}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-[14px] font-extrabold text-slate-900">
                  {formatPrice(pricing.mrp!, pricing.currency)}
                </span>
              )}
            </div>
            {pricing.unitLabel && (
              <span className="block text-[11px] text-slate-400 font-medium">
                {pricing.unitLabel}
              </span>
            )}
          </div>
        ) : (
          <div className="text-[12px] font-medium text-slate-400 italic">
            Price on request
          </div>
        )}

        {/* Category chips */}
        {categories?.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap pointer-events-auto">
            {categories.slice(0, 2).map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="relative z-10 text-[10px] font-semibold text-slate-500 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md capitalize hover:text-teal-600 hover:border-teal-100 hover:bg-teal-50 transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div className="px-5 pb-4 flex gap-2 z-10 pointer-events-auto">
        <Link
          href={`/medicine/${slug}`}
          className="flex-grow text-center py-2 text-xs font-bold text-slate-700 bg-slate-50 group-hover:bg-teal-50 group-hover:text-teal-700 border border-slate-200 rounded-xl transition-colors"
        >
          View Details
        </Link>
        <Link
          href={`/contact?inquiry=${slug}`}
          className="flex-grow text-center py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors"
        >
          Get Quote
        </Link>
      </div>
    </div>
  );
}
