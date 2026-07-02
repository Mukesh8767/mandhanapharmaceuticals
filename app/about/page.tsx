import React from 'react';
import Link from 'next/link';
import { Shield, Eye, Target, Users, Landmark, CheckCircle2, ChevronRight, Award, Microscope, Package } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Mandhana Pharmaceuticals | Est. 1989 | Nagpur',
  description: 'Mandhana Pharmaceuticals – established 1989 in Nagpur. WHO-GMP compliant pharma distributor & contract manufacturer specializing in Antibiotics, Antifungals, NSAIDs, Cardiovascular, Dermal and more.',
};

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <p className="badge-teal mx-auto">Established 1989 · Nagpur, Maharashtra</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            About Mandhana Pharmaceuticals
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            &ldquo;Satisfaction and Growth through Customer Service, Product Quality and Innovation&rdquo;
          </p>
        </div>
      </div>

      {/* Corporate Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <div className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            A Trusted Name in Indian Pharma Since 1989
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our brand, Mandhana Pharmaceuticals, was established in 1989 and has grown from strength to strength, carving a niche for itself as one of the finest Indian pharmaceutical companies in the industry.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            We dedicatedly stand by our brand fundamental of <strong className="text-slate-800">&ldquo;Satisfaction and Growth through Customer Service, Product Quality and Innovation&rdquo;</strong> — a philosophy that has helped us imbibing a sense of confidence and positive perception in the market and in the minds of our customers.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Being committed towards a healthier and happier world to live in, we strive to provide accessible and affordable healthcare products ranging from Antibiotics, Antifungals, NSAIDs, Gastrointestinal formulations, Anthelmintic formulations, Cardiovascular formulations, Dermal formulations, Erectile Dysfunction formulations, and several other categories across the nation and the globe.
          </p>
          <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors group">
            Browse Our Catalog <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 grid grid-cols-2 gap-4">
          {[
            { value: '35+', label: 'Years of Excellence' },
            { value: 'Since 1989', label: 'Established' },
            { value: 'WHO-GMP', label: 'Compliant Sourcing' },
            { value: 'Nagpur', label: 'Maharashtra, India' },
          ].map(({ value, label }) => (
            <div key={label} className="stat-box">
              <div className="text-xl sm:text-2xl font-extrabold text-teal-700">{value}</div>
              <div className="text-xs font-semibold text-slate-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Quality Management */}
      <section className="bg-white border-t border-b border-slate-100 py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center">
            <p className="badge-teal mb-3">Total Quality Management</p>
            <h2 className="text-2xl font-extrabold text-slate-900">WHO-GMP Compliant at Every Step</h2>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed max-w-3xl mx-auto text-center">
            Our Total Quality Management system astutely adheres to the WHO GMP regulations and it is our constant and continuous enterprise to attain and present the high quality standards through our pharmaceutical offerings. The Contract Manufacturing facet of our firm provides comprehensive services from drug development to manufacturing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Quality Compliance', desc: 'Strict adherence to WHO-GMP regulations at every stage of procurement and manufacturing.' },
              { icon: Microscope, title: 'Contract Manufacturing', desc: 'End-to-end contract manufacturing services from drug development to finished formulations.' },
              { icon: Package, title: 'Diverse Dosage Forms', desc: 'Tablets, capsules, ointments, eye/ear drops and more — manufactured to the highest standards.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 text-center card-hover">
                <div className="h-12 w-12 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-teal-600" />
                </div>
                <h4 className="font-bold text-slate-900 mb-2 text-sm">{title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 flex gap-4 shadow-sm">
            <div className="h-11 w-11 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
              <Target className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To provide accessible and affordable healthcare products across the nation and the globe, committed towards a healthier and happier world through quality pharmaceutical formulations and innovative scientific solutions.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 p-8 flex gap-4 shadow-sm">
            <div className="h-11 w-11 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
              <Eye className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To continually develop novel and distinctive scientific solutions through innovative practices designed to improve the overall quality of life, making Mandhana Pharmaceuticals a globally recognized name in quality pharma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP SECTION ── */}
      <section className="bg-slate-100 border-t border-b border-slate-200/60 py-20 px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="badge-teal mb-3">Our Leadership</p>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">The Visionaries Behind Our Legacy</h2>
            <p className="text-slate-500 text-sm mt-2">
              For over 35 years, our leadership has guided Mandhana Pharmaceuticals with a shared commitment to healthcare quality, customer trust, and corporate integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Founder Card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group">
              <div className="relative overflow-hidden bg-slate-100 h-96">
                <img
                  src="/Founder.png"
                  alt="Jagdishprasad Shriniwas Mandhana - Founder & Chairman"
                  className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-60" />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Jagdishprasad S. Mandhana</h3>
                      <p className="text-teal-600 text-xs font-semibold uppercase tracking-wider mt-0.5">Founder &amp; Chairman</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Founded the organization in 1989 with a vision to deliver premium and affordable healthcare formulations to those in need. His philosophy of absolute transparency, business ethics, and commitment to client service remains the guiding light of Mandhana Pharmaceuticals.
                  </p>
                </div>
              </div>
            </div>

            {/* CEO Card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group border-teal-500/20 ring-1 ring-teal-500/5">
              <div className="relative overflow-hidden bg-slate-100 h-96">
                <img
                  src="/Managing firectr and ceo.png"
                  alt="Sunil Jagdishprasad Mandhana - Managing Director & CEO"
                  className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-60" />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Sunil J. Mandhana</h3>
                      <p className="text-teal-600 text-xs font-semibold uppercase tracking-wider mt-0.5">Managing Director &amp; CEO</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Spearheads the strategic roadmap, quality control processes, and global expansion. Under his stewardship, the firm built state-of-the-art sourcing networks conforming to WHO-GMP standards and expanded into dedicated domestic and international distribution divisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Therapeutic Categories */}
      <section className="bg-white border-t border-slate-100 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="badge-teal mb-3">Therapeutic Areas</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Our Product Categories</h2>
            <p className="text-slate-500 text-sm mt-2">Comprehensive formulations across major therapeutic segments.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { emoji: '💊', name: 'Antibiotics' },
              { emoji: '🧫', name: 'Antifungals' },
              { emoji: '🩹', name: 'NSAIDs' },
              { emoji: '🫁', name: 'Gastrointestinal' },
              { emoji: '🦠', name: 'Anthelmintic' },
              { emoji: '❤️', name: 'Cardiovascular' },
              { emoji: '🧴', name: 'Dermal' },
              { emoji: '⚕️', name: 'Other Formulations' },
            ].map(({ emoji, name }) => (
              <div key={name} className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-center hover:border-teal-400 hover:bg-teal-50/50 transition-all card-hover">
                <div className="text-2xl mb-2">{emoji}</div>
                <p className="text-xs font-bold text-slate-700">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Why Partner with Us?</h2>
          <p className="text-slate-500 text-sm mt-2">Decades of expertise, innovation, and unwavering commitment to quality.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { icon: Shield, title: 'WHO-GMP Compliant', desc: 'Our Total Quality Management system strictly adheres to WHO GMP regulations, ensuring every product meets the highest standards.' },
            { icon: Users, title: 'Expert Technocrats', desc: 'A team of experienced and highly professional technocrats specializing in pharmaceutical formulations manufacturing.' },
            { icon: Award, title: 'Innovation Driven', desc: 'Our unique skill-set and pharma intellectual properties are always oriented towards developing novel scientific solutions.' },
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

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl transition-colors shadow-sm shadow-teal-600/20"
          >
            Get in Touch <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
