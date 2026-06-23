import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Shield, CheckCircle, Pill, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-5">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="h-9 w-9 rounded-xl bg-teal-500 flex items-center justify-center">
                <Pill className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-extrabold tracking-tight text-white">Mandhana</span>
                <span className="text-[9px] font-semibold tracking-[0.2em] text-teal-400 uppercase">Pharmaceuticals</span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              A premier WHO-GMP and ISO 9001:2015 certified distributor and global exporter of high-quality pharmaceutical formulations, APIs, and healthcare solutions.
            </p>

            <div className="flex gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-teal-900/60 text-teal-400 border border-teal-800/60">
                <Shield className="h-3 w-3" /> WHO-GMP
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                <CheckCircle className="h-3 w-3" /> ISO 9001:2015
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wide uppercase text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Company' },
                { href: '/products', label: 'All Products' },
                { href: '/certifications', label: 'Certifications' },
                { href: '/contact', label: 'Contact Us' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group">
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Scope */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wide uppercase text-white">Product Range</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/products?scope=domestic', label: 'Domestic Formulations' },
                { href: '/products?scope=international', label: 'International Exports' },
                { href: '/products?type=tablet', label: 'Tablets & Capsules' },
                { href: '/products?type=injection', label: 'Injections & Vials' },
                { href: '/products?type=syrup', label: 'Syrups & Suspensions' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group">
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wide uppercase text-white">Registered Office</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  Mandhana House, Near Medical Circle,<br />
                  Jodhpur, Rajasthan, India – 342003
                </span>
              </li>
              <li>
                <a href="tel:+919829000000" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors">
                  <Phone className="h-4 w-4 text-teal-400 shrink-0" />
                  +91-98290-XXXXX
                </a>
              </li>
              <li>
                <a href="mailto:info@mandhanapharma.com" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors">
                  <Mail className="h-4 w-4 text-teal-400 shrink-0" />
                  info@mandhanapharma.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {currentYear} Mandhana Pharmaceuticals. All rights reserved.</p>
          <p className="text-center text-[10px] text-slate-600 max-w-sm">
            All brand names are property of their respective owners. Products listed for professional procurement only.
          </p>
        </div>
      </div>
    </footer>
  );
}
