import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Star,
  Award
} from 'lucide-react';
import { detailedServices } from '../../data/servicesData';

const ServicesSection = () => {

  const containerStagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="pt-36 pb-24 relative overflow-hidden bg-[#FAF9F6] min-h-screen">

      {/* Dark Cosmic Background with Stars */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-[#FAF9F6] to-[#FAF9F6]" />

        {/* Animated Stars */}
        {[...Array(30)].map((_, i) => (
          <div
            key={`bg-star-${i}`}
            className="absolute bg-accent-gold rounded-full animate-twinkle"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-2 h-2 rotate-45 border border-accent-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
              <span className="text-accent-gold tracking-[0.25em] uppercase text-sm font-semibold">
                Our Services
              </span>
              <div className="w-2 h-2 rotate-45 border border-accent-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 text-gray-900">
              Premium Astrology Services
            </h2>
            <p className="text-gray-600 text-lg font-light tracking-wide">
              Accurate Predictions. Powerful Remedies. Better Tomorrow.
            </p>
          </motion.div>
        </div>

        {/* 4-Column Grid */}
        <motion.div
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 lg:gap-y-16 max-w-7xl mx-auto"
        >
          {detailedServices.map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariant}
              className="flex flex-col items-center text-center group"
            >

              {/* Rectangular Image Container */}
              <div className="relative w-full h-40 xl:h-48 rounded-2xl mx-auto mb-8 mt-2">

                {/* Outer Golden Border */}
                <div className={`absolute inset-0 border-[1px] rounded-2xl transition-all duration-500 group-hover:border-accent-gold group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] border-accent-gold/40`}>
                  {/* Glowing Corner Dots */}
                  <div className="absolute -top-1 -left-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                </div>

                {/* Inner Image Mask */}
                <div className={`absolute inset-2 border-[1px] rounded-xl overflow-hidden transition-colors duration-500 group-hover:border-accent-gold/60 border-accent-gold/20`}>
                  <div className="absolute inset-0 bg-white z-0" /> {/* Light backing */}
                  <img loading="lazy" decoding="async"
                    src={service.image}
                    alt={service.title}
                    className={`absolute inset-0 w-full h-full object-cover group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 z-10 opacity-80`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent z-20 pointer-events-none" />
                </div>
              </div>

              {/* Text Content */}
              <div className="flex items-center justify-center gap-2 mb-3">
                <service.icon className="w-5 h-5 text-accent-gold" strokeWidth={1.5} />
                <h3 className={`text-[17px] xl:text-lg font-heading font-bold transition-colors duration-300 group-hover:text-accent-gold text-gray-900`}>
                  {service.title}
                </h3>
              </div>

              <p className="text-gray-600 text-[15px] font-light leading-relaxed mb-6 px-2 flex-grow max-w-[260px]">
                {service.desc}
              </p>

              <Link 
                to={`/service/${service.id}`}
                className="px-5 py-2 rounded-full border text-[13px] font-medium transition-all duration-300 flex items-center gap-2 mt-auto hover:bg-accent-gold hover:text-white hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] border-accent-gold text-gray-700"
              >
                Learn More
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 pt-10 border-t border-gray-200 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-accent-gold text-sm font-medium tracking-wide"
        >
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            <span>Trusted by Thousands</span>
          </div>
          <Star className="w-3.5 h-3.5 fill-accent-gold hidden md:block" />
          <div className="flex items-center gap-2">
            <span>25+ Years of Experience</span>
          </div>
          <Star className="w-3.5 h-3.5 fill-accent-gold hidden md:block" />
          <div className="flex items-center gap-2">
            <span>Serving Across the USA</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesSection;
