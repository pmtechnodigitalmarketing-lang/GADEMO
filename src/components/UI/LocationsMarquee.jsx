import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Compass, Star, Sparkles, ArrowRight } from 'lucide-react';
import { cityData } from '../../data/locationsData';

const locationsRow1 = [
  "Tunapuna–Piarco", "San Juan–Laventille", "Diego Martin", "Couva–Tabaquite–Talparo",
  "Penal–Debe", "Princes Town", "Sangre Grande"
];

const locationsRow2 = [
  "Siparia", "Mayaro–Rio Claro", "Port of Spain", "Chaguanas",
  "San Fernando", "Arima", "Point Fortin"
];

const LocationCard = React.memo(({ location }) => {
  const data = cityData[location] || { type: "Region", towns: "Trinidad & Tobago", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600&auto=format&fit=crop" };
  const navigate = useNavigate();

  const handleNavigate = () => {
    const slug = location.toLowerCase().replace(/\s+/g, '-');
    navigate(`/locations/${slug}`);
  };

  return (
    <div
      className="group relative flex flex-col justify-end w-[280px] sm:w-[320px] h-[400px] mx-4 rounded-[28px] overflow-hidden cursor-pointer border border-transparent hover:border-accent-gold/50 transition-all duration-500 hover:-translate-y-3 shadow-lg hover:shadow-[0_20px_40px_-10px_rgba(212,175,55,0.4)] bg-gray-900"
      onClick={handleNavigate}
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img loading="lazy" decoding="async"
          src={data.image}
          alt={location}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Advanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* Floating City Badge (Top-left) */}
      <div className="absolute top-5 left-5 z-20 flex flex-col gap-1.5">
        <div className="px-3 py-1 rounded-full bg-black/80 border border-white/20 text-white text-[11px] font-bold shadow-sm flex items-center gap-1.5 uppercase tracking-widest w-max">
          <span className="text-[14px]">🇹🇹</span> T&T
        </div>
        <div className="px-3 py-0.5 rounded-full bg-gray-800/80 border border-white/30 text-white text-[11px] font-bold w-max shadow-sm tracking-widest">
          {data.type}
        </div>
      </div>

      {/* Decorative Particles & Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <Sparkles className="absolute top-12 right-6 w-4 h-4 text-accent-gold animate-pulse" />
        <Star className="absolute top-24 left-1/3 w-2 h-2 text-white animate-twinkle" />
        <Compass className="absolute top-1/2 right-6 w-16 h-16 text-white/10 group-hover:rotate-45 transition-transform duration-1000" />
      </div>

      {/* Glass Information Panel (Bottom) */}
      <div className="relative z-20 p-5 pb-6 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-transparent">
        <div className="mb-4 text-left">
          <h3 className="text-[26px] font-heading font-bold text-white tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] group-hover:text-accent-gold transition-colors duration-300">
            {location}
          </h3>
          <p className="text-gray-300 text-[11px] font-medium tracking-wide drop-shadow-md flex items-start gap-2 mt-2 leading-snug">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-pink animate-pulse mt-1 shrink-0" />
            <span className="line-clamp-2">{data.towns}</span>
          </p>
          <p className="text-gray-300/80 text-[10px] mt-2 italic font-semibold">
            Available for Online Astrology Consultation
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-2.5">
          <button
            className="w-full relative overflow-hidden rounded-full p-[1px] group/btn transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            onClick={(e) => { e.stopPropagation(); handleNavigate(); }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-accent-gold via-accent-pink to-accent-gold rounded-full opacity-80 group-hover/btn:opacity-100 group-hover/btn:blur-[1px] transition-all duration-300" />
            <div className="relative flex items-center justify-center gap-2 bg-gray-900 rounded-full px-4 py-2 transition-all duration-300">
              <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                Available Services
              </span>
            </div>
          </button>

          <button
            className="w-full relative overflow-hidden rounded-full p-[1px] group/btn transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-[0_0_15px_rgba(250,37,94,0.4)]"
            onClick={(e) => { e.stopPropagation(); window.location.href = '/contact'; }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary via-accent-pink to-primary rounded-full opacity-80 group-hover/btn:opacity-100 group-hover/btn:blur-[1px] transition-all duration-300" />
            <div className="relative flex items-center justify-between gap-2 bg-primary group-hover/btn:bg-gradient-to-r group-hover/btn:from-primary group-hover/btn:to-accent-pink rounded-full px-4 py-2 transition-all duration-300">
              <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                Book Consultation
              </span>
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:bg-white transition-colors duration-300">
                <ArrowRight className="w-3 h-3 text-white group-hover/btn:text-primary transition-all duration-300" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
});

const LocationsMarquee = () => {
  return (
    <>
      <section className="relative pt-8 pb-8 overflow-hidden bg-[#FAF9F6]">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] mix-blend-multiply" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-gold/5 rounded-full blur-[150px] mix-blend-multiply" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F0EFEB] rounded-full blur-[100px]" />

          {/* Animated Twinkling Stars */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-accent-gold rounded-full shadow-[0_0_5px_2px_rgba(212,175,55,0.4)] animate-twinkle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10 mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-gray-900 drop-shadow-sm">
              Serving Clients Across <span className="text-gradient italic">Trinidad & Tobago</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg font-light">
              Trusted Astrology Guidance Available in Major Regions and Cities Throughout Trinidad & Tobago
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 flex flex-col gap-10 flex-nowrap w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] py-4">

          {/* First Row: Right to Left */}
          <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
            {[...locationsRow1, ...locationsRow1].map((loc, idx) => (
              <LocationCard key={`row1-${idx}`} location={loc} />
            ))}
          </div>

          {/* Second Row: Left to Right */}
          <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused]">
            {[...locationsRow2, ...locationsRow2].map((loc, idx) => (
              <LocationCard key={`row2-${idx}`} location={loc} />
            ))}
          </div>

        </div>

        {/* Internal CSS for Marquee, Twinkle and Pulse */}
        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes marquee-left {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
          @keyframes marquee-right {
            0% { transform: translate3d(-50%, 0, 0); }
            100% { transform: translate3d(0, 0, 0); }
          }
          @keyframes twinkle {
            0%, 100% { opacity: 0.2; transform: scale(0.8); }
            50% { opacity: 1; transform: scale(1.2); }
          }
          @keyframes pulse-slow {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
          }
          .animate-marquee-left {
            animation: marquee-left 50s linear infinite;
            will-change: transform;
          }
          .animate-marquee-right {
            animation: marquee-right 50s linear infinite;
            will-change: transform;
          }
          .animate-twinkle {
            animation: twinkle 3s ease-in-out infinite;
          }
          .animate-pulse-slow {
            animation: pulse-slow 2s ease-in-out infinite;
          }
        `}} />
      </section>

    </>
  );
};

export default LocationsMarquee;
