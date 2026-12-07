import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, UserCheck, ShieldCheck, ArrowLeft, ArrowRight, Eye, Heart, Share2 } from 'lucide-react';
import { getApiUrl } from '../config/api';
import EnquiryModal from '../components/EnquiryModal';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    if (!blog?._id || liked) return;
    setLiked(true);
    setBlog((prev) => ({ ...prev, likes: (prev.likes || 0) + 1 }));
    try {
      await fetch(`${getApiUrl()}/blogs/${blog._id}/like`, { method: 'POST' });
    } catch (e) {}
  };

  const handleShare = async () => {
    if (!blog?._id) return;
    setBlog((prev) => ({ ...prev, shares: (prev.shares || 0) + 1 }));
    try {
      await fetch(`${getApiUrl()}/blogs/${blog._id}/share`, { method: 'POST' });
    } catch (e) {}
    if (navigator.share) {
      navigator.share({ title: blog.title, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    fetch(`${getApiUrl()}/blogs/${slug}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) setBlog(json.data);
        else setBlog(null);
      })
      .catch(() => setBlog(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fbfdfc] pt-28 pb-16 px-4 max-w-3xl mx-auto">
        <div className="h-10 w-2/3 bg-slate-100 rounded-xl animate-pulse mb-4" />
        <div className="h-64 bg-slate-100 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#fbfdfc] pt-28 pb-16 px-4 text-center max-w-xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-[#083058]">Article Not Found</h1>
        <p className="text-sm text-slate-600">The article you are looking for is unavailable.</p>
        <Link to="/blog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#083058] text-white text-sm font-semibold">
          <ArrowLeft size={15} />
          <span>Back to Articles</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[#fbfdfc] text-slate-800 pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00839a] hover:underline">
          <ArrowLeft size={14} />
          <span>All Articles</span>
        </Link>

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#00839a]/10 text-[#00839a] text-xs font-semibold uppercase tracking-wider">
            {blog.category || 'Mental Wellness'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#083058] font-display leading-tight">
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
            <span>By <strong className="text-slate-700">{blog.authorName || 'Neuravia Editorial Team'}</strong></span>
            {blog.reviewerName && (
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <UserCheck size={14} />
                Reviewed by <strong>{blog.reviewerName}</strong>
              </span>
            )}
            {blog.publishedAt && (
              <span className="inline-flex items-center gap-1">
                <Calendar size={14} />
                {new Date(blog.publishedAt).toLocaleDateString('en-IN')}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Eye size={14} />
              {blog.views || 0} views
            </span>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleLike}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                liked ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart size={14} className={liked ? 'fill-rose-500 text-rose-500' : ''} />
              <span>{blog.likes || 0} Likes</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Share2 size={14} />
              <span>{blog.shares || 0} Shares</span>
            </button>
          </div>
        </header>

        {blog.featuredImage && (
          <img
            src={blog.featuredImage}
            alt={blog.title}
            className="w-full max-h-[380px] object-cover rounded-2xl border border-slate-200/80 shadow-sm"
          />
        )}

        <div
          className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm prose prose-slate max-w-none text-sm sm:text-base leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#083058] [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#083058] [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_a]:text-[#00839a] [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {blog.references?.length > 0 && (
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-2">
            <h2 className="text-sm font-bold text-[#083058]">References &amp; Sources</h2>
            <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1">
              {blog.references.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-[#083058] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold">Need Someone to Talk To?</h2>
            <p className="text-xs sm:text-sm text-slate-300">Book a confidential 1-on-1 consultation with Neuravia.</p>
          </div>
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className="px-6 py-3 rounded-xl bg-[#00839a] hover:bg-[#009cb8] text-white text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Book Enquiry</span>
            <ArrowRight size={15} />
          </button>
        </div>

        <div className="flex items-start gap-2.5 text-xs text-slate-500">
          <ShieldCheck size={16} className="text-[#00839a] shrink-0 mt-0.5" />
          <p>
            Disclaimer: This article is for informational purposes only and is not a substitute for emergency psychiatric care. For immediate crisis support, call KIRAN (1800-599-0019) or 112.
          </p>
        </div>
      </div>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        selectedPlan={{ name: blog.title, price: '' }}
      />
    </article>
  );
}
