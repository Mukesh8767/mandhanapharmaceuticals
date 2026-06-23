import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, Award, ClipboardCheck, FileText, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certifications & Licenses | Mandhana Pharmaceuticals Nagpur',
  description: 'View the Drug Distribution Licenses (20B/MH/NAG/169674, 21B/MH/NAG/169675), GST (27ABFPM0767A1ZU), and WHO-GMP compliance credentials of Mandhana Pharmaceuticals, Nagpur.',
};

const credentials = [
  {
    title: 'WHO-GMP Compliant Sourcing',
    desc: 'All formulations sourced exclusively from manufacturers holding valid World Health Organization Good Manufacturing Practices (WHO-GMP) certification. Our Total Quality Management system strictly adheres to WHO-GMP regulations.',
    status: 'Verified',
    color: 'teal',
  },
  {
    title: 'Drug Distribution License – 20B/MH/NAG/169674',
    desc: 'Issued by the Drug Control Authority, Maharashtra. License No. 20B/MH/NAG/169674 authorizes retail sale of drugs as per Schedule C & C1 and Schedule H.',
    status: 'Licensed',
    color: 'blue',
  },
  {
    title: 'Drug Distribution License – 21B/MH/NAG/169675',
    desc: 'Issued by the Drug Control Authority, Maharashtra. License No. 21B/MH/NAG/169675 authorizes wholesale distribution of scheduled pharmaceutical formulations.',
    status: 'Licensed',
    color: 'blue',
  },
  {
    title: 'GST Registration – 27ABFPM0767A1ZU',
    desc: 'Registered under the Goods & Services Tax Act. GSTIN: 27ABFPM0767A1ZU. State code 27 (Maharashtra). All invoices issued with valid GST compliance.',
    status: 'Active',
    color: 'teal',
  },
];

const controls = [
  {
    title: 'Certificate of Analysis (COA)',
    desc: 'Provided with every batch shipment. Precise chemical analysis, composition weights, and biological test results matching active pharmacopoeia standards (IP/BP/USP).',
    icon: FileText,
  },
  {
    title: 'CTD / eCTD Dossiers',
    desc: 'Complete Common Technical Document dossiers enabling global drug registration filings with health ministries and regulatory bodies.',
    icon: ClipboardCheck,
  },
];

export default function Certifications() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <p className="badge-teal mx-auto">Quality & Compliance</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Certifications & Standards
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Our pharmaceutical distribution licenses, international compliance protocols, and quality validation credentials.
          </p>
        </div>
      </div>

      {/* Badge Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, title: 'Quality Assurance', desc: 'Every product batch goes through systematic documentation review and COA validation prior to dispatch.' },
            { icon: Award, title: 'Strict Compliance', desc: 'Fully aligned with international drug regulatory guidelines, supporting registration globally.' },
            { icon: ClipboardCheck, title: 'Reliable Dossiers', desc: 'Providing CTD/eCTD, COPP, FSC, and all essential product clearance documentation.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm text-center card-hover">
              <div className="h-12 w-12 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials Table */}
      <section className="bg-white border-t border-b border-slate-100 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-900 text-center mb-10">
            Verification & Registration Credentials
          </h2>
          <div className="bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-200">
              {credentials.map(({ title, desc, status }) => (
                <div key={title} className="p-6 sm:flex justify-between items-start gap-6 hover:bg-white transition-colors">
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-teal-500 shrink-0" />
                      <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed ml-4">{desc}</p>
                  </div>
                  <div className="mt-3 sm:mt-0 shrink-0">
                    <span className="inline-flex items-center gap-1.5 badge-teal">
                      <CheckCircle2 className="h-3 w-3" /> {status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Batch Controls */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900">Batch Quality Control Protocols</h2>
          <p className="text-sm text-slate-500">We enforce strict documentation and testing on every dispatch.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {controls.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex gap-4 card-hover">
              <div className="h-10 w-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">{title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl transition-colors shadow-sm shadow-teal-600/20"
          >
            Request Compliance Documents <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
