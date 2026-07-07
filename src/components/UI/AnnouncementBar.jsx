import React from 'react';
import { Sparkles } from 'lucide-react';

const AnnouncementBar = () => {
  const marqueeText = (
    <span className="text-white font-bold text-[13px] md:text-[15px] tracking-[0.5px] drop-shadow-md flex items-center">
      <span className="text-[#FFF2D7] drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] mr-1">
        Sai Dev
      </span>
      – Best World Renowned Astrologer & Psychic Reader, Trinidad. Generation to Generation Astrologer – 
      <span className="text-[#FFF2D7] ml-1">Now 29th Generation Astrologer.</span>
    </span>
  );

  return (
    <div className="relative w-full h-[36px] md:h-[44px] lg:h-[48px] bg-gradient-to-r from-primary via-[#D4AF37] to-primary overflow-hidden flex items-center shadow-[0_4px_20px_rgba(212,175,55,0.2)] z-[60]">
      {/* Background Particles/Stars */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-[300px] h-full bg-white/20 blur-[20px]" />
        <div className="absolute top-0 right-1/4 w-[200px] h-full bg-white/20 blur-[20px]" />
      </div>

      {/* Marquee Container */}
      <div className="flex whitespace-nowrap animate-marquee-announcement hover:[animation-play-state:paused] group/marquee w-max cursor-default">
        {/* We duplicate the content to ensure a seamless loop. */}
        {[...Array(4)].map((_, groupIdx) => (
          <div key={groupIdx} className="flex items-center px-4 md:px-8">
            {marqueeText}
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white animate-pulse ml-8" />
          </div>
        ))}
      </div>

      {/* Internal CSS for the marquee animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee-announcement {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee-announcement {
          animation: marquee-announcement 35s linear infinite;
        }
      `}} />
    </div>
  );
};

export default AnnouncementBar;

