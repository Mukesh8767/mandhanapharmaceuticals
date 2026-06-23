'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Mail, Phone, MapPin, Send, Building, CheckCircle, Clock } from 'lucide-react';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const inquiryProduct = searchParams.get('inquiry') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: inquiryProduct ? `Inquiry for: ${inquiryProduct}` : '',
    message: inquiryProduct
      ? `We are interested in procuring ${inquiryProduct}. Please provide pricing, MOQ details, and delivery timelines.`
      : '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* Contact Cards */}
      <div className="lg:col-span-1 space-y-4">
        {[
          {
            icon: Building,
            title: 'Head Office',
            content: (
              <p className="text-sm text-slate-500 leading-relaxed">
                H.B. Town, Old Paradi Naka,<br />
                Nagpur – 440035,<br />
                Maharashtra, India
              </p>
            ),
          },
          {
            icon: Phone,
            title: 'Call / WhatsApp',
            content: (
              <div className="space-y-1">
                <a href="tel:+919373196884" className="block text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors">
                  +91-93731-96884
                </a>
                <a href="tel:+919403259238" className="block text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors">
                  +91-94032-59238
                </a>
                <a href="tel:+917555770730" className="block text-sm text-slate-500 hover:text-teal-700 transition-colors">
                  +91-75557-70730 (Office)
                </a>
              </div>
            ),
          },
          {
            icon: Mail,
            title: 'Email Us',
            content: (
              <div className="space-y-1">
                <a href="mailto:mandhanapharmaceuticals1990@gmail.com" className="block text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors break-all">
                  mandhanapharmaceuticals1990@gmail.com
                </a>
              </div>
            ),
          },
          {
            icon: Clock,
            title: 'Business Hours',
            content: (
              <div className="text-sm text-slate-500 space-y-0.5">
                <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                <p>Sunday: 10:00 AM – 2:00 PM</p>
              </div>
            ),
          },
        ].map(({ icon: Icon, title, content }) => (
          <div key={title} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex gap-4">
            <div className="h-10 w-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{title}</h4>
              {content}
            </div>
          </div>
        ))}
      </div>

      {/* Inquiry Form */}
      <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        {isSubmitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="h-16 w-16 rounded-full bg-teal-50 flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Inquiry Sent!</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
              Thank you for reaching out. Our exports desk will review your requirement and respond within 24 hours.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-2 text-xs font-bold text-teal-700 hover:underline transition-colors"
            >
              Send another inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Procurement Inquiry</h3>
              <p className="text-sm text-slate-500 mt-1">Describe your product requirements and our team will respond promptly.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'name', label: 'Your Name', placeholder: 'John Doe', type: 'text' },
                { name: 'email', label: 'Business Email', placeholder: 'name@company.com', type: 'email' },
                { name: 'phone', label: 'Phone Number', placeholder: '+1-123-456-7890', type: 'tel' },
                { name: 'company', label: 'Company Name', placeholder: 'Global Distributors Ltd', type: 'text' },
              ].map(({ name, label, placeholder, type }) => (
                <div key={name}>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    {label} {name !== 'company' && <span className="text-rose-500">*</span>}
                  </label>
                  <input
                    type={type}
                    name={name}
                    value={(formData as any)[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    required={name !== 'company'}
                    className="w-full text-sm rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 focus:bg-white transition-all"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Subject <span className="text-rose-500">*</span></label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Product Inquiry / Pricing Request / Export Documentation"
                required
                className="w-full text-sm rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Requirement Details <span className="text-rose-500">*</span></label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Specify: generic formulation names, strengths (e.g. 500mg, 1g), quantities, packaging types, port of delivery, and any compliance documentation needed."
                required
                className="w-full text-sm rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 focus:bg-white transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-300 text-white font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-teal-600/20 active:scale-[0.99]"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Inquiry
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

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
