import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MessageSquare, MessageCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

// Custom WhatsApp SVG for accuracy
const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const leftButtons = [
  { 
    id: 'email', icon: Mail, label: 'Email Us', href: 'mailto:pandithsaidevtt123@gmail.com', 
    gradient: 'bg-gradient-to-tr from-[#D44638] to-[#EA4335]', 
    shadow: 'shadow-[0_4px_15px_rgba(234,67,53,0.3)] group-hover/fbtn:shadow-[0_8px_25px_rgba(234,67,53,0.5)]'
  },
  { 
    id: 'whatsapp', icon: WhatsAppIcon, label: 'WhatsApp Chat', href: 'https://wa.me/18683939666', 
    gradient: 'bg-gradient-to-tr from-[#128C7E] to-[#25D366]', 
    shadow: 'shadow-[0_4px_15px_rgba(37,211,102,0.3)] group-hover/fbtn:shadow-[0_8px_25px_rgba(37,211,102,0.5)]'
  }
];

const rightButtons = [
  { 
    id: 'call', icon: Phone, label: 'Call Now', href: 'tel:+18683939666', 
    gradient: 'bg-gradient-to-tr from-[#0F9D58] to-[#34C759]', 
    shadow: 'shadow-[0_4px_15px_rgba(52,199,89,0.3)] group-hover/fbtn:shadow-[0_8px_25px_rgba(52,199,89,0.5)]'
  },
  { 
    id: 'sms', icon: MessageSquare, label: 'Send SMS', href: 'sms:+18683939666', 
    gradient: 'bg-gradient-to-tr from-[#0052D4] to-[#4364F7]', 
    shadow: 'shadow-[0_4px_15px_rgba(67,100,247,0.3)] group-hover/fbtn:shadow-[0_8px_25px_rgba(67,100,247,0.5)]'
  }
];

const FloatingButton = ({ icon: Icon, label, href, side, delay, gradient, shadow }) => {
  return (
    <motion.div
      initial={{ x: side === 'left' ? -100 : 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 100, 
        damping: 15, 
        delay: delay,
        duration: 0.8
      }}
      className="relative flex items-center group/tooltip"
    >
      <a 
        href={href}
        target={href.startsWith('http') ? "_blank" : undefined}
        rel="noopener noreferrer"
        aria-label={label}
        className={cn(
          "relative flex items-center transition-all duration-400 ease-out border border-white/20 backdrop-blur-xl",
          gradient,
          shadow,
          "h-[52px] md:h-[60px] rounded-full overflow-hidden group/fbtn text-white",
          side === 'left' ? "flex-row" : "flex-row-reverse"
        )}
      >
        <div className="w-[52px] md:w-[60px] h-full flex items-center justify-center shrink-0 z-10 relative">
          <Icon className="w-5 h-5 md:w-6 md:h-6 text-white transition-all duration-400 group-hover/fbtn:rotate-6 group-hover/fbtn:scale-110 drop-shadow-md" />
        </div>
        
        {/* Desktop Expand on Hover */}
        <div className={cn(
          "hidden md:block max-w-0 overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/fbtn:max-w-[200px]",
          side === 'left' ? "pr-0 group-hover/fbtn:pr-6" : "pl-0 group-hover/fbtn:pl-6"
        )}>
          <span className="whitespace-nowrap text-[15px] font-bold text-white tracking-wide opacity-0 group-hover/fbtn:opacity-100 transition-opacity duration-300 delay-75 block drop-shadow-md">
            {label}
          </span>
        </div>
      </a>

      {/* Mobile/Tablet Tooltip (Visible on hover if expansion doesn't run) */}
      <div className={cn(
        "absolute md:hidden opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-opacity duration-300 z-50",
        "bg-white border border-gray-200 text-gray-900 text-xs font-semibold py-1.5 px-3 rounded-lg shadow-lg whitespace-nowrap",
        side === 'left' ? "left-[calc(100%+12px)]" : "right-[calc(100%+12px)]"
      )}>
        {label}
      </div>
    </motion.div>
  );
};

const FloatingContactButtons = () => {
  return (
    <div className="fixed inset-y-0 left-0 right-0 pointer-events-none z-[90] flex justify-between items-center px-4 md:px-6">
      
      {/* Left Side Buttons */}
      <div className="flex flex-col gap-4 md:gap-5 pointer-events-auto animate-float-idle">
        {leftButtons.map((btn, idx) => (
          <FloatingButton key={btn.id} {...btn} side="left" delay={0.2 + idx * 0.1} />
        ))}
      </div>

      {/* Right Side Buttons */}
      <div className="flex flex-col gap-4 md:gap-5 pointer-events-auto animate-float-idle-delayed">
        {rightButtons.map((btn, idx) => (
          <FloatingButton key={btn.id} {...btn} side="right" delay={0.4 + idx * 0.1} />
        ))}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float-idle {
          0%, 100% { transform: translateY(0) scale(1); filter: drop-shadow(0 0 0 rgba(212,175,55,0)); }
          50% { transform: translateY(-5px) scale(1.02); filter: drop-shadow(0 0 8px rgba(212,175,55,0.3)); }
        }
        @keyframes float-idle-delayed {
          0%, 100% { transform: translateY(0) scale(1); filter: drop-shadow(0 0 0 rgba(212,175,55,0)); }
          50% { transform: translateY(5px) scale(1.02); filter: drop-shadow(0 0 8px rgba(212,175,55,0.3)); }
        }
        .animate-float-idle {
          animation: float-idle 9s ease-in-out infinite;
        }
        .animate-float-idle-delayed {
          animation: float-idle-delayed 9s ease-in-out infinite;
          animation-delay: 2s;
        }
      `}} />
    </div>
  );
};

export default FloatingContactButtons;
