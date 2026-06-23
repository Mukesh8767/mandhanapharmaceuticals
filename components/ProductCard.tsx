'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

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
  categories: Category[];
  images: ProductImage[];
}

export default function ProductCard({
  slug,
  name,
  manufacturer,
  productType,
  composition,
  categories,
  images,
}: ProductCardProps) {
  const router = useRouter();
  const primaryImage = images?.find((img) => img.isPrimary) || images?.[0];

  return (
    <div
      onClick={() => router.push(`/medicine/${slug}`)}
      className="bg-white rounded-2xl border border-slate-200 hover:border-teal-400 hover:shadow-md hover:shadow-teal-500/8 transition-all flex flex-col overflow-hidden group cursor-pointer"
    >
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
        <span className="absolute top-2 right-2 text-[10px] font-bold text-slate-500 bg-white/90 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wide capitalize shadow-sm">
          {productType}
        </span>
      </div>

      <div className="p-5 flex-1 space-y-3">
        {/* Manufacturer badge */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-md uppercase tracking-wide truncate">
            {manufacturer || 'Mandhana Pharma'}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-teal-700 transition-colors line-clamp-2">
          {name}
        </h3>

        {/* Composition */}
        {composition && (
          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{composition}</p>
        )}

        {/* Category chips */}
        {categories?.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.slice(0, 2).map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                onClick={(e) => e.stopPropagation()}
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
        <span className="flex-1 text-center py-2 text-xs font-bold text-slate-700 bg-slate-50 group-hover:bg-teal-50 group-hover:text-teal-700 border border-slate-200 rounded-xl transition-colors">
          View Details
        </span>
        <Link
          href={`/contact?inquiry=${slug}`}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 text-center py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors"
        >
          Get Quote
        </Link>
      </div>
    </div>
  );
}
