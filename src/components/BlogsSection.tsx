import React, { useState } from 'react';
import { BlogPost, BlogComment } from '../types';
import { Heart, MessageSquare, Send, Globe, Search, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface BlogsSectionProps {
  blogs: BlogPost[];
  theme: string;
  onAddNotification: (title: string, message: string, type: 'inquiry' | 'order' | 'booking' | 'system' | 'security') => void;
  onPostComment: (blogId: string, author: string, content: string) => Promise<any>;
}

export default function BlogsSection({ blogs, theme, onAddNotification, onPostComment }: BlogsSectionProps) {
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [submitLoading, setSubmitLoading] = useState(false);

  // SEO analyzer values
  const [seoTargetUrl, setSeoTargetUrl] = useState('https://smahweb.it/services/custom-web-design');
  const [seoKeywordInput, setSeoKeywordInput] = useState('Custom Shopify Store Designer');

  const handleLike = (blogId: string) => {
    setLikesState(prev => {
      const current = prev[blogId] !== undefined ? prev[blogId] : 0;
      const isLiked = current > 0;
      if (isLiked) {
        return { ...prev, [blogId]: 0 };
      }
      onAddNotification("Post Liked", "Thank you for supporting SmahWeb technical research!", "system");
      return { ...prev, [blogId]: 1 };
    });
  };

  const handleCommentSubmit = async (e: React.FormEvent, blogId: string) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitLoading(true);
    try {
      const updatedBlog = await onPostComment(blogId, commentAuthor, commentText);
      if (updatedBlog) {
        // Find blog in parameter array and update locally
        const blogObj = blogs.find(b => b.id === blogId);
        if (blogObj) {
          blogObj.comments = updatedBlog.comments;
        }
        setCommentAuthor('');
        setCommentText('');
        onAddNotification(
          "Comment Logged",
          `Your contribution was added to blog ID '${blogId}'.`,
          "system"
        );
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  // Generate automated breadcrumbs SEO payload preview JSON
  const getSeoJsonLd = () => {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "description": `Automated navigation SEO links optimized for Google, MSN, and Yahoo for query: ${seoKeywordInput}`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "SmahWeb Home",
          "item": "https://smahweb.it/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Small Business Services Upgrade",
          "item": "https://smahweb.it/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": seoKeywordInput || "Custom Web Portfolio",
          "item": seoTargetUrl
        }
      ]
    }, null, 2);
  };

  const currentBlog = activeBlog ? blogs.find(b => b.id === activeBlog.id) || activeBlog : null;

  return (
    <div className="font-sans px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 space-y-12" id="blogs-root">
      
      {/* Dynamic Intro */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-red-900 bg-red-950/20 text-[10px] uppercase font-mono text-red-500 font-extrabold tracking-wider">
          <Globe className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span>Technical SEO Curation Hub</span>
        </div>
        <h2 className="text-4xl font-black tracking-tighter text-white">
          SmahWeb <span className="text-red-650">SEO Analyzer &amp; Case Studies</span>
        </h2>
        <p className="text-sm text-neutral-400 leading-relaxed">
          Read genuine SmahWeb technical design insights, learn index optimization strategies, and run our dynamic schema breadcrumbs generator for your business portals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Blog Post List (7 Columns) */}
        <div className="lg:col-span-7 space-y-8">
          {currentBlog ? (
            /* Selected Blog Detail */
            <div className="p-6 sm:p-8 rounded-2xl border bg-neutral-950/40 border-neutral-900 space-y-6">
              <button
                onClick={() => setActiveBlog(null)}
                className="text-xs font-bold text-red-500 flex items-center gap-1 hover:underline cursor-pointer transition-all"
              >
                &larr; Back to articles catalogue
              </button>

              <div className="space-y-3">
                <span className="text-[11px] font-mono tracking-widest text-red-500 font-bold uppercase">
                  {currentBlog.category}
                </span>
                <h3 className="text-2xl font-black leading-tight text-white hover:text-red-500 transition-colors">
                  {currentBlog.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-neutral-500 font-mono">
                  <span>Author: <strong>{currentBlog.author}</strong></span>
                  <span>Published: <strong>{currentBlog.date}</strong></span>
                  <span>{currentBlog.readTime}</span>
                </div>
              </div>

              <img
                src={currentBlog.image}
                alt={currentBlog.title}
                className="w-full h-64 object-cover rounded-xl border border-neutral-900"
                referrerPolicy="no-referrer"
              />

              <div className="text-xs sm:text-sm text-neutral-300 leading-relaxed space-y-4 whitespace-pre-wrap font-sans">
                {currentBlog.content}
              </div>

              {/* Likes counter row */}
              <div className="flex items-center gap-6 border-y py-4 border-neutral-900">
                <button
                  onClick={() => handleLike(currentBlog.id)}
                  className={`flex items-center gap-2 text-xs font-bold cursor-pointer transition-colors ${
                    likesState[currentBlog.id] 
                      ? 'text-red-500' 
                      : 'text-neutral-500 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${likesState[currentBlog.id] ? 'fill-current text-red-500' : ''}`} />
                  <span>{currentBlog.likes + (likesState[currentBlog.id] || 0)} Likes</span>
                </button>
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500">
                  <MessageSquare className="w-5 h-5 text-red-500" />
                  <span>{currentBlog.comments.length} Comments logged</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="space-y-4">
                <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">
                  Community Dialogue
                </h4>

                <div className="space-y-3.5 max-h-60 overflow-y-auto pr-1">
                  {currentBlog.comments.length === 0 ? (
                    <p className="text-xs text-neutral-500 italic">No comments submitted yet. Initiate the discussion below!</p>
                  ) : (
                    currentBlog.comments.map((comm) => (
                      <div
                        key={comm.id}
                        className="p-3.5 rounded-xl border bg-black border-neutral-900 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                          <span className="font-bold text-red-550">{comm.author}</span>
                          <span>{comm.date}</span>
                        </div>
                        <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                          {comm.content}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Comment Post form */}
                <form onSubmit={(e) => handleCommentSubmit(e, currentBlog.id)} className="space-y-3 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={commentAuthor}
                      onChange={(e) => setCommentAuthor(e.target.value)}
                      required
                      id="comment-author-field"
                      className="w-full px-3 py-2 text-xs rounded-lg outline-none border bg-black border-neutral-900 text-white focus:border-red-500 transition-allItem"
                    />
                  </div>
                  <div className="relative">
                    <textarea
                      placeholder="Share your thoughts or ask Smah about web design audits..."
                      required
                      rows={2}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      id="comment-text-box"
                      className="w-full px-3 py-2 text-xs rounded-lg outline-none border resize-none pr-10 bg-black border-neutral-900 text-white focus:border-red-500 transition-all"
                    />
                    <button
                      type="submit"
                      disabled={submitLoading}
                      id="submit-comment-pkg"
                      className="absolute right-2.5 bottom-2.5 p-1.5 rounded-lg bg-red-650 text-white cursor-pointer hover:bg-red-600 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            /* Archive list list */
            <div className="space-y-6" id="blogs-archive-list">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="p-6 rounded-2xl border bg-neutral-950/40 border-neutral-900 flex flex-col md:flex-row gap-6 transition-all hover:border-red-650 hover:shadow-2xl hover:shadow-red-950/5 group"
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full md:w-40 h-28 object-cover rounded-xl border border-neutral-900 shrink-0 transform group-hover:scale-[1.02] duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col justify-between flex-1 gap-2">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase">
                        {blog.category}
                      </span>
                      <h3 className="font-extrabold text-base leading-snug text-white group-hover:text-red-500 transition-colors">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                      <span>{blog.date}</span>
                      <button
                        onClick={() => setActiveBlog(blog)}
                        id={`read-article-${blog.id}`}
                        className="text-red-500 font-bold hover:underline flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <span>Analyze &amp; Discuss</span>
                        <ArrowRight className="w-3 h-3 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic SEO / Breadcrumb Injector widget (5 Columns) */}
        <div className="lg:col-span-5 p-6 rounded-2xl border bg-neutral-950/60 border-neutral-900 space-y-6">
          
          <div className="space-y-1.5">
            <h3 className="font-black text-sm tracking-wide text-red-500 uppercase font-mono flex items-center gap-2">
              <Globe className="w-4 h-4 animate-spin text-red-500" style={{ animationDuration: '4s' }} />
              <span>Breadcrumb SEO Schema Engine</span>
            </h3>
            <p className="text-xs text-neutral-400">
              Generate fully standardized, automated, and crawlable JSON-LD metadata markup directly compatible with **Google, Yahoo! &amp; Bing/MSN**.
            </p>
          </div>

          <div className="space-y-3.5 text-xs">
            {/* Target web page url */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-neutral-400">Target Webpage Link</label>
              <input
                type="text"
                value={seoTargetUrl}
                onChange={(e) => setSeoTargetUrl(e.target.value)}
                id="seo-target"
                className="w-full px-3 py-1.5 text-xs rounded-lg outline-none border bg-black border-neutral-900 text-white focus:border-red-500 transition-all"
              />
            </div>

            {/* Keyword Niche */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-neutral-400">Core Keyword (Breadcrumb Title)</label>
              <input
                type="text"
                value={seoKeywordInput}
                onChange={(e) => setSeoKeywordInput(e.target.value)}
                id="seo-keyword"
                className="w-full px-3 py-1.5 text-xs rounded-lg outline-none border bg-black border-neutral-900 text-white focus:border-red-500 transition-all"
              />
            </div>
          </div>

          {/* Dynamic Code Preview container */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono">
              <span>Automatic Script output:</span>
              <span className="text-red-500 flex items-center gap-1 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
                <span>Structured Markup Confirmed</span>
              </span>
            </div>
            <pre className="p-3.5 rounded-xl text-[10px] font-mono text-red-500 bg-black overflow-x-auto max-h-64 border border-neutral-900 leading-normal select-all">
              {getSeoJsonLd()}
            </pre>
          </div>

          <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/10 flex gap-2.5 items-start">
            <HelpCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-[10px] text-neutral-400 leading-normal">
              SmahWeb dynamically registers this JSON-LD block inside the header profiles of all local websites on initial production builds - boosting speed and search visibility.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
