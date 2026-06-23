import React from 'react';
import Link from 'next/link';
import { Shield, Eye, Target, Users, Landmark, CheckCircle2, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Our Pharmaceutical Company',
  description: 'Learn about Mandhana Pharmaceuticals – a premier certified global pharmaceutical supplier, distributor, and export house focused on quality and compliance.',
};

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <p className="badge-teal mx-auto">Who We Are</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            About Mandhana Pharmaceuticals
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Providing high-quality healthcare formulations and APIs across India and globally since 2011.
          </p>
        </div>
      </div>

      {/* Corporate Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <div className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            A Trusted Name in Global Pharma Logistics
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Mandhana Pharmaceuticals has built a solid reputation as a reliable professional pharmaceutical distributor, supplier, and export company. Based in Jodhpur – the heart of Rajasthan's growing pharma network – we specialize in exporting finished pharmaceutical formulations, biological vaccines, and Active Pharmaceutical Ingredients (APIs).
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our strict commitment to regulatory compliance, quality assurance, and customer satisfaction enables us to distribute medicines across dynamic therapeutic areas including Oncology, Cardiology, Nephrology, Gynecology, Antibiotics, and Critical Care.
          </p>
          <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors group">
            Browse Our Catalog <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 grid grid-cols-2 gap-4">
          {[
            { value: '15+', label: 'Years of Excellence' },
            { value: '30+', label: 'Export Countries' },
            { value: 'WHO-GMP', label: 'Certified Compliance' },
            { value: '50,000+', label: 'Products Capacity' },
          ].map(({ value, label }) => (
            <div key={label} className="stat-box">
              <div className="text-xl sm:text-2xl font-extrabold text-teal-700">{value}</div>
              <div className="text-xs font-semibold text-slate-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white border-t border-b border-slate-100 py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-8 flex gap-4">
            <div className="h-11 w-11 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
              <Target className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To simplify the international procurement of high-quality formulations, ensuring access to essential, life-saving medicines for pharmacies, healthcare clinics, and patients worldwide.
              </p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-8 flex gap-4">
            <div className="h-11 w-11 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
              <Eye className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To become the world's most trusted pharmaceutical distribution partner recognized for regulatory compliance, product integrity, and exceptional service quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Why Partner with Us?</h2>
          <p className="text-slate-500 text-sm mt-2">We provide an integrated platform to supply bulk medicines globally.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { icon: Shield, title: 'WHO-GMP & ISO Quality', desc: 'Strict quality validation on all batches before procurement and dispatch ensures consistency.' },
            { icon: Users, title: 'Expert Regulatory Team', desc: 'Assisting in registration with drug authorities via complete dossiers and compliance certificates.' },
            { icon: Landmark, title: 'Robust Infrastructure', desc: 'State-of-the-art warehousing with temperature control, cold rooms, and secure shipping.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl border border-slate-200 p-7 text-center card-hover shadow-sm">
              <div className="h-12 w-12 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-teal-600" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2 text-sm">{title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
