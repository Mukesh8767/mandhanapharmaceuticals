import React, { Suspense } from 'react';
import ContactFormContent from './ContactForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us & Wholesale Inquiry | Mandhana Pharmaceuticals Nagpur',
  description: 'Get in touch with Mandhana Pharmaceuticals. Submit a wholesale procurement inquiry, request product specifications, or contact our exports desk.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <p className="badge-teal mx-auto">Contact Us</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Get in Touch
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Submit a wholesale pricing inquiry, request compliance documentation, or simply reach out to our team.
          </p>
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Suspense fallback={
          <div className="flex items-center justify-center py-24">
            <span className="h-8 w-8 rounded-full border-2 border-teal-200 border-t-teal-600 animate-spin" />
          </div>
        }>
          <ContactFormContent />
        </Suspense>
      </section>
    </div>
  );
}
