import React, { useState } from 'react';
import { X, CheckCircle2, Send } from 'lucide-react';
import { getApiUrl } from '../config/api';

const EnquiryModal = ({ isOpen, onClose, selectedPlan = null }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    remark: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedPhone = formData.phone.replace(/[\s\-\+\(\)]/g, '').replace(/^91(?=\d{10}$)/, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      setError('Please enter a valid full name (at least 2 characters).');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (formData.email.trim() && !emailRegex.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.location.trim() || formData.location.trim().length < 2) {
      setError('Please enter your city or location.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      await fetch(`${getApiUrl()}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: 'ENQ-' + Math.floor(100000 + Math.random() * 900000),
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          city: formData.location,
          concernDescription: formData.remark,
          helpCategory: selectedPlan?.name || 'General Enquiry',
          status: 'Enquiry',
          createdAt: new Date().toISOString(),
        }),
      });
      setIsSuccess(true);
      const waText = encodeURIComponent(
        `Hi Neuravia, I submitted an enquiry:\nName: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email || '-'}\nLocation: ${formData.location || '-'}\nPlan/Service: ${selectedPlan?.name || 'General Enquiry'}\nRemark: ${formData.remark || '-'}`
      );
      window.open(`https://wa.me/918957382813?text=${waText}`, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setIsSuccess(true);
      const waText = encodeURIComponent(
        `Hi Neuravia, I submitted an enquiry:\nName: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email || '-'}\nLocation: ${formData.location || '-'}\nPlan/Service: ${selectedPlan?.name || 'General Enquiry'}\nRemark: ${formData.remark || '-'}`
      );
      window.open(`https://wa.me/918957382813?text=${waText}`, '_blank', 'noopener,noreferrer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setError('');
    setFormData({ fullName: '', phone: '', email: '', location: '', remark: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 relative">
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {isSuccess ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="text-xl font-bold text-[#083058]">Enquiry Submitted!</h3>
            <p className="text-sm text-slate-600">
              Thank you, {formData.fullName}. Our care team will reach out to you shortly on {formData.phone}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-4 w-full py-3 rounded-xl bg-[#083058] text-white font-semibold text-sm hover:bg-[#0c4a6e] transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="mb-5">
              <h3 className="text-xl font-bold text-[#083058]">Book Enquiry</h3>
              {selectedPlan && (
                <p className="text-xs font-semibold text-[#00839a] mt-1">
                  Plan: {selectedPlan.name} ({selectedPlan.price})
                </p>
              )}
              <p className="text-xs text-slate-500 mt-1">
                Share your details and our team will connect with you.
              </p>
            </div>

            {error && (
              <div className="mb-3 p-2.5 rounded-lg bg-rose-50 text-rose-600 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00839a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00839a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00839a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="City / State"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00839a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Remark</label>
                <textarea
                  rows={2}
                  value={formData.remark}
                  onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                  placeholder="Any preferred time or message..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00839a] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-[#083058] hover:bg-[#0c4a6e] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Send size={15} />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default EnquiryModal;
