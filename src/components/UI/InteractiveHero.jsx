import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

import banner1 from '../../assets/hero images/banner1.jpeg';
import banner2 from '../../assets/hero images/banner2.jpeg';
import banner3 from '../../assets/hero images/banner3.jpeg';

const banners = [banner1, banner2, banner3];

const InteractiveHero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % banners.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full bg-black overflow-hidden mt-[126px] md:mt-[134px] lg:mt-[138px]">
      
      {/* Invisible placeholder to enforce exact image aspect ratio on mobile */}
      <img src={banners[0]} alt="" className="w-full h-auto md:hidden invisible pointer-events-none" fetchpriority="high" />
      
      {/* Desktop height enforcer */}
      <div className="hidden md:block w-full min-h-[calc(100vh-134px)] lg:min-h-[calc(100vh-138px)]" />
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0 bg-black">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentImageIndex}
            src={banners[currentImageIndex]}
            alt="Hero Banner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-contain object-top md:object-center"
            loading={currentImageIndex === 0 ? "eager" : "lazy"}
            fetchpriority={currentImageIndex === 0 ? "high" : "auto"}
          />
        </AnimatePresence>
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
      </div>

      <div className="absolute inset-0 z-20 pointer-events-none pb-4 md:pb-12 px-3 lg:px-12 flex flex-col justify-end items-end">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 pointer-events-auto"
        >
          <Link to="/contact" className="px-4 py-2 md:px-8 md:py-4 rounded-full bg-gradient-to-r from-primary to-accent-gold text-white font-bold tracking-widest shadow-[0_0_20px_rgba(250,37,94,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-1.5 md:gap-2 group text-[11px] md:text-base">
            Book Consultation <ArrowRight className="w-3 h-3 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/services" className="px-4 py-2 md:px-8 md:py-4 rounded-full bg-white/10 backdrop-blur-md text-white font-bold tracking-widest border border-white/30 hover:bg-white/20 hover:border-accent-gold shadow-sm transition-all duration-300 flex items-center justify-center gap-1.5 md:gap-2 text-[11px] md:text-base">
            Explore Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveHero;
