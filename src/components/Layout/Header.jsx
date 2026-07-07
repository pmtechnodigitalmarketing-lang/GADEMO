import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sparkles, X, Home, Info, MapPin, BookOpen, Star, Phone, Calendar, MessageCircle, Mail } from 'lucide-react';
import { cn } from '../../utils/cn';
import AnnouncementBar from '../UI/AnnouncementBar';
import logoImg from '../../assets/hero images/logo.webp';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Services', href: '/services', icon: Sparkles },
    { name: 'Astro Insights', href: '/insights', icon: Moon },
    { name: 'Contact', href: '/contact', icon: Phone },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex flex-col"
    >
      {/* Premium Layered Background */}
      <div 
        className={cn(
          "absolute inset-0 pointer-events-none transition-all duration-500 ease-in-out -z-10",
          isScrolled 
            ? "backdrop-blur-[24px] shadow-[0_12px_40px_rgba(212,175,55,0.15)] border-b border-[#D4AF37]/50" 
            : "backdrop-blur-[18px] shadow-[0_8px_30px_rgba(212,175,55,0.08)] border-b border-[#D4AF37]/35"
        )}
        style={{
          background: isScrolled
            ? 'linear-gradient(135deg, rgba(250,249,246,0.98) 0%, rgba(248,229,229,0.98) 35%, rgba(250,249,246,0.98) 70%, rgba(240,239,235,0.98) 100%)'
            : 'linear-gradient(135deg, rgba(250,249,246,0.90) 0%, rgba(248,229,229,0.90) 35%, rgba(250,249,246,0.90) 70%, rgba(240,239,235,0.90) 100%)',
          backgroundSize: '200% 200%',
          animation: 'luxury-gradient-move 18s ease infinite'
        }}
      />
      
      {/* Decorative Glow */}
      <div className="absolute inset-0 pointer-events-none -z-20 overflow-hidden opacity-15">
        <div className="absolute top-[-50px] left-[10%] w-[300px] h-[150px] bg-[#C39EA0] blur-[80px] rounded-full" />
        <div className="absolute top-[-50px] right-[10%] w-[300px] h-[150px] bg-[#F8E5E5] blur-[80px] rounded-full" />
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes luxury-gradient-move {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}} />
      <AnnouncementBar />
      <div className={cn("container mx-auto px-4 lg:px-8 flex items-center justify-between transition-all duration-500 relative", isScrolled ? 'h-[76px]' : 'h-[90px]')}>
        
        {/* Mobile Spacer */}
        <div className="w-10 xl:hidden shrink-0" />

        {/* Logo Section */}
        <Link to="/" className="flex items-center justify-center group absolute left-1/2 -translate-x-1/2 xl:static xl:translate-x-0 xl:left-auto z-10">
          <img 
            src={logoImg} 
            alt="Pandith Saidev" 
            className={cn(
              "w-auto transition-transform duration-500 object-contain group-hover:scale-105",
              isScrolled ? "h-[65px]" : "h-[85px]"
            )}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-[16px] font-medium leading-[1.5] tracking-[0.4px] relative group transition-all duration-300 px-3 py-1.5 rounded-full flex items-center gap-1.5",
                  isActive 
                    ? "text-primary font-semibold bg-accent-light border border-accent-gold/40 shadow-sm" 
                    : "text-gray-800 hover:text-primary hover:font-semibold hover:-translate-y-[2px]"
                )}
              >
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_rgba(250,37,94,0.6)] animate-pulse" />}
                {link.name}
                
                {/* Hover Underline */}
                {!isActive && (
                  <span className="absolute bottom-0 left-3 h-[1px] bg-accent-gold w-0 group-hover:w-[calc(100%-24px)] transition-all duration-300 ease-out" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden xl:block">
          <Link to="/contact" className="px-6 py-2.5 rounded-full bg-primary text-white font-semibold text-[15px] tracking-[0.5px] border border-accent-gold/50 shadow-[0_4px_15px_rgba(250,37,94,0.2)] hover:bg-[#E01C50] hover:shadow-[0_6px_20px_rgba(212,175,55,0.4)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 relative overflow-hidden group flex items-center gap-2">
            <span className="relative z-10">Book Consultation</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle (Hamburger) */}
        <button
          className="xl:hidden relative w-10 h-10 flex items-center justify-center rounded-full bg-accent-light/50 border border-accent-gold/30 text-primary hover:bg-accent-light transition-colors z-[60]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
        >
          <div className="relative w-5 h-4 flex flex-col justify-between overflow-hidden">
            <span className={cn("w-full h-[2px] bg-primary rounded-full transition-all duration-300 origin-left", mobileMenuOpen && "rotate-45 translate-x-[2px]")} />
            <span className={cn("w-full h-[2px] bg-primary rounded-full transition-all duration-300", mobileMenuOpen && "opacity-0 translate-x-4")} />
            <span className={cn("w-full h-[2px] bg-primary rounded-full transition-all duration-300 origin-left", mobileMenuOpen && "-rotate-45 translate-x-[2px]")} />
          </div>
        </button>
      </div>

      {/* Mobile Nav Drawer Overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[55] xl:hidden transition-opacity duration-500",
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Nav Drawer */}
      <div 
        className={cn(
          "fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#FAF9F6] border-l border-accent-gold z-[55] xl:hidden transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col shadow-2xl",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="h-[90px] flex items-center px-6 border-b border-gray-200">
          <span className="font-heading text-2xl font-bold tracking-widest text-gray-900">MENU</span>
        </div>

        {/* Scrollable Links */}
        <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
          {navLinks.map((link, idx) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300",
                  isActive 
                    ? "bg-accent-light border border-accent-gold/30" 
                    : "bg-[#F0EFEB] hover:bg-accent-light"
                )}
                onClick={() => setMobileMenuOpen(false)}
                style={{ transitionDelay: mobileMenuOpen ? `${idx * 50}ms` : '0ms' }}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                  isActive ? "bg-white shadow-sm" : "bg-white/50"
                )}>
                  <link.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-gray-600")} />
                </div>
                <span className={cn(
                  "text-[18px] tracking-[0.4px] leading-[1.5]",
                  isActive ? "text-primary font-semibold" : "text-gray-800 font-medium"
                )}>
                  {link.name}
                </span>
                {isActive && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(250,37,94,0.6)] animate-pulse" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Bottom Actions Area */}
        <div className="bg-[#F0EFEB] p-6 border-t border-accent-gold/20 flex flex-col gap-3 rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
          <Link 
            to="/contact" 
            onClick={() => setMobileMenuOpen(false)} 
            className="w-full py-4 rounded-full bg-primary text-white font-semibold text-[16px] tracking-[0.5px] text-center shadow-[0_4px_15px_rgba(250,37,94,0.2)] border border-accent-gold/50 flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5 text-accent-gold" />
            Book Consultation
          </Link>
          <div className="grid grid-cols-3 gap-3">
            <a href="https://wa.me/18683939666" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center py-3 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-accent-gold/50 transition-colors">
              <MessageCircle className="w-5 h-5 text-primary mb-1" />
              <span className="text-[10px] font-semibold text-gray-600">WhatsApp</span>
            </a>
            <a href="tel:+18683939666" className="flex flex-col items-center justify-center py-3 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-accent-gold/50 transition-colors">
              <Phone className="w-5 h-5 text-primary mb-1" />
              <span className="text-[10px] font-semibold text-gray-600">Call</span>
            </a>
            <a href="mailto:pandithsaidevtt123@gmail.com" className="flex flex-col items-center justify-center py-3 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-accent-gold/50 transition-colors">
              <Mail className="w-5 h-5 text-primary mb-1" />
              <span className="text-[10px] font-semibold text-gray-600">Email</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
