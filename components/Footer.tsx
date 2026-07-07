import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Shield, CheckCircle, Pill, ArrowRight, FileText } from 'lucide-react';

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
              <img
                src="/logo.jpg"
                alt="Mandhana Pharmaceuticals"
                className="h-18 w-auto group-hover:opacity-90 transition-opacity"
              />
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              Established in 1989. WHO-GMP compliant distributor & contract manufacturer of quality pharmaceutical formulations serving India and global markets.
            </p>

            <div className="flex gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-teal-900/60 text-teal-400 border border-teal-800/60">
                <Shield className="h-3 w-3" /> WHO-GMP
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                <CheckCircle className="h-3 w-3" /> Est. 1989
              </span>
            </div>

            {/* License Info */}
            <div className="text-[10px] text-slate-500 space-y-1 leading-relaxed">
              <div className="flex items-start gap-1.5">
                <FileText className="h-3 w-3 shrink-0 mt-0.5 text-slate-600" />
                <span>D.L. No.: 20B/MH/NAG/169674, 21B/MH/NAG/169675</span>
              </div>
              <div className="flex items-start gap-1.5">
                <FileText className="h-3 w-3 shrink-0 mt-0.5 text-slate-600" />
                <span>GST: 27ABFPM0767A1ZU</span>
              </div>
            </div>

            {/* IndiaMART Trust Seal */}
            <a
              href="/TrustSeal_certificate (5).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-orange-900/40 bg-orange-950/20 hover:bg-orange-950/40 hover:border-orange-700/60 transition-all duration-300 w-fit"
              title="View IndiaMART Trust Seal Certificate"
            >
              <div className="relative shrink-0">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow shadow-orange-500/30">
                  <span className="text-white font-extrabold text-[8px] text-center leading-tight">TRUST<br/>SEAL</span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 bg-green-500 rounded-full flex items-center justify-center border border-slate-900">
                  <svg className="h-2 w-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-orange-400 uppercase tracking-wider leading-none">IndiaMART</p>
                <p className="text-[9px] text-slate-500 font-medium mt-0.5">Verified Seller · Trust Seal</p>
              </div>
            </a>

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

          {/* Product Range */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wide uppercase text-white">Product Range</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/products?type=tablet', label: 'Tablets & Capsules' },
                { href: '/products?type=ointment', label: 'Ointments & Creams' },
                { href: '/products?type=drops', label: 'Eye / Ear Drops' },
                { href: '/products?type=injection', label: 'Injections & Vials' },
                { href: '/products?type=syrup', label: 'Syrups & Suspensions' },
                { href: '/products?scope=domestic', label: 'Domestic Supply' },
                { href: '/products?scope=international', label: 'International Export' },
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
            <h3 className="text-sm font-bold tracking-wide uppercase text-white">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  H.B. Town, Old Paradi Naka,<br />
                  Nagpur – 440035,<br />
                  Maharashtra, India
                </span>
              </li>
              <li>
                <a href="tel:+919373196884" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors">
                  <Phone className="h-4 w-4 text-teal-400 shrink-0" />
                  +91-93731-96884
                </a>
              </li>
              <li>
                <a href="tel:+919403259238" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors">
                  <Phone className="h-4 w-4 text-teal-400 shrink-0" />
                  +91-94032-59238
                </a>
              </li>
              <li>
                <a href="tel:+917555770730" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors">
                  <Phone className="h-4 w-4 text-teal-400 shrink-0" />
                  +91-75557-70730 (Office)
                </a>
              </li>
              <li>
                <a href="mailto:mandhanapharmaceuticals1990@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors break-all">
                  <Mail className="h-4 w-4 text-teal-400 shrink-0" />
                  mandhanapharmaceuticals1990@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {currentYear} Mandhana Pharmaceuticals, Nagpur. All rights reserved.</p>
          <p className="text-center text-[10px] text-slate-600 max-w-sm">
            All brand names are property of their respective owners. Products listed for professional procurement only.
          </p>
        </div>
      </div>
    </footer>
  );
}
