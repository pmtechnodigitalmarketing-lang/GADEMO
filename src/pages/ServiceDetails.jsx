import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Calendar, CheckCircle2, Star, MessageCircle, Clock, Video
} from 'lucide-react';
import { detailedServices } from '../data/servicesData';

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const service = detailedServices.find(s => s.id === id);

  if (!service) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center pt-24 px-4 text-center">
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Service Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md">We couldn't find the astrology service you're looking for. It may have been moved or removed.</p>
        <button 
          onClick={() => navigate('/services')}
          className="px-8 py-3 bg-gradient-to-r from-primary to-accent-gold text-white rounded-full font-bold uppercase tracking-widest hover:shadow-lg transition-all"
        >
          View All Services
        </button>
      </div>
    );
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-36 lg:pt-40 pb-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-pink/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-gold/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 max-w-6xl relative z-10">
        
        {/* Top Navigation */}
        <div className="mb-8 md:mb-12">
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-gray-500 hover:text-accent-gold transition-colors font-medium text-sm tracking-wider uppercase"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Previous Page
          </button>
        </div>

        {/* Hero Section of Service */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-gold via-accent-pink to-accent-gold rounded-3xl opacity-20 blur-xl translate-y-4" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/50 aspect-[4/3]">
              <img loading="lazy" decoding="async"
                src={service.image} 
                alt={service.title || "Service Detail"} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center justify-center p-3 bg-white/20 backdrop-blur-md rounded-2xl mb-4 border border-white/30">
                  <service.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-1/2"
          >
            <motion.h1 variants={fadeIn} className="text-4xl lg:text-6xl font-heading font-bold text-gray-900 mb-4 leading-tight">
              {service.title}
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl text-accent-gold font-medium mb-6 italic">
              "{service.tagline}"
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-sm text-gray-700 font-medium">
                <Clock className="w-4 h-4 text-accent-gold" />
                {service.duration}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-sm text-gray-700 font-medium">
                <Video className="w-4 h-4 text-accent-gold" />
                {service.mode.join(' / ')}
              </div>
            </motion.div>

            <motion.div variants={fadeIn}>
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-primary to-accent-gold text-white rounded-full font-bold uppercase tracking-widest hover:shadow-[0_0_30px_rgba(250,37,94,0.4)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
              >
                <Calendar className="w-5 h-5" />
                Book This Consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column (About & Process) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* About Service */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100"
            >
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-8 flex items-center gap-3">
                <Star className="w-6 h-6 text-accent-gold" />
                About This Service
              </h2>
              <div className="space-y-6 text-gray-600 font-light leading-relaxed text-lg">
                {service.about.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </motion.section>

            {/* What to Expect (Process) */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-gradient-to-br from-[#F0EFEB] to-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-200"
            >
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-8">What to Expect</h2>
              <div className="space-y-8">
                {service.process.map((step, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="w-12 h-12 shrink-0 bg-white rounded-full flex items-center justify-center font-heading font-bold text-accent-gold border border-accent-gold/20 shadow-sm group-hover:bg-accent-gold group-hover:text-white transition-colors duration-300">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
                      <p className="text-gray-600 font-light">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

          </div>

          {/* Right Column (Sidebar: Benefits, Features) */}
          <div className="space-y-8">
            
            {/* Benefits */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100"
            >
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-6">Key Benefits</h3>
              <ul className="space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-600 font-light">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-primary mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Highlights/Features */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100"
            >
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-6">Service Highlights</h3>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <span key={idx} className="px-4 py-2 bg-[#F0EFEB] text-gray-700 text-sm rounded-full font-medium border border-gray-200">
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Quick Contact Box */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-900 text-white rounded-[2rem] p-8 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/20 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-2xl font-heading font-bold mb-4 relative z-10">Have Questions?</h3>
              <p className="text-gray-300 font-light mb-6 text-sm leading-relaxed relative z-10">
                Not sure if this is the right service for you? Reach out to our team for guidance.
              </p>
              <Link 
                to="/contact"
                className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 hover:bg-white/20 rounded-full font-medium transition-colors border border-white/20 relative z-10"
              >
                <MessageCircle className="w-4 h-4" />
                Contact Support
              </Link>
            </motion.div>

          </div>
        </div>

        {/* Testimonials Section */}
        {service.testimonials && service.testimonials.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="mt-20 border-t border-gray-200 pt-16"
          >
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-10 text-center flex items-center justify-center gap-3">
              Client Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.testimonials.map((testimonial, idx) => (
                <div key={idx} className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)] transition-all duration-300 group">
                  <div className="flex items-center gap-4 mb-5">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-accent-gold/30 group-hover:border-accent-gold transition-colors"
                      loading="lazy" 
                      decoding="async"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500 font-medium">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent-gold fill-accent-gold" />
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed font-light italic flex-grow">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </main>
  );
};

export default ServiceDetails;
