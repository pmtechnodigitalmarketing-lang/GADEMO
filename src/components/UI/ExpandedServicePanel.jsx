import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  X, CheckCircle2, Clock, MapPin, Sparkles, ChevronDown, 
  MessageCircle, Phone, Mail, CalendarClock, Quote 
} from 'lucide-react';

const ExpandedServicePanel = ({ service, onClose }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const panelRef = useRef(null);

  // Auto-scroll to panel on mount
  useEffect(() => {
    if (panelRef.current) {
      setTimeout(() => {
        panelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [service]);

  if (!service) return null;

  return (
    <motion.div
      ref={panelRef}
      initial={{ opacity: 0, height: 0, y: 50 }}
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      exit={{ opacity: 0, height: 0, y: 50 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full mt-16 overflow-hidden rounded-3xl relative bg-white text-gray-900 border border-gray-200 shadow-[0_20px_60px_-15px_rgba(250,37,94,0.15)] z-20"
    >
      {/* Light Cosmic Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-gold/10 via-white to-white opacity-80" />
        {/* Floating Stars inside panel */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-accent-gold rounded-full animate-twinkle"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 4 + 2}s`
            }}
          />
        ))}
      </div>

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-2 rounded-full bg-gray-50 hover:bg-primary hover:text-white text-gray-500 transition-colors duration-300 border border-gray-200 hover:border-primary shadow-sm"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="flex flex-col lg:flex-row relative z-10 p-6 lg:p-12 gap-12 lg:gap-16">
        
        {/* LEFT COLUMN - Sticky on Desktop */}
        <div className="w-full lg:w-2/5 flex flex-col items-center text-center lg:sticky lg:top-24 h-max">
          
          {/* Glowing Diamond Image */}
          <div className="relative w-48 h-48 lg:w-64 lg:h-64 mx-auto mb-12 mt-6">
            <div className="absolute inset-0 border-[1px] border-accent-gold/40 rotate-45 animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-2 border-[2px] border-accent-gold rotate-45 overflow-hidden shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              <img loading="lazy" decoding="async" 
                src={service.image} 
                alt={service.title}
                className="absolute top-1/2 left-1/2 w-[150%] h-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-45 object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent pointer-events-none" />
            </div>
            {/* Glowing Corner Dots */}
            <div className="absolute -top-2 -left-2 w-3 h-3 bg-accent-gold rounded-full shadow-[0_0_12px_#d4af37]" />
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-accent-gold rounded-full shadow-[0_0_12px_#d4af37]" />
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-accent-gold rounded-full shadow-[0_0_12px_#d4af37]" />
            <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-accent-gold rounded-full shadow-[0_0_12px_#d4af37]" />
          </div>

          <div className="flex items-center gap-3 mb-4 justify-center">
            <service.icon className="w-6 h-6 text-primary" />
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900">
              {service.title}
            </h2>
          </div>
          
          <p className="text-gray-600 text-lg lg:text-xl font-medium italic mb-8 px-4">
            "{service.tagline}"
          </p>

          {/* Quick Info Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 text-sm shadow-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-gray-700 font-medium">{service.duration}</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 text-sm shadow-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-gray-700 font-medium">{service.mode.join(" / ")}</span>
            </div>
          </div>

          {/* Action Buttons (Left Column) */}
          <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
            <Link to="/contact" className="w-full bg-gradient-to-r from-primary to-accent-gold hover:from-[#e01f52] hover:to-[#b5952f] text-white py-3.5 rounded-full font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(250,37,94,0.3)] flex items-center justify-center gap-2 transform hover:-translate-y-1">
              <CalendarClock className="w-5 h-5" />
              Book Consultation
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 bg-green-50 hover:bg-green-100 border border-green-200 text-green-700 py-3 rounded-full transition-colors text-sm font-semibold">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </button>
              <button className="flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 py-3 rounded-full transition-colors text-sm font-semibold">
                <Phone className="w-4 h-4" /> Call Now
              </button>
            </div>
          </div>
        </div>


        {/* RIGHT COLUMN - Scrollable Content */}
        <div className="w-full lg:w-3/5 text-gray-600 font-light leading-relaxed flex flex-col gap-12">
          
          {/* About Section */}
          <section>
            <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent-gold" /> About This Service
            </h3>
            <div className="space-y-4 text-[15px] lg:text-base">
              {service.about.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* Key Benefits */}
          <section>
            <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-6">Key Benefits</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.benefits.map((benefit, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-accent-gold/30 transition-colors shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                  <span className="text-[14px] lg:text-[15px] text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Consultation Process (Timeline) */}
          <section>
            <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-8">How It Works</h3>
            <div className="relative border-l-2 border-gray-200 ml-3 lg:ml-0 lg:border-l-0 lg:flex lg:justify-between lg:w-full space-y-8 lg:space-y-0">
              {/* Desktop Horizontal Line */}
              <div className="hidden lg:block absolute top-4 left-0 w-full h-[2px] bg-gray-200 -z-10" />
              
              {service.process.map((step, idx) => (
                <div key={idx} className="relative pl-8 lg:pl-0 lg:flex lg:flex-col lg:items-center lg:w-1/5">
                  {/* Timeline Dot */}
                  <div className="absolute left-[-9px] lg:relative lg:left-0 lg:mb-4 w-4 h-4 bg-primary border-2 border-white rounded-full shadow-[0_0_10px_rgba(250,37,94,0.4)]" />
                  <h4 className="text-gray-900 font-medium text-[15px] mb-1 lg:text-center">{step.title}</h4>
                  <p className="text-gray-500 text-[13px] lg:text-center">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Features Grid */}
          <section>
            <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-6">Included Features</h3>
            <div className="flex flex-wrap gap-3">
              {service.features.map((feature, idx) => (
                <span key={idx} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-gray-700 text-sm font-medium shadow-sm">
                  {feature}
                </span>
              ))}
            </div>
          </section>

          {/* Testimonials Carousel */}
          <section className="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-200 relative overflow-hidden shadow-sm">
            <Quote className="absolute top-4 right-4 w-24 h-24 text-gray-100 -z-10 rotate-12" />
            <h3 className="text-xl font-heading font-semibold text-gray-900 mb-6">Client Experiences</h3>
            
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
              {service.testimonials.map((testi, idx) => (
                <div key={idx} className="snap-center shrink-0 w-[280px] lg:w-[320px] flex flex-col justify-between">
                  <p className="text-gray-600 text-[14px] italic mb-6">"{testi.text}"</p>
                  <div className="flex items-center gap-3">
                    <img loading="lazy" decoding="async" src={testi.image} alt={testi.name} className="w-10 h-10 rounded-full border border-gray-200" />
                    <div>
                      <h5 className="text-gray-900 text-sm font-medium">{testi.name}</h5>
                      <span className="text-gray-500 text-[12px]">{testi.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section>
            <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-3">
              {service.faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  className={`border rounded-xl overflow-hidden transition-colors ${openFaq === idx ? 'bg-white border-primary shadow-md' : 'bg-gray-50 border-gray-200 hover:bg-white hover:border-gray-300 shadow-sm'}`}
                >
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left px-5 py-4 flex justify-between items-center"
                  >
                    <span className="text-gray-900 font-medium text-[15px] pr-4">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-300 shrink-0 ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-5 pb-4 text-gray-600 text-[14px]"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </motion.div>
  );
};

export default ExpandedServicePanel;
