import Link from 'next/link';

export const metadata = {
  title: 'Delete Account & Data | Neuravia',
  description:
    'Request deletion of your Neuravia account and associated personal data. Review what data is deleted, retention policies, and support contact details.',
  alternates: {
    canonical: 'https://www.theneuravia.com/delete-account',
  },
};

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen bg-[#fbfdfc] text-[#083058] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00839a]">
            Neuravia — Aayup Technologies
          </p>
          <h1 className="text-3xl font-extrabold text-[#083058] mt-2">
            Account &amp; Data Deletion Request
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            This page explains how users of the <strong>Neuravia</strong> mobile app (package:{' '}
            <code>aayup.technologies.neuravia</code>) and website can request permanent deletion of
            their account and associated personal data.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#083058]">
            How to Request Account Deletion
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
            <li>
              Send an email to{' '}
              <a
                href="mailto:neuravia.support@gmail.com?subject=Account%20Deletion%20Request%20-%20Neuravia"
                className="text-[#00839a] font-semibold underline"
              >
                neuravia.support@gmail.com
              </a>{' '}
              with the subject line <strong>&ldquo;Account Deletion Request - Neuravia&rdquo;</strong>.
            </li>
            <li>
              Include your registered <strong>Full Name</strong>, <strong>Phone Number</strong>,
              and <strong>Email Address</strong> used in the Neuravia app.
            </li>
            <li>
              Our support team will verify your identity via your registered phone/email and process
              the deletion within <strong>7 business days</strong>. You will receive a confirmation
              email once completed.
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#083058]">
            Data Deleted vs. Data Retained
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>Deleted Immediately Upon Verification:</strong> Your user profile (name,
              email, phone number, profile preferences), login credentials/OTP tokens, and active
              session/app preferences.
            </li>
            <li>
              <strong>Retained for Legal &amp; Accounting Compliance:</strong> Payment invoices and
              transaction records (if any) are retained for up to <strong>7 years</strong> as
              required under applicable Indian tax and financial regulations, after which they are
              permanently purged.
            </li>
          </ul>
        </section>

        <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-sm text-slate-700 space-y-1">
          <p className="font-bold text-[#083058]">Need Immediate Assistance?</p>
          <p>
            Email:{' '}
            <a href="mailto:neuravia.support@gmail.com" className="text-[#00839a] underline">
              neuravia.support@gmail.com
            </a>
          </p>
          <p>Phone: +91 89573 82813</p>
          <p className="pt-2">
            <Link href="/privacy" className="text-[#00839a] font-semibold underline">
              Read Full Privacy Policy →
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
