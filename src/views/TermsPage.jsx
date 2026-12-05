import React, { useEffect } from 'react';
import { FileCheck, Scale, Clock, Mail } from 'lucide-react';

const termsSections = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using the Neuravia website and services, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, please refrain from using our services.',
  },
  {
    title: '2. Scope of Services',
    body: 'Neuravia provides online mental wellness consultations, emotional support, and counselling sessions. Neuravia is not an emergency psychiatric or crisis intervention service. If you are experiencing a medical or psychiatric emergency, please contact your local emergency services or national helplines (KIRAN: 1800-599-0019 or 112) immediately.',
  },
  {
    title: '3. Eligibility',
    body: 'You must be at least 18 years of age to independently book sessions on Neuravia. Individuals under 18 may use the platform only with the consent and supervision of a parent or legal guardian.',
  },
  {
    title: '4. Booking, Rescheduling & Cancellations',
    body: 'Sessions can be booked online through our platform or via enquiry. You may reschedule or cancel a confirmed session up to 12 hours prior to the scheduled time by contacting our support team. Multi-session packages carry no expiration date unless otherwise stated.',
  },
  {
    title: '5. User Conduct',
    body: 'You agree to provide accurate contact information when submitting enquiries or bookings and to maintain respectful, appropriate conduct during all interactions with our care team and practitioners.',
  },
  {
    title: '6. Intellectual Property',
    body: 'All content, branding, logos, text, and design elements on this website are the intellectual property of Neuravia Mental Health Organisation and may not be copied, reproduced, or distributed without prior written permission.',
  },
  {
    title: '7. Limitation of Liability',
    body: 'While we strive to provide high-quality, compassionate care, Neuravia does not guarantee specific clinical outcomes. To the maximum extent permitted by law, Neuravia shall not be liable for any indirect, incidental, or consequential damages arising from the use of our platform.',
  },
  {
    title: '8. Governing Law',
    body: 'These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts in India.',
  },
];

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#fbfdfc] text-slate-800 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#00839a]/10 text-[#00839a] text-xs font-semibold uppercase tracking-wider mb-3">
            <Scale size={14} />
            <span>Legal &amp; Terms</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#083058] font-display tracking-tight mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-slate-500">
            Last Updated: December 2026 • Neuravia Mental Health Organisation
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-start gap-3">
            <FileCheck className="w-5 h-5 text-[#00839a] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#083058]">Transparent Policies</h2>
              <p className="text-xs text-slate-600 mt-1">Clear guidelines for bookings, rescheduling, and care.</p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#00839a] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#083058]">12-Hour Rescheduling</h2>
              <p className="text-xs text-slate-600 mt-1">Flexible rescheduling up to 12 hours before your slot.</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
          {termsSections.map((sec, idx) => (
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
