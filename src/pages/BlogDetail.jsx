import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, ChevronLeft, Calendar, Clock, User, Share2, Search, ArrowRight, ArrowLeft, MessageCircle, Star, Send, 
  CheckCircle2, Info, ChevronDown
} from 'lucide-react';
import { blogPosts } from '../data/blogData';

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [post, setPost] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const foundPost = blogPosts.find(p => p.slug === slug);
    if (foundPost) {
      setPost(foundPost);
    } else {
      // Could redirect to a 404 page or back to insights
      navigate('/insights');
    }
    window.scrollTo(0, 0);
  }, [slug, navigate]);

  if (!post) return <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">Loading...</div>;

  const relatedPosts = blogPosts.filter(p => post.relatedSlugs?.includes(p.slug));
  const currentIndex = blogPosts.findIndex(p => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const renderContentBlock = (block, index) => {
    switch (block.type) {
      case 'intro':
        return (
          <p key={index} className="text-xl md:text-2xl font-light text-gray-800 leading-relaxed mb-10 border-l-4 border-accent-gold pl-6 py-2">
            {block.text}
          </p>
        );
      case 'h2':
        return (
          <h2 key={index} className="text-3xl font-heading font-bold text-gray-900 mt-12 mb-6 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-accent-gold inline-block"></span>
            {block.text}
          </h2>
        );
      case 'h3':
        return <h3 key={index} className="text-2xl font-heading font-semibold text-gray-800 mt-8 mb-4">{block.text}</h3>;
      case 'p':
        return <p key={index} className="text-lg text-gray-600 leading-relaxed mb-6">{block.text}</p>;
      case 'list':
        return (
          <ul key={index} className="space-y-4 mb-8 ml-4">
            {block.items.map((item, i) => {
              // Extract bold text if it exists (e.g. "**Fire Signs:** text")
              const parts = item.split('**');
              if (parts.length >= 3) {
                return (
                  <li key={i} className="flex items-start gap-3 text-lg text-gray-600 leading-relaxed">
                    <CheckCircle2 className="w-6 h-6 text-accent-gold shrink-0 mt-0.5" />
                    <span><strong className="text-gray-900 font-semibold">{parts[1]}</strong>{parts[2]}</span>
                  </li>
                );
              }
              return (
                <li key={i} className="flex items-start gap-3 text-lg text-gray-600 leading-relaxed">
                  <CheckCircle2 className="w-6 h-6 text-accent-gold shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              );
            })}
          </ul>
        );
      case 'highlight':
        return (
          <div key={index} className="my-10 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-accent-gold/5 border border-primary/20 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <h4 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
              <SparklesIcon /> {block.title}
            </h4>
            <p className="text-lg text-gray-700 leading-relaxed relative z-10">{block.text}</p>
          </div>
        );
      case 'quote':
        return (
          <blockquote key={index} className="my-12 py-8 px-10 bg-gray-50 border-y border-gray-200 text-center relative shadow-sm">
            <span className="text-6xl text-accent-gold/20 absolute top-2 left-6 font-serif">"</span>
            <p className="text-2xl font-medium italic text-gray-800 leading-snug relative z-10">
              {block.text}
            </p>
            <span className="text-6xl text-accent-gold/20 absolute bottom-[-10px] right-6 font-serif rotate-180">"</span>
          </blockquote>
        );
      case 'tips':
        return (
          <div key={index} className="my-10 p-8 rounded-2xl bg-[#0B1026] text-white shadow-xl relative overflow-hidden">
            {/* Cosmic Background for Tips */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-gold/20 via-[#0B1026] to-[#0B1026] opacity-80" />
            <h4 className="text-xl font-bold text-accent-gold mb-5 flex items-center gap-2 relative z-10">
              <Info className="w-6 h-6" /> {block.title}
            </h4>
            <ul className="space-y-3 relative z-10">
              {block.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <span className="text-accent-gold mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      case 'fact':
        return (
          <div key={index} className="my-8 flex items-start gap-5 p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-accent-gold/10 flex items-center justify-center shrink-0">
              <span className="text-2xl font-serif font-bold text-accent-gold">?</span>
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-1">{block.title}</h4>
              <p className="text-gray-600">{block.text}</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-gold"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -30 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="min-h-screen bg-[#FAF9F6] relative"
    >
      {/* Back Button */}
      <button 
        onClick={() => navigate('/insights', { state: { restoreInsights: true, slideIndex: location.state?.slideIndex, scrollY: location.state?.scrollY } })}
        className="fixed top-32 left-4 md:left-8 z-50 flex items-center gap-2 px-5 py-2.5 bg-white/90 backdrop-blur-md border border-gray-200 text-gray-800 rounded-full shadow-lg hover:bg-white hover:shadow-xl hover:-translate-x-1 hover:border-accent-gold transition-all"
        aria-label="Back to Astro Insights"
      >
        <ArrowLeft className="w-4 h-4 text-accent-gold" />
        <span className="font-semibold text-sm">Back to Astro Insights</span>
      </button>

      {/* Reading Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent-gold to-primary z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative w-full min-h-[60vh] md:min-h-[70vh] flex flex-col justify-center pt-40 pb-16">
        <div className="absolute inset-0 z-0">
          <img fetchpriority="high" 
            src={post.imgUrl} 
            alt={post.title} 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-[#0B1026]/80 to-[#0B1026]/40 z-10" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-20 mt-8">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-gray-300 mb-6 font-medium tracking-wide">
            <Link to="/" className="hover:text-accent-gold transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/insights" className="hover:text-accent-gold transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent-gold">{post.category}</span>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="px-4 py-1.5 rounded-full bg-accent-gold/20 border border-accent-gold/30 text-accent-gold text-xs font-bold uppercase tracking-widest inline-block mb-6">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-8">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center border border-white/20">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent-gold" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent-gold" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">
          
          {/* MAIN CONTENT (70%) */}
          <main className="w-full lg:w-[70%] xl:w-[72%]">
            
            {/* Social Share (Top) */}
            <div className="flex items-center gap-4 py-6 border-b border-gray-200 mb-10">
              <span className="text-sm font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
                <Share2 className="w-4 h-4" /> Share
              </span>
              <div className="flex gap-2">
                {/* Dummy social links */}
                <button className="w-9 h-9 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center text-gray-600 transition-colors">
                  <span className="text-sm font-bold">f</span>
                </button>
                <button className="w-9 h-9 rounded-full bg-gray-100 hover:bg-sky-500 hover:text-white flex items-center justify-center text-gray-600 transition-colors">
                  <span className="text-sm font-bold">x</span>
                </button>
                <button className="w-9 h-9 rounded-full bg-gray-100 hover:bg-blue-700 hover:text-white flex items-center justify-center text-gray-600 transition-colors">
                  <span className="text-sm font-bold">in</span>
                </button>
              </div>
            </div>

            {/* Article Blocks */}
            <article className="prose prose-lg max-w-none">
              {post.content.map((block, idx) => renderContentBlock(block, idx))}
            </article>

            {/* FAQs */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-20">
                <h3 className="text-3xl font-heading font-bold text-gray-900 mb-8">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {post.faqs.map((faq, idx) => (
                    <div 
                      key={idx} 
                      className={`border rounded-2xl overflow-hidden transition-colors ${openFaq === idx ? 'bg-white border-accent-gold shadow-md' : 'bg-gray-50 border-gray-200 hover:bg-white hover:border-gray-300'}`}
                    >
                      <button 
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full text-left px-6 py-5 flex justify-between items-center"
                      >
                        <span className="text-gray-900 font-semibold text-lg pr-4">{faq.q}</span>
                        <ChevronDown className={`w-5 h-5 text-accent-gold transition-transform duration-300 shrink-0 ${openFaq === idx ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {openFaq === idx && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="px-6 pb-6 text-gray-600 text-lg leading-relaxed"
                          >
                            {faq.a}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Author Block */}
            <div className="mt-16 p-8 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-gold to-primary p-1 shrink-0">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                   <User className="w-10 h-10 text-gray-400" />
                </div>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Written by {post.author}</h4>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Expert Astrologer with over 25 years of experience guiding souls toward their true life path using Vedic and Western astrological systems.
                </p>
                <Link to="/about" className="text-primary font-bold hover:text-accent-gold transition-colors inline-flex items-center gap-1">
                  Read Full Bio <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Comments Section */}
            <div className="mt-16 pt-16 border-t border-gray-200">
              <h3 className="text-3xl font-heading font-bold text-gray-900 mb-8 flex items-center gap-3">
                <MessageCircle className="w-8 h-8 text-accent-gold" />
                Comments (3)
              </h3>
              
              <div className="space-y-8 mb-12">
                {/* Dummy Comments */}
                <div className="flex gap-4">
                  <img src="https://i.pravatar.cc/150?img=1" alt="Sarah Jenkins" className="w-12 h-12 rounded-full object-cover border border-gray-200 shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-bold text-gray-900">Sarah Jenkins</h5>
                      <span className="text-sm text-gray-500">• 2 days ago</span>
                    </div>
                    <div className="flex text-accent-gold mb-2">
                      {[...Array(5)].map((_,i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <p className="text-gray-700">This article provided so much clarity! I never understood how my Moon sign affected my daily reactions until now. Beautifully written.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <img src="https://i.pravatar.cc/150?img=11" alt="Michael R." className="w-12 h-12 rounded-full object-cover border border-gray-200 shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-bold text-gray-900">Michael R.</h5>
                      <span className="text-sm text-gray-500">• 1 week ago</span>
                    </div>
                    <div className="flex text-accent-gold mb-2">
                      {[...Array(5)].map((_,i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <p className="text-gray-700">Highly informative. The distinction between the Sun and Rising sign was explained perfectly.</p>
                  </div>
                </div>
              </div>

              {/* Leave a Comment Form */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                <h4 className="text-xl font-bold text-gray-900 mb-6">Leave a Reply</h4>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Your Name" className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all" />
                    <input type="email" placeholder="Your Email" className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all" />
                  </div>
                  <textarea rows="4" placeholder="Your Comment..." className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all"></textarea>
                  <button type="button" className="px-8 py-3 bg-gradient-to-r from-accent-gold to-primary text-white font-bold rounded-xl hover:shadow-[0_0_20px_rgba(250,37,94,0.3)] transition-all flex items-center gap-2">
                    <Send className="w-4 h-4" /> Post Comment
                  </button>
                </form>
              </div>
            </div>
            
          </main>

          {/* SIDEBAR (30%) */}
          <aside className="w-full lg:w-[30%] xl:w-[28%] space-y-12">
            <div className="sticky top-28 space-y-12">
              
              {/* Search */}
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Search</h3>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search articles..." 
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent-gold"
                  />
                  <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Categories</h3>
                <ul className="space-y-2">
                  {["Zodiac Signs", "Horoscope", "Numerology", "Love Astrology", "Career", "Planetary Transit", "Spiritual Growth"].map(cat => (
                    <li key={cat}>
                      <Link to="/insights" className="flex items-center justify-between py-2 text-gray-600 hover:text-primary transition-colors group">
                        <span>{cat}</span>
                        <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-[#0B1026] to-[#1B1538] p-8 rounded-2xl text-white relative overflow-hidden shadow-xl border border-accent-gold/20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
                <h3 className="text-2xl font-heading font-bold mb-3 relative z-10 text-accent-gold">Weekly Insights</h3>
                <p className="text-gray-300 text-sm mb-6 relative z-10">Get the latest astrology readings and spiritual guidance directly in your inbox.</p>
                <form className="relative z-10">
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-accent-gold mb-3" />
                  <button type="button" className="w-full px-4 py-3 rounded-lg bg-accent-gold hover:bg-[#b5952f] text-white font-bold transition-colors">
                    Subscribe Now
                  </button>
                </form>
              </div>

              {/* Book Consultation CTA */}
              <div className="bg-primary p-8 rounded-2xl text-white text-center shadow-xl">
                <h3 className="text-2xl font-heading font-bold mb-4">Need Personalized Guidance?</h3>
                <p className="text-primary-50 text-sm mb-6">Talk to our expert astrologers to decode your cosmic path.</p>
                <Link to="/contact" className="inline-block w-full px-6 py-3 rounded-xl bg-white text-primary font-bold hover:bg-gray-100 hover:shadow-lg transition-all">
                  Book a Consultation
                </Link>
              </div>

            </div>
          </aside>
        </div>
      </div>

      {/* Related Articles (Full Width Bottom) */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-12 text-center">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.slice(0, 3).map(related => (
                <Link 
                  key={related.id} 
                  to={`/blog/${related.slug}`}
                  className="group rounded-2xl border border-gray-200 overflow-hidden bg-white hover:shadow-xl hover:border-accent-gold/40 transition-all duration-300 flex flex-col"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img loading="lazy" decoding="async" src={related.imgUrl} alt={related.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-accent-gold uppercase tracking-wider">
                      {related.category}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">{related.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{related.desc}</p>
                    <div className="mt-auto flex items-center justify-between text-sm font-medium text-gray-500">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-accent-gold"/> {related.readTime}</span>
                      <span className="text-primary group-hover:underline flex items-center gap-1">Read More <ArrowRight className="w-4 h-4"/></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation Between Posts */}
      <div className="container mx-auto px-4 lg:px-8 py-12 flex flex-col md:flex-row justify-between gap-6 border-t border-gray-200 mt-12 mb-12">
        {prevPost ? (
          <Link to={`/blog/${prevPost.slug}`} className="group flex items-center gap-4 max-w-sm">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-accent-gold group-hover:border-transparent group-hover:text-white transition-all shadow-sm group-hover:shadow-lg shrink-0">
              <ChevronLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-gray-500 font-bold mb-1 uppercase tracking-widest">Previous Article</div>
              <div className="font-bold text-gray-900 text-lg group-hover:text-accent-gold transition-colors line-clamp-1">{prevPost.title}</div>
            </div>
          </Link>
        ) : <div/>}

        {nextPost ? (
          <Link to={`/blog/${nextPost.slug}`} className="group flex items-center gap-4 max-w-sm text-right justify-end ml-auto">
            <div>
              <div className="text-xs text-gray-500 font-bold mb-1 uppercase tracking-widest">Next Article</div>
              <div className="font-bold text-gray-900 text-lg group-hover:text-accent-gold transition-colors line-clamp-1">{nextPost.title}</div>
            </div>
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-accent-gold group-hover:border-transparent group-hover:text-white transition-all shadow-sm group-hover:shadow-lg shrink-0">
              <ChevronRight className="w-5 h-5" />
            </div>
          </Link>
        ) : <div/>}
      </div>

      {/* Final CTA Strip */}
      <section className="bg-[#0B1026] py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-gold/10 via-[#0B1026] to-[#0B1026]" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">Ready to Discover Your True Path?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-8 py-3 bg-accent-gold hover:bg-[#b5952f] text-white font-bold rounded-full transition-colors">
              Contact Us
            </Link>
            <button className="px-8 py-3 border border-white/20 text-white hover:bg-white hover:text-[#0B1026] font-bold rounded-full transition-colors flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> WhatsApp Now
            </button>
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default BlogDetail;
