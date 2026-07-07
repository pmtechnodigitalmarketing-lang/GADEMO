import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Star, Heart, Briefcase, Users, Sun, Gem, Home, FileText, 
  Calendar, Shield, ShieldCheck, CheckCircle2, MessageCircle, Phone, Mail,
  ChevronRight, MapPin
} from 'lucide-react';
import { cityData, servicesList } from '../data/locationsData';
import { cn } from '../utils/cn';

const LocationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the location data based on the URL param
  const locationName = Object.keys(cityData).find(
    (key) => key.toLowerCase().replace(/\s+/g, '-') === id
  );

  const data = locationName ? cityData[locationName] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9F6]">
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-4">Location Not Found</h1>
        <button 
          onClick={() => navigate('/')} 
          className="px-6 py-3 bg-primary text-white rounded-full font-bold shadow-md"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] relative">
      
      {/* Fixed Back Navigation */}
      <div className="fixed top-[140px] left-4 sm:left-8 z-[60]">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary border-[1.5px] border-[#D4AF37] text-white shadow-lg hover:shadow-[0_8px_20px_rgba(250,37,94,0.3)] transition-all duration-300 group hover:-translate-x-1"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold text-sm tracking-wide">Back to Locations</span>
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex flex-col items-center justify-center overflow-hidden pt-[140px] pb-10">
        <div className="absolute inset-0 z-0">
          <img 
            src={data.image} 
            alt={locationName} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold tracking-widest text-sm mb-6 uppercase">
              <span className="text-lg">🇹🇹</span> {data.type}
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 drop-shadow-lg leading-tight">
              Astrology Services in <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FCE596] italic">
                {locationName}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 font-light leading-relaxed max-w-3xl drop-shadow-md">
              {data.intro}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Available Services */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
              Available Services in <span className="text-primary">{locationName}</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Discover our comprehensive range of premium astrological services, personalized for your unique life path.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative bg-white rounded-3xl border border-gray-100 hover:border-[#D4AF37]/50 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(212,175,55,0.2)] transition-all duration-500 overflow-hidden flex flex-col"
              >
                {/* Image Section */}
                <div className="relative w-full h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] transition-all duration-500 shadow-lg">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-grow relative">
                  {/* Decorative background glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[50px] group-hover:bg-[#D4AF37]/10 transition-colors duration-500 pointer-events-none" />
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors relative z-10">
                    {service.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow relative z-10">
                    {service.desc}
                  </p>
                  
                  <Link to={`/service/${service.id}`} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:text-[#D4AF37] transition-colors mt-auto relative z-10">
                    Learn More <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#F0EFEB] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/40 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
              Why Choose Our Astrology Services
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Personalized Consultations", desc: "Every reading is uniquely tailored to your birth chart and life circumstances." },
              { icon: ShieldCheck, title: "Confidential Sessions", desc: "Your privacy is paramount. All consultations are strictly confidential." },
              { icon: Star, title: "Experienced Astrologers", desc: "Guidance from masters with decades of experience in Vedic astrology." },
              { icon: Phone, title: "Online & Remote", desc: "Connect from the comfort of your home via video call or phone." },
              { icon: Sun, title: "Accurate Predictions", desc: "Precision-driven forecasts using advanced astrological methodologies." },
              { icon: Heart, title: "Client-Focused", desc: "Compassionate advice aimed at your emotional and spiritual well-being." }
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-[#D4AF37]">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Testimonials */}
      <section className="py-24 relative bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
              What Clients in <span className="text-gradient">{locationName}</span> Say
            </h2>
            <p className="text-gray-600 text-lg">
              Read authentic experiences from individuals we've guided in your area.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {data.testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#FAF9F6] p-8 rounded-3xl border border-gray-100 shadow-lg hover:-translate-y-2 transition-transform duration-500 relative"
              >
                {/* Quote mark decoration */}
                <div className="absolute top-6 right-8 text-6xl font-serif text-primary/10 select-none">"</div>
                
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="flex items-center gap-4">
                    {testimonial.image ? (
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-14 h-14 rounded-full border-2 border-[#D4AF37] shadow-md object-cover"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent-pink flex items-center justify-center text-white text-xl font-bold shadow-md">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <span className="text-xs text-gray-500 font-medium">{locationName}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Verified Badge */}
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-[#D4AF37]/40 rounded-full shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider">Verified Client</span>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4 text-[#D4AF37]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed italic mb-6 relative z-10 text-lg">
                  "{testimonial.text}"
                </p>
                
                <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                  <span className="text-xs font-bold text-primary bg-primary/5 px-3 py-1 rounded-full">
                    {testimonial.type}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {testimonial.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "5000+", label: "Happy Clients" },
              { number: "20+", label: "Years Experience" },
              { number: "98%", label: "Client Satisfaction" },
              { number: "24/7", label: "Online Consultation" }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-[#D4AF37] mb-2">{stat.number}</div>
                <div className="text-sm md:text-base font-medium tracking-wide uppercase text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">Common questions from our clients in {locationName}.</p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {data.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-[#D4AF37]/30 transition-colors">
                <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-start gap-3">
                  <MessageCircle className="w-6 h-6 text-primary shrink-0" />
                  {faq.q}
                </h4>
                <p className="text-gray-600 leading-relaxed pl-9">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-primary" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Discover Your Future?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Book a consultation today and let the stars guide you towards success, happiness, and peace in {locationName}.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FCE596] text-gray-900 rounded-full font-bold uppercase tracking-wider hover:scale-105 transition-transform shadow-[0_10px_25px_rgba(212,175,55,0.4)]">
              Book Consultation
            </Link>
            <a href="https://wa.me/18683939666" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-gray-900 transition-all shadow-lg flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Related Locations */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-heading font-bold text-gray-900 mb-8">
            Explore Related Locations
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {data.related.map((loc, idx) => {
              const slug = loc.toLowerCase().replace(/\s+/g, '-');
              return (
                <Link 
                  key={idx} 
                  to={`/locations/${slug}`}
                  className="px-6 py-3 bg-[#FAF9F6] border border-gray-200 rounded-full font-medium text-gray-700 hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors shadow-sm flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  {loc}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};

export default LocationDetails;
