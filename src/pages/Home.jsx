import React, { useEffect, Suspense } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Moon, Sun, ArrowRight, Quote, ChevronDown, Sparkles } from 'lucide-react';
import InteractiveHero from '../components/UI/InteractiveHero';
import AboutSection from '../components/UI/AboutSection';

// Lazy load below-the-fold components
const FeaturedServices = React.lazy(() => import('../components/UI/FeaturedServices'));
const TestimonialCarousel = React.lazy(() => import('../components/UI/TestimonialCarousel'));
const LocationsMarquee = React.lazy(() => import('../components/UI/LocationsMarquee'));
const ProcessSection = React.lazy(() => import('../components/UI/ProcessSection'));

const Home = () => {
  // Mouse Parallax Setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const parallaxX1 = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const parallaxY1 = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  
  const parallaxX2 = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const parallaxY2 = useTransform(smoothY, [-0.5, 0.5], [30, -30]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.main 
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="w-full overflow-hidden"
    >
      {/* Hero Section */}
      <InteractiveHero />

      {/* About Section (Eager load since it's visible initially) */}
      <AboutSection />

      <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center bg-[#FAF9F6]"><div className="w-12 h-12 border-4 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin"></div></div>}>
        {/* Featured Services Section */}
        <FeaturedServices />

        {/* Locations Marquee */}
        <LocationsMarquee />

        {/* Testimonials Carousel */}
        <TestimonialCarousel />

        {/* Begin Your Journey Today */}
        <ProcessSection />
      </Suspense>
    </motion.main>
  );
};

export default Home;
