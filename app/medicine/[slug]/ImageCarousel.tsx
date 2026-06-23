'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Package } from 'lucide-react';

interface ProductImage {
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

interface ImageCarouselProps {
  images: ProductImage[];
  productName: string;
}

export default function ImageCarousel({ images, productName }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(() => {
    const primaryIdx = images.findIndex((i) => i.isPrimary);
    return primaryIdx >= 0 ? primaryIdx : 0;
  });

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 to-slate-50 text-slate-300 gap-3">
        <Package className="h-16 w-16 text-teal-200" />
        <span className="text-xs font-semibold text-slate-400">No Image Available</span>
      </div>
    );
  }

  const prev = () => setCurrentIndex((idx) => (idx - 1 + images.length) % images.length);
  const next = () => setCurrentIndex((idx) => (idx + 1) % images.length);

  const current = images[currentIndex];

  return (
    <div className="flex flex-col">
      {/* Main image */}
      <div className="relative aspect-square flex items-center justify-center p-8 bg-gradient-to-br from-slate-50 to-white overflow-hidden">
        <img
          key={currentIndex}
          src={current.url}
          alt={current.alt || productName}
          className="max-h-full max-w-full object-contain transition-opacity duration-300"
        />

        {/* Prev / Next arrows – only show when more than 1 image */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white border border-slate-200 shadow-sm text-slate-600 hover:text-teal-600 transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white border border-slate-200 shadow-sm text-slate-600 hover:text-teal-600 transition-all"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i === currentIndex
                      ? 'bg-teal-600 w-3'
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail strip – only show when more than 1 image */}
      {images.length > 1 && (
        <div className="flex gap-2 p-3 overflow-x-auto border-t border-slate-100 bg-slate-50/60">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`View image ${i + 1}`}
              className={`shrink-0 w-14 h-14 rounded-xl border-2 overflow-hidden transition-all ${
                i === currentIndex
                  ? 'border-teal-500 shadow-sm shadow-teal-500/20'
                  : 'border-slate-200 hover:border-teal-300 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt={img.alt || `${productName} image ${i + 1}`}
                className="w-full h-full object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
