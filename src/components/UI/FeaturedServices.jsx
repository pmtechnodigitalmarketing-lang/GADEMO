import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight
} from 'lucide-react';
import { detailedServices } from '../../data/servicesData';
import ExpandedServicePanel from './ExpandedServicePanel';

const FeaturedServices = () => {
  // Take only the first 6 services for the featured section
  const featuredServices = detailedServices.slice(0, 6);

  const containerStagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="featured-services" className="pt-8 pb-8 relative bg-[#FAF9F6] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-accent-gold/5 blur-[200px] rounded-full pointer-events-none" />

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
                Featured
              </span>
              <div className="w-2 h-2 rotate-45 border border-accent-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
            </div>

            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-gray-900">
              Premium Astrology Services
            </h2>
            <p className="text-gray-600 text-lg font-light tracking-wide max-w-2xl">
              Explore our most popular consultations to align your life with the cosmos.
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
          {featuredServices.map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariant}
              className="flex flex-col items-center text-center group"
            >

              {/* Rectangular Image Container */}
              <div className="relative w-full h-40 xl:h-48 rounded-2xl mx-auto mb-8 mt-2">
                <div className={`absolute inset-0 border-[1px] rounded-2xl transition-all duration-500 group-hover:border-accent-gold group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] border-accent-gold/40`}>
                  <div className="absolute -top-1 -left-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-accent-gold rounded-full shadow-[0_0_8px_#d4af37]" />
                </div>

                <div className={`absolute inset-2 border-[1px] rounded-xl overflow-hidden transition-colors duration-500 group-hover:border-accent-gold/60 border-accent-gold/20`}>
                  <div className="absolute inset-0 bg-white z-0" />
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

              <p className="text-gray-600 text-[13px] font-light leading-relaxed mb-6 px-2 flex-grow max-w-[260px]">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full border border-accent-gold/40 text-accent-gold font-bold uppercase tracking-widest hover:bg-accent-gold hover:text-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-500 group"
          >
            View All Services
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedServices;
