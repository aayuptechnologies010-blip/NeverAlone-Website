import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { getApiUrl } from '../config/api';
import EnquiryModal from './EnquiryModal';

const defaultPlans = [
  {
    name: "First Session",
    price: "₹799",
    sessionsCount: 1,
    effective: "₹799 / session",
    savings: null,
    subtitle: "Start with one session.",
    badge: null,
    isBestValue: false,
    cta: "Book a Session — ₹799",
    features: [
      "Up to 50 minutes each",
      "Online sessions",
      "Confidential & private",
      "Flexible scheduling"
    ]
  },
  {
    name: "5 Session Plan",
    price: "₹3,200",
    sessionsCount: 5,
    effective: "₹640 / session",
    savings: "Save ₹795",
    subtitle: "Support for ongoing challenges.",
    badge: "POPULAR",
    isBestValue: false,
    cta: "Choose 5 Sessions",
    features: [
      "Up to 50 minutes each",
      "Online sessions",
      "Confidential & private",
      "Flexible scheduling"
    ]
  },
  {
    name: "10 Session Plan",
    price: "₹6,000",
    sessionsCount: 10,
    effective: "₹600 / session",
    savings: "Save ₹1,990",
    subtitle: "Comprehensive deep progress.",
    badge: "BEST VALUE",
    isBestValue: true,
    cta: "Choose 10 Sessions",
    features: [
      "Up to 50 minutes each",
      "Online sessions",
      "Confidential & private",
      "Flexible scheduling"
    ]
  },
  {
    name: "16 Session Plan",
    price: "₹10,000",
    sessionsCount: 16,
    effective: "₹625 / session",
    savings: "Save ₹2,784",
    subtitle: "Long-term healing & consistency.",
    badge: null,
    isBestValue: false,
    cta: "Choose 16 Sessions",
    features: [
      "Up to 50 minutes each",
      "Online sessions",
      "Confidential & private",
      "Flexible scheduling"
    ]
  },
  {
    name: "24 Session Plan",
    price: "₹12,500",
    sessionsCount: 24,
    effective: "₹521 / session",
    savings: "Save ₹6,676",
    subtitle: "Complete personal transformation.",
    badge: null,
    isBestValue: false,
    cta: "Choose 24 Sessions",
    features: [
      "Up to 50 minutes each",
      "Online sessions",
      "Confidential & private",
      "Flexible scheduling"
    ]
  }
];

const PLANS_CACHE_KEY = 'neuravia_plans_cache_v1';

const Pricing = ({ isPageHeading = false }) => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enquiryPlan, setEnquiryPlan] = useState(null);

  useEffect(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(PLANS_CACHE_KEY) || 'null');
      if (Array.isArray(cached) && cached.length > 0) {
        setPlans(cached);
        setLoading(false);
      }
    } catch (e) {}

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const fetchPlans = async () => {
      try {
        const apiUrl = getApiUrl();
        const res = await fetch(`${apiUrl}/plans`, { signal: controller.signal });
        const json = await res.json();
        if (json.success && json.data?.length > 0) {
          const mapped = json.data.map(p => ({
            name: p.name,
            price: `₹${Number(p.price).toLocaleString()}`,
            sessionsCount: p.sessionsCount,
            effective: p.effectivePrice,
            savings: p.savings,
            subtitle: p.subtitle,
            badge: p.badge,
            isBestValue: p.isBestValue,
            cta: p.sessionsCount === 1 ? `Book a Session — ₹${Number(p.price).toLocaleString()}` : `Choose ${p.sessionsCount} Sessions`,
            features: p.features || [
              "Up to 50 minutes each",
              "Online sessions",
              "Confidential & private",
              "Flexible scheduling"
            ]
          }));
          setPlans(mapped);
          try {
            localStorage.setItem(PLANS_CACHE_KEY, JSON.stringify(mapped));
          } catch (e) {}
        } else {
          setPlans(prev => (prev.length > 0 ? prev : defaultPlans));
        }
      } catch (err) {
        setPlans(prev => (prev.length > 0 ? prev : defaultPlans));
      } finally {
        clearTimeout(timeoutId);
        setLoading(false);
      }
    };
    fetchPlans();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <section id="pricing" className="py-8 sm:py-10 bg-[#fbfdfc] border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-block px-3 py-1 rounded-full bg-[#00839a]/10 text-[#00839a] text-xs font-semibold uppercase tracking-wider mb-3">
            Simple & Transparent Pricing
          </div>
          {isPageHeading ? (
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#083058] tracking-tight font-display mb-3">
              Affordable Online Therapy Plans &amp; Pricing in India
            </h1>
          ) : (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#083058] tracking-tight font-display mb-3">
              Professional Support, Made Accessible.
            </h2>
          )}
          <p className="text-slate-600 text-sm sm:text-base">
            Start with one session or choose a plan that supports your longer journey.
          </p>
        </div>

        {/* Auto-Sliding Plans Carousel (duplicates if needed for smooth infinite slide) */}
        {loading ? (
          <div className="flex gap-5 overflow-hidden py-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-[280px] sm:w-[300px] h-[340px] shrink-0 rounded-2xl bg-slate-100 animate-pulse border border-slate-200/60" />
            ))}
          </div>
        ) : (
        <div className="relative overflow-hidden py-4">
          <motion.div
            className="flex gap-5 items-stretch w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: Math.max(18, plans.length * 6),
                ease: 'linear',
              },
            }}
          >
            {(plans.length === 1 ? [...plans, ...plans, ...plans, ...plans] : [...plans, ...plans]).map((plan, index) => {
            const isBest = plan.isBestValue;
            return (
              <div
                key={index}
                className={`relative w-[280px] sm:w-[300px] shrink-0 rounded-2xl p-6 text-left flex flex-col justify-between transition-all ${
                  isBest
                    ? 'bg-white border-2 border-[#00839a] shadow-xl ring-4 ring-[#00839a]/10'
                    : 'bg-white border border-slate-200/80 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Badges */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase shadow-sm ${
                        isBest
                          ? 'bg-[#00839a] text-white'
                          : 'bg-[#083058] text-white'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-bold text-[#083058] mb-1">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mb-4 min-h-[1.2rem]">{plan.subtitle}</p>

                  {/* Price */}
                  <div className="mb-4 pb-4 border-b border-slate-100">
                    <div className="flex items-baseline space-x-1">
                      <span className="text-3xl font-extrabold text-[#083058]">{plan.price}</span>
                      <span className="text-xs text-slate-500 font-medium">/ {plan.sessionsCount} {plan.sessionsCount === 1 ? 'session' : 'sessions'}</span>
                    </div>
                    
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="text-[#00839a] font-semibold">{plan.effective}</span>
                      {plan.savings && (
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold text-[11px]">
                          {plan.savings}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-6 text-xs text-slate-600">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-2">
                        <Check size={14} className="text-[#00839a] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setEnquiryPlan(plan)}
                    className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-center block transition-all cursor-pointer ${
                      isBest
                        ? 'bg-[#083058] hover:bg-[#0c4a6e] text-white shadow-md'
                        : 'bg-slate-50 hover:bg-slate-100 text-[#083058] border border-slate-200'
                    }`}
                  >
                    Book Enquiry
                  </button>
                </div>
              </div>
            );
          })}
          </motion.div>
        </div>
        )}

        {/* Footnote reassurance */}
        <div className="mt-12 text-center text-xs text-slate-500 max-w-xl mx-auto">
          All session packages include flexible rollover, verified certified therapists, and confidential online audio/video slots.
        </div>

      </div>
      <EnquiryModal
        isOpen={Boolean(enquiryPlan)}
        onClose={() => setEnquiryPlan(null)}
        selectedPlan={enquiryPlan}
      />
    </section>
  );
};

export default Pricing;
