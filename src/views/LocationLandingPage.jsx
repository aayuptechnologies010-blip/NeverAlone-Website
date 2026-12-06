import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { locationPages } from '../lib/locationPagesData';
import EnquiryModal from '../components/EnquiryModal';

export default function LocationLandingPage() {
  const { city } = useParams();
  const loc = locationPages[city] || locationPages.india;
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [city]);

  return (
    <div className="min-h-screen bg-[#fbfdfc] text-slate-800 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#00839a]/10 text-[#00839a] text-xs font-semibold uppercase tracking-wider">
            <MapPin size={14} />
            <span>{loc.city} • Online Care</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#083058] font-display tracking-tight">
            {loc.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {loc.intro}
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

        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-[#083058] font-display">
            Why Choose Online Therapy in {loc.city}?
          </h2>
          <ul className="space-y-3">
            {loc.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                <CheckCircle2 size={18} className="text-[#00839a] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#083058]/5 border border-[#083058]/10 rounded-2xl p-6 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#00839a] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <strong>100% Online Service:</strong> All consultations in {loc.city} are conducted online via private, encrypted sessions. Neuravia is not an emergency psychiatric service; for immediate crisis support, please call KIRAN (1800-599-0019) or 112.
          </p>
        </div>
      </div>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        selectedPlan={{ name: `Online Therapy (${loc.city})`, price: '' }}
      />
    </div>
  );
}
