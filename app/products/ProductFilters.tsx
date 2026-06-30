'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ChevronDown, Check, X, Filter, SlidersHorizontal, LayoutGrid } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  slug: string;
}

interface ProductFiltersProps {
  categories: Category[];
  productTypes: { value: string; label: string }[];
  currentCategory: string;
  currentType: string;
  currentScope: string;
  currentSearch: string;
}

export default function ProductFilters({
  categories,
  productTypes,
  currentCategory,
  currentType,
  currentScope,
  currentSearch,
}: ProductFiltersProps) {
  const router = useRouter();
  
  // Search input state
  const [searchValue, setSearchValue] = useState(currentSearch);
  
  // Dropdown open states
  const [openDropdown, setOpenDropdown] = useState<'scope' | 'type' | 'category' | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const createURL = (overrides: Record<string, string | null>) => {
    const params = new URLSearchParams();
    if (searchValue) params.set('search', searchValue);
    if (currentScope) params.set('scope', currentScope);
    if (currentCategory) params.set('category', currentCategory);
    if (currentType) params.set('type', currentType);
    params.set('page', '1');

    Object.entries(overrides).forEach(([k, v]) => {
      if (v === null || v === '') {
        params.delete(k);
      } else {
        params.set(k, v);
      }
    });

    return `/products?${params.toString()}`;
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(createURL({ search: searchValue }));
  };

  const handleSelectOption = (key: 'scope' | 'type' | 'category', value: string) => {
    router.push(createURL({ [key]: value }));
    setOpenDropdown(null);
  };

  const clearFilters = () => {
    setSearchValue('');
    router.push('/products');
  };

  const hasFilters = !!(currentSearch || currentScope || currentCategory || currentType);

  // Active labels
  const activeScopeLabel = currentScope
    ? currentScope === 'domestic' ? 'Domestic' : 'International'
    : 'All Scopes';

  const activeTypeLabel = currentType
    ? productTypes.find(t => t.value === currentType)?.label || currentType
    : 'All Dosage Forms';

  const activeCategoryLabel = currentCategory
    ? categories.find(c => c.slug === currentCategory)?.name || currentCategory
    : 'All Categories';

  return (
    <div ref={containerRef} className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        
        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search medicines or composition..."
            className="w-full text-sm rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-10 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          
          {searchValue && (
            <button
              type="button"
              onClick={() => {
                setSearchValue('');
                router.push(createURL({ search: null }));
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-rose-500 rounded-full hover:bg-slate-100 transition-all"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>

        {/* Dropdown Filters Container */}
        <div className="flex flex-wrap sm:flex-nowrap gap-2 items-center">
          
          {/* Market Scope Dropdown */}
          <div className="relative flex-1 sm:flex-none">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'scope' ? null : 'scope')}
              className={`w-full sm:w-auto flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                currentScope
                  ? 'border-teal-500 bg-teal-50/30 text-teal-800'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <Filter className="h-3.5 w-3.5 text-slate-400" />
                {activeScopeLabel}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${openDropdown === 'scope' ? 'rotate-180' : ''}`} />
            </button>
            
            {openDropdown === 'scope' && (
              <div className="absolute right-0 left-0 sm:left-auto sm:w-48 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {[
                  { value: '', label: 'All Scopes' },
                  { value: 'domestic', label: 'Domestic 🇮🇳' },
                  { value: 'international', label: 'International 🌐' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectOption('scope', opt.value)}
                    className="w-full text-left px-4 py-2 text-sm font-medium hover:bg-teal-50/50 hover:text-teal-800 text-slate-700 flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    {currentScope === opt.value && <Check className="h-4 w-4 text-teal-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dosage Form Dropdown */}
          <div className="relative flex-1 sm:flex-none">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'type' ? null : 'type')}
              className={`w-full sm:w-auto flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                currentType
                  ? 'border-teal-500 bg-teal-50/30 text-teal-800'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
                {activeTypeLabel}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${openDropdown === 'type' ? 'rotate-180' : ''}`} />
            </button>

            {openDropdown === 'type' && (
              <div className="absolute right-0 left-0 sm:left-auto sm:w-56 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 max-h-80 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150">
                {productTypes.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectOption('type', opt.value)}
                    className="w-full text-left px-4 py-2 text-sm font-medium hover:bg-teal-50/50 hover:text-teal-800 text-slate-700 flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    {currentType === opt.value && <Check className="h-4 w-4 text-teal-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Categories Dropdown */}
          <div className="relative flex-1 sm:flex-none">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'category' ? null : 'category')}
              className={`w-full sm:w-auto flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                currentCategory
                  ? 'border-teal-500 bg-teal-50/30 text-teal-800'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <LayoutGrid className="h-3.5 w-3.5 text-slate-400" />
                {activeCategoryLabel}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${openDropdown === 'category' ? 'rotate-180' : ''}`} />
            </button>

            {openDropdown === 'category' && (
              <div className="absolute right-0 left-0 sm:left-auto sm:w-64 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 max-h-80 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  type="button"
                  onClick={() => handleSelectOption('category', '')}
                  className="w-full text-left px-4 py-2.5 text-sm font-semibold border-b border-slate-100 hover:bg-teal-50/50 hover:text-teal-800 text-slate-700 flex items-center justify-between"
                >
                  <span>All Categories</span>
                  {!currentCategory && <Check className="h-4 w-4 text-teal-600" />}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleSelectOption('category', cat.slug)}
                    className="w-full text-left px-4 py-2 text-sm font-medium hover:bg-teal-50/50 hover:text-teal-800 text-slate-700 flex items-center justify-between"
                  >
                    <span className="capitalize truncate">{cat.name}</span>
                    {currentCategory === cat.slug && <Check className="h-4 w-4 text-teal-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clear Filters Button */}
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl text-sm font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors"
              title="Clear all filters"
            >
              <X className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}

        </div>
      </div>
    </div>
  );
}
