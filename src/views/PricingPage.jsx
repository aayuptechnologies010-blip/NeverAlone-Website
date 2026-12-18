import React, { useEffect } from 'react';
import Pricing from '../components/Pricing';
import WhyNeuravia from '../components/WhyNeuravia';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';
import EmergencySupport from '../components/EmergencySupport';

const PricingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#fbfdfc] text-slate-800 min-h-screen pt-16">
      <div className="pt-8">
        <Pricing isPageHeading />
        <section className="py-10 bg-white border-b border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#083058] font-display">
              How Do Neuravia Therapy Plans Work?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every Neuravia plan includes confidential 1-on-1 online consultations lasting up to 50 minutes per session. You can start with a First Session (₹799) or choose a multi-session package (5 Sessions ₹3,200, 10 Sessions ₹6,000, 16 Sessions ₹10,000, or 24 Sessions ₹12,500) with discounted per-session rates and no expiration date.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-[#fbfdfc] border border-slate-200/80">
                <h3 className="text-base font-bold text-[#083058] mb-2">Who Are These Plans Suitable For?</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our plans are designed for adults seeking support for stress, anxiety, relationship challenges, burnout, or personal growth. Neuravia is not an emergency psychiatric service; for urgent crisis support, please contact national helplines such as KIRAN (1800-599-0019) or 112.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#fbfdfc] border border-slate-200/80">
                <h3 className="text-base font-bold text-[#083058] mb-2">Rescheduling &amp; Privacy Standards</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Sessions can be rescheduled up to 12 hours before your scheduled slot. All consultations are conducted over encrypted connections and protected under professional confidentiality ethics.
                </p>
              </div>
            </div>
          </div>
        </section>
        <WhyNeuravia />
        <FAQ />
        <FinalCTA />
        <EmergencySupport />
      </div>
    </div>
  );
};

export default PricingPage;
