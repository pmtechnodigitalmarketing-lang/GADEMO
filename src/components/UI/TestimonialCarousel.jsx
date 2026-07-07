import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Quote, Star, CheckCircle, ChevronLeft, ChevronRight, Sparkles, Globe, Award, Users, Smile } from 'lucide-react';
import { cn } from '../../utils/cn';

const testimonials = [
  {
    id: 1,
    name: "Elena R.",
    location: "San Fernando",
    service: "Natal Chart Reading",
    review: "The natal chart reading was profoundly accurate. It brought me to tears to see my life's journey laid out so clearly. Truly a transformative experience.",
    photo: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Marcus T.",
    location: "Penal–Debe",
    service: "Business Astrology",
    review: "I turn to Pandith Saidev for all major life decisions. The intuitive clarity provided during the business astrology sessions is unmatched and incredibly grounding.",
    photo: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    name: "Sophia L.",
    location: "Diego Martin",
    service: "Love & Relationship",
    review: "After struggling with relationship blockages for years, the synastry reading finally helped me understand the cosmic dynamics at play. I finally feel aligned.",
    photo: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    name: "David K.",
    location: "Tunapuna–Piarco",
    service: "Gemstone Recommendation",
    review: "An absolute masterclass in Vedic Astrology. The gemstone recommendation completely shifted the energy in my home and professional life.",
    photo: "https://randomuser.me/api/portraits/men/85.jpg"
  },
  {
    id: 5,
    name: "Grace M.",
    location: "Arima",
    service: "Kundli Reading",
    review: "I was amazed by the depth and accuracy of my Kundli reading. It gave me the exact spiritual guidance I needed to make a massive career transition safely.",
    photo: "https://randomuser.me/api/portraits/women/32.jpg"
  }
];

const stats = [
  { label: "Happy Clients", value: "90000", suffix: "+", icon: Users },
  { label: "Years Experience", value: "25", suffix: "+", icon: Award },
  { label: "Serving Across USA", value: "50", suffix: " States", icon: Globe },
  { label: "Client Satisfaction", value: "98", suffix: "%", icon: Smile }
];

function AnimatedCounter({ value, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      if (start === end) return;
      const incrementTime = (duration * 1000) / 60;
      const increment = end / 60;
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, incrementTime);
      return () => clearInterval(timer);
    }
  }, [value, duration, isInView]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto Rotation
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = offset.x;
    if (swipe < -50) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    } else if (swipe > 50) {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  const getPosition = (index) => {
    const diff = (index - currentIndex + testimonials.length) % testimonials.length;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    if (diff === testimonials.length - 1) return 'left';
    if (diff === 2) return 'hiddenRight';
    return 'hiddenLeft';
  };

  const getVariants = () => ({
    center: { x: "0%", scale: 1, zIndex: 5, opacity: 1, filter: "blur(0px)", rotateY: 0 },
    left: { x: isMobile ? "-110%" : "-60%", scale: 0.8, zIndex: 4, opacity: isMobile ? 0 : 0.4, filter: "blur(6px)", rotateY: 15 },
    right: { x: isMobile ? "110%" : "60%", scale: 0.8, zIndex: 4, opacity: isMobile ? 0 : 0.4, filter: "blur(6px)", rotateY: -15 },
    hiddenLeft: { x: isMobile ? "-110%" : "-90%", scale: 0.6, zIndex: 3, opacity: 0, filter: "blur(10px)", rotateY: 30 },
    hiddenRight: { x: isMobile ? "110%" : "90%", scale: 0.6, zIndex: 3, opacity: 0, filter: "blur(10px)", rotateY: -30 },
  });

  return (
    <section id="testimonials" className="pt-8 pb-24 relative overflow-hidden bg-[#FAF9F6]">
      {/* Premium Cosmic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(250,37,94,0.05)_0%,rgba(0,0,0,0)_70%)] rounded-full mix-blend-multiply" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,rgba(0,0,0,0)_70%)] rounded-full mix-blend-multiply" />

        {/* Animated Particles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute rounded-full bg-accent-gold shadow-[0_0_8px_rgba(212,175,55,0.4)] animate-float opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 5 + 5}s`,
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-accent-gold animate-pulse" />
              <span className="text-accent-gold tracking-[0.2em] uppercase text-sm font-semibold">
                Client Experiences
              </span>
              <Sparkles className="w-5 h-5 text-accent-gold animate-pulse" />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-gray-900 drop-shadow-sm group">
              <span className="text-gradient">✨</span> What Our Clients Say
            </h2>

            <p className="text-gray-600 max-w-2xl text-lg font-light leading-relaxed">
              "Thousands of clients have trusted our astrology guidance for love, career, marriage, health, and life decisions."
            </p>
          </motion.div>
        </div>

        {/* 3D Floating Carousel */}
        <div
          className="relative h-[450px] md:h-[400px] w-full flex items-center justify-center perspective-[1000px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {testimonials.map((testimonial, idx) => {
            const pos = getPosition(idx);
            const isCenter = pos === 'center';

            return (
              <motion.div
                key={testimonial.id}
                drag={isMobile ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                initial={false}
                animate={pos}
                variants={getVariants()}
                transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                className={cn(
                  "absolute top-0 w-full max-w-[340px] md:max-w-[500px] h-full flex flex-col justify-center",
                  "cursor-grab active:cursor-grabbing origin-center"
                )}
              >
                {/* Float Animation Wrapper */}
                <div
                  className={cn(
                    "w-full bg-white/90 backdrop-blur-2xl rounded-[30px] p-6 md:p-10 border transition-all duration-500",
                    isCenter ? "border-accent-gold/50 shadow-[0_20px_50px_-15px_rgba(212,175,55,0.2)] animate-float" : "border-gray-200 shadow-lg",
                    isHovered && isCenter && "border-accent-gold shadow-[0_25px_60px_-10px_rgba(212,175,55,0.6)] -translate-y-2 scale-[1.02]"
                  )}
                >
                  {/* Subtle Shimmer on Hover */}
                  {isCenter && (
                    <div className="absolute inset-0 overflow-hidden rounded-[30px] opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]" />
                    </div>
                  )}

                  {/* Header: Photo, Name, Service */}
                  <div className="flex items-center gap-4 mb-6">
                    {/* Glowing Circular Photo */}
                    <div className="relative w-16 h-16 rounded-full shrink-0">
                      <div className={cn(
                        "absolute inset-[-4px] rounded-full bg-gradient-to-tr from-accent-gold via-primary to-accent-pink opacity-0 transition-opacity duration-500 animate-[spin_4s_linear_infinite]",
                        isCenter && "opacity-70"
                      )} />
                      <div className="absolute inset-0 rounded-full border-2 border-white overflow-hidden z-10 bg-[#F0EFEB]">
                        <img loading="lazy" decoding="async"
                          src={testimonial.photo}
                          alt={testimonial.name}
                          className={cn(
                            "w-full h-full object-cover transition-transform duration-500",
                            isHovered && isCenter && "scale-110"
                          )}
                        />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-heading font-bold text-lg md:text-xl text-gray-900 truncate">{testimonial.name}</h4>
                        <CheckCircle className="w-4 h-4 text-accent-gold shrink-0" />
                      </div>
                      <div className="flex flex-col text-xs md:text-sm">
                        <span className="text-gray-500 truncate">{testimonial.location}</span>
                        <span className="text-accent-pink font-medium truncate">{testimonial.service}</span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Stars */}
                  <div className="flex gap-1.5 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0, rotate: -45 }}
                        animate={isCenter ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0.5, scale: 1, rotate: 0 }}
                        transition={{ delay: isCenter ? i * 0.1 + 0.3 : 0, type: "spring", stiffness: 200 }}
                      >
                        <Star className={cn(
                          "w-4 h-4 md:w-5 md:h-5 fill-accent-gold text-accent-gold drop-shadow-[0_0_5px_rgba(212,175,55,0.6)]",
                          isCenter && "animate-[pulse_3s_ease-in-out_infinite]"
                        )} />
                      </motion.div>
                    ))}
                  </div>

                  {/* Review Text & Quote Icon */}
                  <div className="relative">
                    <Quote className={cn(
                      "absolute -top-4 -left-2 w-10 h-10 text-gray-200 transition-all duration-500",
                      isHovered && isCenter && "text-accent-gold/20 -translate-y-2 rotate-12"
                    )} />
                    <p className={cn(
                      "text-base md:text-lg italic leading-relaxed font-light relative z-10 transition-colors duration-500",
                      isCenter ? "text-gray-800" : "text-gray-400"
                    )}>
                      "{testimonial.review}"
                    </p>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Navigation */}
        <div className="flex items-center justify-center gap-6 mt-8 md:mt-12 z-20 relative">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            className="w-10 h-10 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center text-gray-500 hover:text-gray-900 border border-gray-200 hover:border-accent-gold transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  idx === currentIndex ? "w-8 bg-accent-gold shadow-[0_0_10px_rgba(212,175,55,0.6)]" : "w-2 bg-gray-300 hover:bg-gray-400"
                )}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
            className="w-10 h-10 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center text-gray-500 hover:text-gray-900 border border-gray-200 hover:border-accent-gold transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Trust Statistics Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-24 border-t border-gray-200 pt-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-accent-gold/10 transition-all duration-300 border border-gray-200 group-hover:border-accent-gold/30">
                <stat.icon className="w-6 h-6 text-accent-pink group-hover:text-accent-gold transition-colors" />
              </div>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent-gold group-hover:to-primary transition-all duration-300">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-gray-500 text-sm font-medium tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Shimmer Keyframe */}
        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes shimmer {
            100% { transform: translateX(100%); }
          }
        `}} />
      </div>
    </section>
  );
};

export default TestimonialCarousel;
