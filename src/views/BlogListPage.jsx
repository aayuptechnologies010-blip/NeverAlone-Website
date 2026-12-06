import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import { getApiUrl } from '../config/api';

export default function BlogListPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`${getApiUrl()}/blogs`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          setBlogs(json.data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(blogs.map((b) => b.category).filter(Boolean)))];
  const filtered = selectedCategory === 'All' ? blogs : blogs.filter((b) => b.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#fbfdfc] text-slate-800 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#00839a]/10 text-[#00839a] text-xs font-semibold uppercase tracking-wider">
            <BookOpen size={14} />
            <span>Neuravia Journal</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#083058] font-display tracking-tight">
            Mental Health &amp; Wellbeing Articles
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Evidence-informed guides on stress, anxiety, relationships, and emotional resilience.
          </p>
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#083058] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-72 rounded-2xl bg-slate-100 animate-pulse border border-slate-200/60" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-xl mx-auto">
            <h2 className="text-lg font-bold text-[#083058] mb-2">Articles Coming Soon</h2>
            <p className="text-sm text-slate-600 mb-5">
              Our editorial team is preparing reviewed mental wellness guides. Meanwhile, explore our support services or book an enquiry.
            </p>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#083058] text-white text-sm font-semibold"
            >
              <span>Book a Session</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((blog) => (
              <Link
                key={blog._id || blog.slug}
                to={`/blog/${blog.slug}`}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {blog.featuredImage && (
                    <img
                      src={blog.featuredImage}
                      alt={blog.title}
                      loading="lazy"
                      className="w-full h-44 object-cover"
                    />
                  )}
                  <div className="p-6 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00839a]">
                      {blog.category || 'Mental Wellness'}
                    </span>
                    <h2 className="text-lg font-bold text-[#083058] group-hover:text-[#00839a] transition-colors">
                      {blog.title}
                    </h2>
                    {blog.excerpt && (
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3">
                        {blog.excerpt}
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={13} />
                    {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString('en-IN') : 'Recent'}
                  </span>
                  <span className="font-semibold text-[#083058] inline-flex items-center gap-1">
                    Read More <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
