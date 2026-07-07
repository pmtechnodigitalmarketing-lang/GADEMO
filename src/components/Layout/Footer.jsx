import { useState, useEffect } from 'react';
import { Moon, ArrowUp, Send, Mail } from 'lucide-react';
import { cn } from '../../utils/cn';
import logoImg from '../../assets/hero images/logo.webp';

const BrandIcon = ({ name }) => {
  switch (name) {
    case 'instagram':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
    case 'facebook':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
    case 'youtube':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M2.5 7.1C2.5 7.1 2 9.4 2 12c0 2.6.5 4.9.5 4.9S3.8 19 6.4 19.3c1.7.2 5.6.2 5.6.2s3.9 0 5.6-.2c2.6-.3 3.9-2.4 3.9-2.4s.5-2.3.5-4.9c0-2.6-.5-4.9-.5-4.9C20.2 5 17.6 4.7 17.6 4.7S13.7 4.5 12 4.5c-1.7 0-5.6.2-5.6.2C3.8 5 2.5 7.1 2.5 7.1z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>;
    case 'linkedin':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>;
    default:
      return null;
  }
}

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#FAF9F6] border-t border-gray-200 pt-24 pb-8 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60rem] h-[20rem] bg-accent-gold/10 rounded-t-[100%] blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand & Social (Spans 4) */}
          <div className="lg:col-span-4 flex flex-col">
            <a href="#" aria-label="Pandith Saidev Homepage" className="group mb-6 w-max block">
              <img 
                src={logoImg} 
                alt="Pandith Saidev" 
                className="h-[80px] md:h-[100px] w-auto object-contain group-hover:scale-105 transition-transform duration-500" 
              />
            </a>
            <p className="text-gray-600 leading-relaxed font-light mb-8 max-w-sm">
              Illuminating your cosmic path with authentic Vedic wisdom, precise astrological insights, and unwavering spiritual dedication.
            </p>
            <div className="flex gap-4">
              {['instagram', 'facebook', 'youtube', 'linkedin'].map((network) => (
                <a 
                  key={network} 
                  href="#"
                  aria-label={`Follow us on ${network}`}
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-accent-gold hover:bg-white hover:border-accent-gold hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300 transform hover:-translate-y-1"
                >
                  <BrandIcon name={network} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (Spans 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-lg mb-6 text-gray-900 tracking-wide">Explore</h4>
            <ul className="flex flex-col gap-4">
              {['Home', 'About Our Journey', 'Process', 'Testimonials', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-600 hover:text-accent-gold transition-colors font-light text-[15px] flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-accent-gold transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Insights (Spans 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-lg mb-6 text-gray-900 tracking-wide">Services</h4>
            <ul className="flex flex-col gap-4">
              {['Natal Chart', 'Tarot & Oracle', 'Marriage Matching', 'Career Guidance', 'Astro Insights (Blog)'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-600 hover:text-accent-gold transition-colors font-light text-[15px] flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-accent-gold transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter (Spans 4) */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h4 className="font-heading font-bold text-lg mb-2 text-gray-900 tracking-wide flex items-center gap-2">
                <Mail className="w-5 h-5 text-accent-gold" />
                Join The Cosmos
              </h4>
              <p className="text-gray-600 text-[15px] font-light mb-6">
                Subscribe to receive weekly horoscopes, planetary transit updates, and exclusive spiritual offers.
              </p>
              <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  aria-label="Email Address"
                  placeholder="Enter your email..." 
                  className="w-full bg-[#FAF9F6] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-[15px] focus:outline-none focus:border-accent-gold transition-colors"
                  required
                />
                <button 
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent-gold text-white font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(250,37,94,0.3)] transition-all duration-300 flex items-center justify-center shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[15px] font-light">
            &copy; {new Date().getFullYear()} Pandith Saidev Astrology. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-[15px] font-light text-gray-500">
            <a href="#" className="hover:text-accent-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Terms of Service</a>
          </div>

          {/* Back to Top Button */}
          <button 
            onClick={scrollToTop}
            className={cn(
              "fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-accent-gold text-white flex items-center justify-center shadow-premium hover:-translate-y-2 transition-all duration-500 z-50",
              showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
            )}
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
