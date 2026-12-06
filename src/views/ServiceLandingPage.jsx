import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { servicePages } from '../lib/servicePagesData';
import EnquiryModal from '../components/EnquiryModal';

export default function ServiceLandingPage() {
  const { slug } = useParams();
  const service = servicePages[slug] || servicePages['online-therapy'];
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#fbfdfc] text-slate-800 pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#00839a]/10 text-[#00839a] text-xs font-semibold uppercase tracking-wider">
            Neuravia Care
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#083058] font-display tracking-tight">
            {service.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {service.intro}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className="px-7 py-3.5 rounded-xl bg-[#083058] hover:bg-[#0c4a6e] text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Book Enquiry</span>
              <ArrowRight size={16} />
            </button>
            <Link
              to="/pricing"
              className="px-7 py-3.5 rounded-xl bg-white border border-slate-200 text-[#083058] hover:bg-slate-50 font-semibold text-sm"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-[#083058] font-display">Who Is This Suitable For?</h2>
            <ul className="space-y-3">
              {service.suitableFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle2 size={18} className="text-[#00839a] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-[#083058] font-display">How It Works</h2>
            <ol className="space-y-3">
              {service.howItWorks.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="w-6 h-6 rounded-full bg-[#083058] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {service.faqs?.length > 0 && (
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-bold text-[#083058] font-display">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {service.faqs.map((f, idx) => (
                <div key={idx} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                  <h3 className="text-base font-bold text-[#083058] mb-1">{f.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-[#083058]/5 border border-[#083058]/10 rounded-2xl p-6 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#00839a] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <strong>Confidentiality &amp; Crisis Note:</strong> All consultations are strictly confidential. Neuravia is not an emergency psychiatric service; for immediate crisis support, please call KIRAN (1800-599-0019) or 112.
          </p>
        </div>

        {service.related?.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#083058] font-display">Related Services</h2>
            <div className="flex flex-wrap gap-3">
              {service.related.map((relSlug) => {
                const rel = servicePages[relSlug];
                if (!rel) return null;
                return (
                  <Link
                    key={relSlug}
                    to={`/services/${relSlug}`}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-[#083058] hover:border-[#00839a] transition-colors"
                  >
                    {rel.h1}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        selectedPlan={{ name: service.h1, price: '' }}
      />
    </div>
  );
}
