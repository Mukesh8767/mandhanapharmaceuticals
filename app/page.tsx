import React from 'react';
import Link from 'next/link';
import { fetchAPI } from '@/lib/api';
import {
  Search, CheckCircle2, ChevronRight,
  Pill, Package, FlaskConical, Syringe, Beaker
} from 'lucide-react';

export const revalidate = 3600;

async function getPageData() {
  try {
    const [allRes, categories] = await Promise.all([
      fetchAPI<{ products: any[]; total: number }>('/products?limit=250'),
      fetchAPI<any[]>('/categories'),
    ]);

    const productsList = allRes?.products || [];
    const totalProducts = allRes?.total || productsList.length;

    const domesticCount = productsList.filter((p: any) => {
      const s = (p.scope || '').toLowerCase();
      return s === 'domestic' || s === 'both';
    }).length;

    const internationalCount = productsList.filter((p: any) => {
      const s = (p.scope || '').toLowerCase();
      return s === 'international' || s === 'both';
    }).length;

    return {
      totalProducts,
      categories: (categories || []).slice(0, 8),
      domesticCount,
      internationalCount,
    };
  } catch (error) {
    console.error('Error fetching home page data from API:', error);
    return { totalProducts: 13, categories: [], domesticCount: 11, internationalCount: 2 };
  }
}

const categoryIcons = [Pill, Package, FlaskConical, Syringe, Beaker, Pill, Package, FlaskConical];

export default async function Home() {
  const { totalProducts, categories, domesticCount, internationalCount } = await getPageData();

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden py-24 md:py-32 text-white" style={{ backgroundImage: 'url(/heroimage1.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
        <div className="pointer-events-none absolute inset-0" style={{ background: 'rgba(10, 25, 35, 0.62)' }} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Mandhana Pharmaceuticals
          </h1>

          <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed">
            Supplying high-quality Antibiotics, Antifungals, NSAIDs, Cardiovascular, Gastrointestinal &amp; Dermal formulations — tablets, capsules, ointments, eye/ear drops — across India and globally.
          </p>

          {/* Search */}
          <form action="/products" method="GET" className="max-w-xl mx-auto">
            <div className="flex gap-2 bg-white/10 backdrop-blur-sm p-2 rounded-2xl border border-white/10">
              <div className="flex-1 flex items-center bg-white rounded-xl px-4 gap-2">
                <Search className="h-4 w-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  name="search"
                  placeholder="Search medicines, compositions..."
                  className="flex-1 bg-transparent border-0 text-slate-800 placeholder-slate-400 text-sm py-3 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm rounded-xl transition-colors shrink-0"
              >
                Search
              </button>
            </div>
          </form>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/products?scope=domestic"
              className="px-6 py-3 bg-white text-slate-900 font-bold text-sm rounded-xl hover:bg-slate-50 active:scale-95 transition-all shadow-lg shadow-black/10"
            >
              🇮🇳 Domestic Catalog
            </Link>
            <Link
              href="/products?scope=international"
              className="px-6 py-3 bg-white/10 text-white border border-white/20 font-bold text-sm rounded-xl hover:bg-white/20 active:scale-95 transition-all"
            >
              🌐 Export Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS + TRUST SEAL ── */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center gap-8">

            {/* Stat boxes */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
              {[
                { label: 'Pharmaceutical Products', value: `${totalProducts.toLocaleString()}+`, icon: '💊' },
                { label: 'Years in Business', value: '35+', icon: '🏆' },
                { label: 'WHO-GMP Compliant', value: 'Since 1989', icon: '✅' },
                { label: 'Support Availability', value: '6 Days/Wk', icon: '📞' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="stat-box">
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="text-2xl md:text-3xl font-extrabold text-teal-700">{value}</div>
                  <div className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="hidden lg:block h-20 w-px bg-slate-200 shrink-0" />

            {/* IndiaMART Trust Seal */}
            <a
              href="/TrustSeal_certificate (5).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-shrink-0 flex flex-col items-center gap-2 px-6 py-4 rounded-2xl border border-orange-100 bg-gradient-to-b from-orange-50 to-white hover:border-orange-300 hover:shadow-md hover:shadow-orange-500/10 transition-all duration-300"
              title="View IndiaMART Trust Seal Certificate"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-500" />
                <div className="relative h-14 w-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <span className="text-white font-extrabold text-[10px] text-center leading-tight tracking-tight">TRUST<br/>SEAL</span>
                </div>
                {/* Verified check badge */}
                <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-green-500 rounded-full flex items-center justify-center border-2 border-white shadow">
                  <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[11px] font-extrabold text-orange-600 uppercase tracking-wider leading-tight">IndiaMART</p>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Verified Seller</p>
              </div>
            </a>

          </div>
        </div>
      </section>

      {/* ── DUAL DIVISION ── */}
      <section className="bg-slate-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="badge-teal mb-3">Our Business Divisions</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Serving Domestic &amp; Global Markets
            </h2>
            <p className="mt-3 text-slate-500 text-sm leading-relaxed">
              Dedicated divisions for high-volume domestic supply chains across Maharashtra &amp; India, and international regulatory-compliant pharmaceutical distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Domestic */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 card-hover shadow-sm">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center text-2xl">🇮🇳</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Domestic Distribution</h3>
                  <p className="text-teal-600 text-xs font-semibold mt-0.5">{domesticCount.toLocaleString()}+ Active Listings</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Supplying trusted medical formulations across India — Nagpur, Maharashtra and pan-India — to retail pharmacies, wholesalers, hospitals and institutional buyers with 100% regulatory compliance.
              </p>
              <ul className="space-y-2.5 mb-8">
                {['Pan-India distribution network', 'D.L. No.: 20B &amp; 21B MH/NAG licensed', 'Tablets, capsules, ointments &amp; drops'].map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/products?scope=domestic" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors group">
                Browse Domestic Catalog
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* International */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 card-hover shadow-sm">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl">🌐</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Global Exports Division</h3>
                  <p className="text-blue-600 text-xs font-semibold mt-0.5">{internationalCount.toLocaleString()}+ Export Ready</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Exporting formulations to Africa, Southeast Asia, Latin America and CIS countries under strict international regulatory guidelines and complete dossier support.
              </p>
              <ul className="space-y-2.5 mb-8">
                {['Full CTD/eCTD dossier support', 'Cold chain & temperature control', 'Custom labeling & packaging'].map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/products?scope=international" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 transition-colors group">
                Explore Export Capability
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      {categories.length > 0 && (
        <section className="bg-white py-20 px-4 border-t border-slate-100">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
              <div>
                <p className="badge-teal mb-2">Browse by Category</p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Medicine Categories</h2>
                <p className="text-slate-500 text-sm mt-1">Select a therapeutic area to browse matching formulations.</p>
              </div>
              <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors group shrink-0">
                View all <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {categories.map((cat: any, idx: number) => {
                const Icon = categoryIcons[idx % categoryIcons.length];
                return (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-teal-500 hover:shadow-md hover:shadow-teal-500/10 transition-all"
                  >
                    <div className="h-10 w-10 rounded-xl bg-teal-50 group-hover:bg-teal-100 flex items-center justify-center mb-3 transition-colors">
                      <Icon className="h-5 w-5 text-teal-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm capitalize group-hover:text-teal-700 transition-colors">{cat.name}</h3>
                    {cat.description && (
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{cat.description}</p>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── CEO MESSAGE SECTION ── */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white py-16 md:py-24 px-6 md:px-8 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(20,184,166,0.08),transparent_60%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">

          {/* Section label */}
          <div className="flex justify-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold tracking-widest uppercase">
              Leadership Message
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-stretch gap-10 md:gap-14">

            {/* CEO Photo — premium card */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-500 rounded-2xl blur-md opacity-30 group-hover:opacity-55 transition duration-700" />
                <div className="relative w-52 h-64 md:w-68 md:h-84 rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                  <img
                    src="/Managing firectr and ceo.png"
                    alt="Sunil Jagdishprasad Mandhana – Managing Director & CEO"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* subtle gradient overlay at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                </div>
              </div>
              <div className="text-center mt-1">
                <p className="text-white font-extrabold text-base md:text-lg leading-tight">Sunil J. Mandhana</p>
                <p className="text-teal-400 text-xs font-bold uppercase tracking-wider mt-1">MD &amp; CEO</p>
              </div>
            </div>

            {/* Thin vertical rule */}
            <div className="hidden md:block w-px self-stretch bg-gradient-to-b from-transparent via-teal-500/20 to-transparent" />

            {/* Message content */}
            <div className="flex-1 flex flex-col justify-center gap-6">
              <div className="relative pl-6 md:pl-8 border-l-4 border-teal-500">
                <span className="absolute -top-8 left-1 text-7xl text-teal-400/20 font-serif leading-none select-none">“</span>
                <p className="text-slate-100 text-lg sm:text-[20px] font-semibold italic leading-relaxed">
                  Since 1989, Mandhana Pharmaceuticals has been committed to bridging the gap between quality healthcare and global accessibility — supplying WHO-GMP compliant formulations across India and the globe.
                </p>
              </div>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Under our guiding principle of{' '}
                <strong className="text-white font-semibold">&ldquo;Satisfaction and Growth through Customer Service, Product Quality and Innovation&rdquo;</strong>
                , we build lasting partnerships with healthcare providers, wholesalers and manufacturers worldwide.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-slate-800/80">
                <div>
                  <p className="text-white font-extrabold text-base md:text-lg">Sunil Jagdishprasad Mandhana</p>
                  <p className="text-slate-400 text-xs md:text-sm mt-0.5">Managing Director &amp; CEO, Mandhana Pharmaceuticals</p>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-400 hover:text-teal-300 transition-colors group shrink-0 self-start sm:self-auto"
                >
                  Our Journey
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TRUST SECTION ── */}
      <section className="bg-slate-50 py-20 px-4 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div>
              <p className="badge-teal mb-3">Quality Assurance</p>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Strict Compliance at Every Step</h2>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Every product in our catalog is sourced exclusively from WHO-GMP certified manufacturers and validated against our rigorous multi-stage quality protocol before procurement.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Batch COA Provided', desc: 'Certificate of Analysis with every dispatch.' },
                { title: 'Cold Chain Ready', desc: 'Vaccines and biologicals temperature protected.' },
                { title: 'Full Dossier Support', desc: 'CTD/eCTD documentation for registration.' },
                { title: 'Serialization Tracking', desc: 'End-to-end batch traceability system.' },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Inquiry Card */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-1">Quick Inquiry</h3>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">
              Need a quotation? Describe your requirement and our exports desk will respond within 24 hours.
            </p>
            <form action="/contact" className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Requirement Details</label>
                <textarea
                  placeholder="List generic names, strengths, packaging formats, quantities, and target country..."
                  rows={4}
                  className="w-full text-sm rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl transition-colors active:scale-95"
              >
                Submit Inquiry →
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
