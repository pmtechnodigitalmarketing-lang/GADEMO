import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock, Sparkles, Send } from 'lucide-react';
import { cn } from '../../utils/cn';

const BrandIcon = ({ name }) => {
  switch (name) {
    case 'instagram':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
    case 'facebook':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
    case 'youtube':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M2.5 7.1C2.5 7.1 2 9.4 2 12c0 2.6.5 4.9.5 4.9S3.8 19 6.4 19.3c1.7.2 5.6.2 5.6.2s3.9 0 5.6-.2c2.6-.3 3.9-2.4 3.9-2.4s.5-2.3.5-4.9c0-2.6-.5-4.9-.5-4.9C20.2 5 17.6 4.7 17.6 4.7S13.7 4.5 12 4.5c-1.7 0-5.6.2-5.6.2C3.8 5 2.5 7.1 2.5 7.1z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>;
    case 'linkedin':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>;
    default:
      return null;
  }
}

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const stagger = {
    visible: {
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <section id="contact" className="pt-10 pb-32 relative bg-[#FAF9F6] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-accent-gold/5 rounded-full blur-[200px] mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[200px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <Sparkles className="w-6 h-6 text-accent-gold mb-4" />
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-gray-900">Connect With The Cosmos</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gold to-transparent mb-6" />
            <p className="text-gray-600 max-w-2xl text-lg font-light">
              Reach out to schedule your personalized reading or to inquire about our spiritual services.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 max-w-6xl mx-auto">
          
          {/* Left: Contact Info */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            {[
              { icon: Phone, title: "Phone", info: "+1 (868) 393-9666" },
              { icon: MessageCircle, title: "WhatsApp", info: "+1 (868) 393-9666" },
              { icon: Mail, title: "Email", info: "pandithsaidevtt123@gmail.com" },
              { icon: MapPin, title: "Office Address", info: "2 Jubilee St, Tunapuna, Trinidad & Tobago" },
              { icon: Clock, title: "Working Hours", info: "Mon-Sat: 10:00 AM - 8:00 PM (PST)" },
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-gray-200 shadow-sm group-hover:border-accent-gold/50 group-hover:bg-accent-gold/10 transition-all duration-300 shrink-0">
                  <item.icon className="w-5 h-5 text-gray-500 group-hover:text-accent-gold transition-colors" />
                </div>
                <div>
                  <h4 className="text-accent-gold uppercase tracking-widest text-xs font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-700 text-lg font-light group-hover:text-gray-900 transition-colors">{item.info}</p>
                </div>
              </motion.div>
            ))}

            {/* Social Icons */}
            <motion.div variants={fadeInUp} className="mt-6 pt-8 border-t border-gray-200">
              <h4 className="text-accent-gold uppercase tracking-widest text-xs font-semibold mb-6">Follow Our Journey</h4>
              <div className="flex gap-4">
                {['instagram', 'facebook', 'youtube', 'linkedin'].map((network) => (
                  <a 
                    key={network} 
                    href="#"
                    className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-primary hover:shadow-[0_0_15px_rgba(250,37,94,0.2)] transition-all duration-300 hover:-translate-y-1"
                  >
                    <BrandIcon name={network} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Glassmorphism Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-3"
          >
            <form 
              onSubmit={handleSubmit}
              className="bg-white p-8 md:p-12 rounded-[2rem] border border-gray-200 shadow-2xl"
            >
              <h3 className="text-3xl font-heading font-bold mb-8 text-gray-900">Book Your Consultation</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Full Name</label>
                  <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300" placeholder="Jane Doe" />
                </div>
                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Email</label>
                  <input required type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300" placeholder="jane@example.com" />
                </div>
                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Phone</label>
                  <input required type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300" placeholder="+1 (___) ___-____" />
                </div>
                {/* Select Service */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Select Service</label>
                  <select required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300 appearance-none [&>option]:bg-white [&>option]:text-gray-900">
                    <option value="" disabled selected>Choose a reading...</option>
                    <option value="natal">Natal Chart Analysis</option>
                    <option value="tarot">Tarot & Oracle</option>
                    <option value="synastry">Synastry Reading</option>
                    <option value="business">Business Astrology</option>
                  </select>
                </div>
                {/* Birth Date */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Birth Date</label>
                  <input required type="date" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300 [color-scheme:light]" />
                </div>
                {/* Birth Time */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Birth Time (Exact)</label>
                  <input required type="time" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300 [color-scheme:light]" />
                </div>
              </div>

              {/* Birth Place */}
              <div className="flex flex-col gap-2 mb-6">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">City & Country of Birth</label>
                <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300" placeholder="e.g. Paris, France" />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2 mb-8">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Your Message / Intentions</label>
                <textarea required rows="4" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-accent-gold focus:bg-white transition-all duration-300 resize-none" placeholder="What are you seeking clarity on?" />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent-gold text-white font-bold uppercase tracking-widest hover:shadow-[0_0_30px_rgba(250,37,94,0.4)] transition-all duration-500 flex items-center justify-center gap-3 group relative overflow-hidden",
                  isSubmitting && "opacity-80 cursor-not-allowed"
                )}
              >
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                <span className="relative z-10">{isSubmitting ? "Cosmic Energies Aligning..." : "Book Consultation"}</span>
                {!isSubmitting && <Send className="w-5 h-5 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
