'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Search, ChevronDown, Menu, X, Globe, Shield, Phone, Pill, Home, Info, Award, Mail } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/products');
    }
  };

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${
        scrolled ? 'shadow-md border-b border-slate-100' : 'border-b border-slate-100'
      }`}
    >
      {/* Top announcement bar */}
      <div className="bg-teal-700 text-white text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium">
              <Shield className="h-3 w-3" /> WHO-GMP Compliant | Est. 1989 | Nagpur, Maharashtra
            </span>
            <span className="flex items-center gap-1.5 text-teal-100">
              <Globe className="h-3 w-3" /> D.L. No.: 20B/MH/NAG/169674 &amp; 21B/MH/NAG/169675
            </span>
          </div>
          <a href="tel:+919373196884" className="flex items-center gap-1.5 font-medium hover:text-teal-100 transition-colors">
            <Phone className="h-3 w-3" /> +91-93731-96884
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="h-9 w-9 rounded-xl bg-teal-600 flex items-center justify-center shadow-sm group-hover:bg-teal-700 transition-colors">
              <Pill className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-base font-800 font-extrabold tracking-tight text-slate-900 group-hover:text-teal-700 transition-colors">
                Mandhana
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-teal-600 uppercase">
                Pharmaceuticals
              </span>
            </div>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-lg mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search medicines, compositions, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </form>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/') ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/about') ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              About
            </Link>

            {/* Products Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors focus:outline-none ${
                  pathname.startsWith('/products') || pathname.startsWith('/category') || pathname.startsWith('/medicine')
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
                }`}
              >
                Products
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 mt-1.5 w-52 origin-top-left rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-200/60 ring-1 ring-slate-900/5">
                  <div className="px-3 py-2 mb-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Browse By Market</p>
                  </div>
                  <Link
                    href="/products"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors"
                  >
                    <span className="h-6 w-6 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">All</span>
                    All Products
                  </Link>
                  <Link
                    href="/products?scope=domestic"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors"
                  >
                    <span className="h-6 w-6 rounded-lg bg-teal-50 flex items-center justify-center">🇮🇳</span>
                    Domestic
                  </Link>
                  <Link
                    href="/products?scope=international"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors"
                  >
                    <span className="h-6 w-6 rounded-lg bg-blue-50 flex items-center justify-center">🌐</span>
                    International
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/certifications"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/certifications') ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              Certifications
            </Link>

            <Link
              href="/contact"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive('/contact') ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block shrink-0">
            <Link
              href="/contact?inquiry=general"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-xl shadow-sm shadow-teal-600/20 hover:shadow-md hover:shadow-teal-600/25 active:scale-95 transition-all"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white">
          {/* Mobile Search */}
          <div className="px-4 py-3 border-b border-slate-100">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search medicines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
              />
            </form>
          </div>

          <nav className="px-3 py-3 space-y-0.5">
            <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700">
              <Home className="h-4 w-4 text-slate-400" /> Home
            </Link>
            <Link href="/about" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700">
              <Info className="h-4 w-4 text-slate-400" /> About
            </Link>

            <div className="py-1">
              <p className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Products</p>
              <Link href="/products" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700">
                <span className="text-base">💊</span> All Products
              </Link>
              <Link href="/products?scope=domestic" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700">
                <span className="text-base">🇮🇳</span> Domestic Products
              </Link>
              <Link href="/products?scope=international" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700">
                <span className="text-base">🌐</span> International Products
              </Link>
            </div>

            <Link href="/certifications" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700">
              <Award className="h-4 w-4 text-slate-400" /> Certifications
            </Link>
            <Link href="/contact" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-700">
              <Mail className="h-4 w-4 text-slate-400" /> Contact
            </Link>

            <div className="pt-3 pb-1">
              <Link
                href="/contact?inquiry=general"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-xl"
              >
                Get a Price Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
