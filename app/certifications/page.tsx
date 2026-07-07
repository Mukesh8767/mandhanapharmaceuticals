import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, Award, ClipboardCheck, FileText, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certifications & Licenses | Mandhana Pharmaceuticals Nagpur',
  description: 'View the Drug Distribution Licenses (20B/MH/NAG/169674, 21B/MH/NAG/169675), GST (27ABFPM0767A1ZU), IndiaMART Trust Seal, and WHO-GMP compliance credentials of Mandhana Pharmaceuticals, Nagpur.',
};

const credentials = [
  {
    title: 'WHO-GMP Compliant Sourcing',
    desc: 'All formulations sourced exclusively from manufacturers holding valid World Health Organization Good Manufacturing Practices (WHO-GMP) certification. Our Total Quality Management system strictly adheres to WHO-GMP regulations.',
    status: 'Verified',
    color: 'teal',
    file: null,
  },
  {
    title: 'Drug Distribution License – 20B/MH/NAG/169674',
    desc: 'Issued by the Drug Control Authority, Food & Drugs Administration (FDA), Maharashtra. License No. 20B/MH/NAG/169674 authorizes retail/wholesale supply of drugs as per Schedule C & C1.',
    status: 'Licensed',
    color: 'blue',
    file: '/FDA LICENCE renewal .pdf',
  },
  {
    title: 'Drug Distribution License – 21B/MH/NAG/169675',
    desc: 'Issued by the Drug Control Authority, Food & Drugs Administration (FDA), Maharashtra. License No. 21B/MH/NAG/169675 authorizes wholesale distribution of scheduled pharmaceutical formulations.',
    status: 'Licensed',
    color: 'blue',
    file: '/FDA LICENCE renewal .pdf',
  },
  {
    title: 'GST Registration – 27ABFPM0767A1ZU',
    desc: 'Registered under the Goods & Services Tax Act. GSTIN: 27ABFPM0767A1ZU. State code 27 (Maharashtra). All invoices issued with valid GST compliance.',
    status: 'Active',
    color: 'teal',
    file: '/GST CERTIFICET MANDHANA.pdf',
  },
  {
    title: 'Import Export Code (IEC) – DGFT',
    desc: 'Registered with the Directorate General of Foreign Trade (DGFT), Ministry of Commerce & Industry, Government of India. Authorizes global shipping and exports.',
    status: 'Active',
    color: 'blue',
    file: '/IEC RENEWAL.pdf',
  },
  {
    title: 'IndiaMART Trust Seal Verification',
    desc: 'Certified as an IndiaMART Verified Seller with the prestigious Trust Seal, validating our physical location, registration legitimacy, and operational reliability.',
    status: 'Verified',
    color: 'teal',
    file: '/TrustSeal_certificate (5).pdf',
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
              {credentials.map(({ title, desc, status, file }) => (
                <div key={title} className="p-6 sm:flex justify-between items-start gap-6 hover:bg-white transition-colors">
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-teal-500 shrink-0" />
                      <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed ml-4">{desc}</p>
                    {file && (
                      <div className="ml-4 pt-1">
                        <a
                          href={file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline transition-all"
                        >
                          <FileText className="h-3.5 w-3.5" /> View Certificate (PDF)
                        </a>
                      </div>
                    )}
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

      {/* Official Documents Downloads */}
      <section className="bg-slate-100/50 border-b border-slate-200 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-900 text-center mb-2">
            Regulatory & Verification Downloads
          </h2>
          <p className="text-sm text-slate-500 text-center mb-10 max-w-lg mx-auto">
            Directly access, view, or download copies of our official licenses and registrations below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'FDA Drug Licenses',
                subtitle: 'Form 20B & 21B Renewal',
                path: '/FDA LICENCE renewal .pdf',
                size: '225 KB',
              },
              {
                name: 'GST Certificate',
                subtitle: 'Tax Registration Certificate',
                path: '/GST CERTIFICET MANDHANA.pdf',
                size: '76 KB',
              },
              {
                name: 'IEC Export Code',
                subtitle: 'Import Export Code Renewal',
                path: '/IEC RENEWAL.pdf',
                size: '63 KB',
              },
              {
                name: 'IndiaMART Trust Seal',
                subtitle: 'Verified Seller Certificate',
                path: '/TrustSeal_certificate (5).pdf',
                size: '66 KB',
              },
            ].map((doc) => (
              <div key={doc.name} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group">
                <div>
                  <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-all">
                    <FileText className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{doc.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{doc.subtitle}</p>
                  <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-slate-500 bg-slate-50 py-1 px-2.5 rounded-lg w-fit">
                    <span>PDF Document</span>
                    <span className="h-1 w-1 rounded-full bg-slate-300" />
                    <span>{doc.size}</span>
                  </div>
                </div>
                <div className="mt-6">
                  <a
                    href={doc.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm active:scale-95"
                  >
                    View PDF Document
                  </a>
                </div>
              </div>
            ))}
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
