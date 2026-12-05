import React, { useEffect } from 'react';
import { ShieldCheck, Lock, EyeOff, FileText, Mail } from 'lucide-react';

const sections = [
  {
    title: '1. Information We Collect',
    body: 'When you book a session, submit an enquiry, or contact Neuravia, we collect only the information necessary to provide our mental wellness services: your name, phone number, email address, city/location, and any brief concern notes you voluntarily share.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'Your information is used strictly to schedule and coordinate your 1-on-1 consultations, send booking confirmations or reminders, respond to your support enquiries, and improve the quality and safety of our platform. We never sell, rent, or trade your personal data to third-party advertisers.',
  },
  {
    title: '3. Session Confidentiality & Exceptions',
    body: 'All conversations and details shared during your sessions are treated as strictly confidential in accordance with professional mental health ethics. Exceptions apply only where required by law — such as imminent risk of self-harm, harm to others, or a valid court order.',
  },
  {
    title: '4. Data Security & Storage',
    body: 'We implement industry-standard technical and organizational safeguards, including encrypted HTTPS connections and restricted access controls, to protect your personal information from unauthorized access, disclosure, or misuse.',
  },
  {
    title: '5. Cookies & Analytics',
    body: 'Neuravia uses essential cookies and privacy-respecting analytics to ensure smooth website performance, remember your preferences, and understand aggregate traffic patterns without identifying individual users.',
  },
  {
    title: '6. Your Rights & Data Deletion',
    body: 'You have the right to request access to, correction of, or deletion of your personal data at any time. To exercise these rights, please write to us at neuravia.support@gmail.com and our team will process your request promptly.',
  },
  {
    title: '7. Updates to This Policy',
    body: 'We may update this Privacy Policy periodically to reflect changes in our practices or applicable Indian laws. Any updates will be posted on this page with a revised effective date.',
  },
];

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#fbfdfc] text-slate-800 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#00839a]/10 text-[#00839a] text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck size={14} />
            <span>Legal &amp; Privacy</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#083058] font-display tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500">
            Last Updated: December 2026 • Neuravia Mental Health Organisation
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#00839a] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#083058]">Encrypted Access</h2>
              <p className="text-xs text-slate-600 mt-1">All communications are protected over HTTPS.</p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-start gap-3">
            <EyeOff className="w-5 h-5 text-[#00839a] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#083058]">Zero Data Selling</h2>
              <p className="text-xs text-slate-600 mt-1">We never sell or share your personal details.</p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-start gap-3">
            <FileText className="w-5 h-5 text-[#00839a] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#083058]">Full Control</h2>
              <p className="text-xs text-slate-600 mt-1">Request data deletion anytime via email.</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
          {sections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <h2 className="text-lg sm:text-xl font-bold text-[#083058] font-display">
                {sec.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
              <Mail size={16} className="text-[#00839a]" />
              <span>Questions? Email us at</span>
              <a href="mailto:neuravia.support@gmail.com" className="text-[#00839a] font-bold hover:underline">
                neuravia.support@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
