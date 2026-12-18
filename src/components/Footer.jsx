import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { getApiUrl } from '../config/api';

const logo = '/logo.png';

const Footer = () => {
  const [seoPages, setSeoPages] = useState([]);

  useEffect(() => {
    fetch(`${getApiUrl()}/seo`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          setSeoPages(json.data.filter((p) => p.status === 'published' && !p.noIndex));
        }
      })
      .catch(() => {});
  }, []);
  return (
    <footer className="bg-gradient-to-b from-[#083058] to-[#041d38] text-white pt-16 pb-8 border-t-4 border-[#00839a] relative z-10 overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00839a]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4 text-left">
            <Link to="/" className="inline-block">
              <div className="bg-white rounded-2xl p-2.5 inline-flex items-center shadow-md">
                <img src={logo} alt="Neuravia Logo" className="h-10 w-auto object-contain" />
              </div>
            </Link>
            <div>
              <p className="text-xs text-teal-300 font-bold uppercase tracking-widest">
                Mental Health Organisation
              </p>
              <p className="text-sm text-slate-300 italic font-serif mt-1">
                "Where Minds Find Peace."
              </p>
            </div>

            <div className="space-y-2 pt-1 text-sm">
              <a
                href="mailto:neuravia.support@gmail.com"
                className="flex items-center gap-2 text-slate-200 hover:text-teal-300 transition-colors"
              >
                <Mail size={15} className="text-teal-300 shrink-0" />
                <span>neuravia.support@gmail.com</span>
              </a>
              <a
                href="tel:+918957382813"
                className="flex items-center gap-2 text-slate-200 hover:text-teal-300 transition-colors"
              >
                <Phone size={15} className="text-teal-300 shrink-0" />
                <span>+91 89573 82813</span>
              </a>
            </div>

            {/* Social Icons in Original Brand Colors */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.linkedin.com/company/145561623/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
              <a
                href="https://www.instagram.com/the__neuravia?evlk=MWcwZGt5MzdycTU1Yg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61597235523962"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/></svg>
              </a>
              <a
                href="https://x.com/Neuraviaorg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform border border-white/15"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href="https://www.threads.com/@the__neuravia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads"
                className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform border border-white/15"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-left space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-300">Quick Links</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/" className="hover:text-white hover:translate-x-1 inline-block transition-all">Home</Link></li>
              <li><Link to="/about" className="hover:text-white hover:translate-x-1 inline-block transition-all">About Us</Link></li>
              <li><Link to="/pricing" className="hover:text-white hover:translate-x-1 inline-block transition-all">Pricing Plans</Link></li>
              <li><Link to="/#how-it-works" className="hover:text-white hover:translate-x-1 inline-block transition-all">How It Works</Link></li>
              <li><Link to="/#faq" className="hover:text-white hover:translate-x-1 inline-block transition-all">FAQ</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="text-left space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-300">Support</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all">Contact Us</Link></li>
              <li><Link to="/book" className="hover:text-white hover:translate-x-1 inline-block transition-all">Book a Session</Link></li>
              <li><Link to="/faq" className="hover:text-white hover:translate-x-1 inline-block transition-all">Help Center</Link></li>
              <li><Link to="/safety" className="hover:text-white hover:translate-x-1 inline-block transition-all">Safety &amp; Privacy</Link></li>
            </ul>
          </div>

          {/* Legal & Care Card */}
          <div className="text-left space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-300">Legal &amp; Care</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/privacy" className="hover:text-white hover:translate-x-1 inline-block transition-all">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white hover:translate-x-1 inline-block transition-all">Terms &amp; Conditions</Link></li>
              <li><Link to="/safety" className="hover:text-white hover:translate-x-1 inline-block transition-all">Safety &amp; Confidentiality</Link></li>
            </ul>
            <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
                <ShieldCheck size={15} />
                <span>Ready to talk?</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Book a confidential 1-on-1 session at your convenience.
              </p>
              <Link
                to="/book"
                className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-teal-300 transition-colors pt-1"
              >
                <span>Book Now</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Dynamic SEO Pages Directory */}
        {seoPages.length > 0 && (
          <div className="py-6 border-b border-white/10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-300 mb-3">
              Explore Pages
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {seoPages.map((p) => (
                <Link
                  key={p._id || p.path}
                  to={p.path}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-slate-200 hover:text-white transition-colors"
                >
                  {p.seoTitle || p.path}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 gap-4">
          <p>© 2026 Neuravia Mental Health Organisation. All Rights Reserved.</p>
          <p className="text-slate-300 font-medium">Private • Confidential • Compassionate Care</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
