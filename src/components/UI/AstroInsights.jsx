import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowUpRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Navigation, Pagination, Keyboard } from 'swiper/modules';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { blogPosts } from '../../data/blogData';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const categories = [
  "All Articles",
  "Zodiac Signs",
  "Horoscope",
  "Numerology",
  "Love Astrology",
  "Career",
  "Planetary Transit",
  "Spiritual Growth"
];

const AstroInsights = () => {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const navigate = useNavigate();
  const location = useLocation();
  const [swiperInstance, setSwiperInstance] = useState(null);

  // Restore scroll and slider position if we navigated back from an article
  useEffect(() => {
    if (location.state?.restoreInsights) {
      if (location.state.scrollY !== undefined) {
        window.scrollTo(0, location.state.scrollY);
      }
      if (location.state.slideIndex !== undefined && swiperInstance) {
        swiperInstance.slideTo(location.state.slideIndex, 0);
      }
      // Clean up state so a regular refresh doesn't trigger this again
      window.history.replaceState({}, document.title);
    }
  }, [location.state, swiperInstance]);

  const filteredPosts = activeCategory === "All Articles" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <section id="insights" className="pt-10 pb-24 relative overflow-hidden bg-[#FAF9F6] min-h-screen">
      
      {/* Global Style for Active Swiper Slide Floating Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        .swiper-slide-active .custom-active-float {
          animation: luxuryFloat 4s ease-in-out infinite;
        }
        @keyframes luxuryFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        .swiper-pagination-custom .swiper-pagination-bullet {
          background: rgba(255,255,255,0.3);
          width: 10px;
          height: 10px;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          background: #D4AF37;
          width: 24px;
          border-radius: 5px;
          box-shadow: 0 0 10px rgba(212,175,55,0.8);
        }
      `}} />

      {/* Premium Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-[#FAF9F6] to-[#FAF9F6]" />
        
        {/* Animated Stars */}
        {[...Array(40)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute bg-accent-gold rounded-full animate-twinkle"
            style={{
              width: Math.random() * 2.5 + 0.5 + 'px',
              height: Math.random() * 2.5 + 0.5 + 'px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 4 + 2}s`
            }}
          />
        ))}

        {/* Constellation Lines & Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80rem] h-[80rem] border-[1px] border-accent-gold/5 rounded-full animate-[spin_150s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] border-[1px] border-white/5 rounded-full animate-[spin_100s_linear_infinite_reverse]" />
        
        <div className="absolute -top-[20%] -right-[10%] w-[40rem] h-[40rem] bg-accent-gold/10 rounded-full blur-[180px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[180px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <span className="text-accent-gold uppercase tracking-[0.3em] text-sm font-semibold mb-4 block">
              Astro Insights
            </span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-gray-900 leading-tight">
              Insights Written <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-primary">in the Stars</span>
            </h2>
            <p className="text-gray-600 max-w-2xl text-lg font-light leading-relaxed">
              Explore astrology articles, zodiac wisdom, spiritual guidance, and celestial knowledge curated to illuminate your life's journey.
            </p>
          </motion.div>
        </div>

        {/* Category Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 border",
                activeCategory === cat
                  ? "bg-gradient-to-r from-accent-gold to-primary border-transparent text-white shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105"
                  : "bg-white border-gray-200 text-gray-600 hover:border-accent-gold hover:text-gray-900 hover:bg-gray-50 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]"
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Custom Navigation & Swiper */}
        <div className="relative w-full max-w-[1400px] mx-auto">
          <Swiper
            onSwiper={setSwiperInstance}
            onClick={(swiper) => {
              if (swiper.clickedSlide) {
                const realIndex = swiper.clickedSlide.getAttribute('data-swiper-slide-index');
                if (realIndex !== null) {
                  const post = filteredPosts[parseInt(realIndex, 10)];
                  if (post) {
                    navigate(`/blog/${post.slug}`, {
                      state: {
                        slideIndex: swiper.activeIndex,
                        scrollY: window.scrollY
                      }
                    });
                  }
                }
              }
            }}
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 5 }
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 200,
              modifier: 1.5,
              slideShadows: false,
            }}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            keyboard={{ enabled: true }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              el: '.swiper-pagination-custom',
              clickable: true,
            }}
            modules={[EffectCoverflow, Autoplay, Navigation, Pagination, Keyboard]}
            className="w-full pt-10 pb-20"
          >
            {filteredPosts.map((post) => (
                <SwiperSlide key={post.id} className="w-full max-w-[360px] mx-auto">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(`/blog/${post.slug}`, {
                          state: {
                            slideIndex: swiperInstance?.activeIndex || 0,
                            scrollY: window.scrollY
                          }
                        });
                      }
                    }}
                    tabIndex={0}
                    className="custom-active-float w-full h-[540px] rounded-[2rem] rounded-b-[4rem] border border-gray-200 bg-white overflow-hidden group hover:border-accent-gold/60 hover:shadow-[0_20px_50px_rgba(212,175,55,0.25)] transition-all duration-400 relative flex flex-col cursor-pointer focus:outline-none focus:ring-4 focus:ring-accent-gold/50"
                  >
                    
                    {/* Top Image */}
                    <div className="relative h-[240px] shrink-0 w-full overflow-hidden rounded-t-[2rem]">
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 opacity-80" />
                      
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                        <motion.img 
                          animate={{ scale: [1, 1.08, 1] }}
                          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                          src={post.imgUrl} 
                          alt={post.title} 
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-5 left-5 z-20">
                        <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-accent-gold/40 text-[10px] font-bold uppercase tracking-widest text-accent-gold shadow-lg group-hover:bg-accent-gold group-hover:text-white transition-colors duration-300">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="relative flex-1 p-6 flex flex-col justify-start z-20">
                      
                      {/* Meta */}
                      <div className="flex shrink-0 items-center gap-4 text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-accent-gold" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl shrink-0 font-heading font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent-gold group-hover:to-primary transition-all duration-300 leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 shrink-0 text-sm font-light leading-relaxed line-clamp-2 mb-4">
                        {post.desc}
                      </p>
                      
                      {/* Read More Button */}
                      <div className="mt-auto shrink-0 flex items-center justify-between z-30 pointer-events-none border-t border-gray-100 pt-4">
                        <span className="text-sm font-bold uppercase tracking-wider text-primary group-hover:text-accent-gold transition-colors duration-300">Read More</span>
                        <div className="w-10 h-10 rounded-full border border-accent-gold/40 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-accent-gold group-hover:to-primary group-hover:border-transparent transition-all duration-300 shadow-[0_0_10px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_15px_rgba(250,37,94,0.4)]">
                          <ArrowUpRight className="w-4 h-4 text-accent-gold group-hover:text-white transition-colors duration-300" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
          </Swiper>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -left-4 lg:-left-12 -translate-y-1/2 z-20 hidden md:block">
            <button className="swiper-button-prev-custom w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-accent-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 shadow-sm">
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute top-1/2 -right-4 lg:-right-12 -translate-y-1/2 z-20 hidden md:block">
            <button className="swiper-button-next-custom w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-accent-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 shadow-sm">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          
          {/* Pagination */}
          <div className="swiper-pagination-custom flex justify-center gap-2 mt-4 z-20 relative"></div>
        </div>

        {/* Explore Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-10 py-4 rounded-full bg-white border border-accent-gold text-gray-700 font-bold uppercase tracking-widest hover:text-white hover:bg-gradient-to-r hover:from-accent-gold hover:to-primary hover:border-transparent hover:shadow-[0_0_30px_rgba(250,37,94,0.4)] transition-all duration-500 group flex items-center gap-3 mx-auto">
            <span>Explore All Articles</span>
            <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default AstroInsights;
