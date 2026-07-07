import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Target, ScrollText, ShieldCheck, Globe, Headphones, Sparkles } from 'lucide-react';
import portraitImg from '../../assets/astrologer.webp';
import { cn } from '../../utils/cn';

const features = [
  {
    num: "01",
    title: "20+ Years of Experience",
    desc: "Decades of profound astrological practice guiding thousands of souls worldwide.",
    icon: CalendarCheck
  },
  {
    num: "02",
    title: "Accurate & Personalized Predictions",
    desc: "High-precision chart readings leveraging ancient wisdom and precise planetary data.",
    icon: Target
  },
  {
    num: "03",
    title: "Authentic Vedic Astrology",
    desc: "Rooted in pure traditional Jyotish principles ensuring completely authentic remedies.",
    icon: ScrollText
  },
  {
    num: "04",
    title: "100% Confidential Consultations",
    desc: "A completely secure, private, and non-judgmental space to share your deepest concerns.",
    icon: ShieldCheck
  },
  {
    num: "05",
    title: "Online & Worldwide Services",
    desc: "Connect seamlessly from anywhere across the globe via high-quality virtual sessions.",
    icon: Globe
  },
  {
    num: "06",
    title: "Dedicated Client Support",
    desc: "Ongoing spiritual support and follow-ups to ensure you stay aligned with your cosmic path.",
    icon: Headphones
  }
];

const ImageContainer = () => (
  <div className="relative aspect-square w-[220px] h-[220px] lg:w-[300px] lg:h-[300px] mx-auto">
    <div className="absolute inset-0 rounded-full border border-gray-200" />
    <div className="absolute inset-4 rounded-full border border-accent-gold/50 animate-[spin_60s_linear_infinite]" style={{ borderStyle: 'dashed' }} />
    <div className="absolute inset-8 rounded-full border border-primary/30 animate-[spin_40s_linear_infinite_reverse]" />
    
    <div className="absolute inset-0 m-8 lg:m-12 rounded-full overflow-hidden border-2 border-accent-gold shadow-[0_0_50px_rgba(212,175,55,0.2)]">
      <img loading="lazy" decoding="async" 
        src={portraitImg} 
        alt="Why Choose Us" 
        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
      />
    </div>

    {/* Floating Elements */}
    <div className="absolute inset-0 pointer-events-none animate-[spin_20s_linear_infinite]">
      <Sparkles className="absolute top-4 left-1/2 w-6 h-6 text-accent-gold" />
      <Sparkles className="absolute bottom-12 right-12 w-4 h-4 text-primary" />
      <Sparkles className="absolute top-1/2 -left-2 w-5 h-5 text-gray-400" />
    </div>
  </div>
);

const WhyChooseUs = () => {
  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-10 md:py-16 relative overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-accent-gold/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-16 text-center flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-wide text-gray-900">
            Why Choose Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gold to-transparent mb-6" />
          <p className="text-gray-600 text-lg font-light leading-relaxed max-w-2xl text-center">
            Experience unparalleled cosmic guidance rooted in authenticity, precision, and unwavering spiritual dedication to illuminate your life's path with Pandith Saidev.
          </p>
        </motion.div>

        {/* Mobile Image (hidden on lg) */}
        <div className="lg:hidden mb-10 flex justify-center">
          <ImageContainer />
        </div>

        {/* Zig-Zag Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Central Line for Desktop */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="hidden lg:block absolute left-1/2 top-0 w-px bg-gradient-to-b from-accent-gold via-primary to-transparent -translate-x-1/2 z-0"
          />

          {/* Left Line for Mobile */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="block lg:hidden absolute left-5 top-0 w-px bg-gradient-to-b from-accent-gold via-primary to-transparent z-0"
          />

          <div className="flex flex-col gap-6 md:gap-4 lg:-space-y-6 relative z-10 pt-4 pb-12">
            {features.map((feature, idx) => {
              const isEven = idx % 2 === 0; // Even idx (0,2,4) goes on LEFT for Desktop
              return (
                <motion.div 
                  key={idx}
                  variants={itemVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className={cn(
                    "flex flex-col lg:flex-row items-center w-full relative",
                    isEven ? "lg:justify-start" : "lg:justify-end"
                  )}
                >
                  {/* Timeline Node Desktop */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border-2 border-accent-gold z-20 items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  </div>

                  {/* Feature Content Wrapper */}
                  <div className={cn(
                    "w-full lg:w-1/2 relative pl-12 lg:pl-0",
                    isEven ? "lg:pr-12" : "lg:pl-12"
                  )}>
                    
                    {/* Timeline Node Mobile */}
                    <div className="lg:hidden absolute left-5 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-[1.5px] border-accent-gold z-20 flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </div>

                    {/* Content Card */}
                    <div className={cn(
                      "glass p-4 md:p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-gray-100 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent-gold/40 hover:shadow-[0_15px_30px_-10px_rgba(250,37,94,0.15)] flex flex-col sm:flex-row lg:flex-row gap-4 group cursor-default",
                      isEven ? "lg:flex-row-reverse text-left lg:text-right" : "text-left",
                      "items-start lg:items-center"
                    )}>
                      
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center shrink-0 border border-gray-200 group-hover:border-accent-gold/30 group-hover:bg-accent-gold/5 transition-all duration-500 shadow-inner">
                        <feature.icon className="w-5 h-5 text-gray-500 group-hover:text-accent-gold group-hover:scale-110 transition-all duration-500" />
                      </div>

                      <div className="flex-1">
                        <span className="text-accent-gold font-bold text-xs tracking-widest uppercase mb-1 block opacity-80 group-hover:opacity-100 transition-opacity">Step {feature.num}</span>
                        <h3 className="text-[17px] font-heading font-bold text-gray-900 mb-1.5 group-hover:text-primary transition-colors duration-300">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 font-light text-[13px] leading-relaxed">
                          {feature.desc}
                        </p>
                      </div>

                    </div>
                  </div>

                  {/* Opposite Image for idx === 0 (Desktop only) */}
                  {idx === 0 && (
                    <div className="hidden lg:flex w-full lg:w-1/2 pl-12 justify-center items-center">
                      <ImageContainer />
                    </div>
                  )}

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
