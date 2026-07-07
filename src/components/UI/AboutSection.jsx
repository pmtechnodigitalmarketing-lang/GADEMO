import { motion } from 'framer-motion';
import { Sparkles, Calendar, Users, Star, Globe, CheckCircle } from 'lucide-react';
import astrologerImg from '../../assets/astrologer.webp';

const trustBadges = [
  { value: "20+ Years", label: "of Experience", icon: Calendar },
  { value: "90,000+", label: "Happy Clients", icon: Users },
  { value: "Worldwide", label: "Serving Clients", icon: Globe },
  { value: "Personalized", label: "Astrology Guidance", icon: CheckCircle },
];

const AboutSection = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const stagger = {
    visible: {
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <section id="about" className="pt-20 pb-8 relative overflow-hidden bg-[#FAF9F6]">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-accent-pink/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-primary/5 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left Column: Portrait & Info */}
          <div className="flex flex-col lg:order-1 order-1 items-center w-full max-w-[420px] sm:max-w-[480px] mx-auto">

            {/* Portrait Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative flex justify-center items-center w-full aspect-square"
            >
              {/* Background Gradient Aura */}
              <div className="absolute inset-[-30%] bg-[radial-gradient(circle_at_center,_rgba(248,229,229,0.8)_0%,_rgba(250,249,246,0.2)_50%,_transparent_70%)] blur-2xl -z-20 pointer-events-none" />

              {/* Floating Decorative Orbits */}
              <div className="absolute inset-[-15%] rounded-full border border-accent-gold/20 animate-spin -z-10 pointer-events-none" style={{ animationDuration: '40s' }} />
              <div className="absolute inset-[-5%] rounded-full border border-accent-pink/20 animate-spin -z-10 pointer-events-none" style={{ animationDuration: '60s', animationDirection: 'reverse' }} />

              {/* Animated Floating Container */}
              <div
                className="w-full h-full relative group transition-all duration-500 cursor-pointer animate-float hover:scale-[1.03] hover:drop-shadow-[0_25px_45px_rgba(212,175,55,0.3)]"
                style={{ filter: 'drop-shadow(0 15px 35px rgba(212,175,55,0.15))' }}
              >
                {/* Outer Glass Layer */}
                <div
                  className="absolute inset-0 bg-white/30 backdrop-blur-md z-0"
                  style={{ borderRadius: '120px 20px 120px 20px' }}
                />

                {/* Double Gold Border */}
                <div
                  className="absolute inset-[3px] bg-gradient-to-br from-accent-gold via-accent-pink to-accent-gold z-0 opacity-80"
                  style={{ borderRadius: '117px 18px 117px 18px' }}
                />

                <div
                  className="absolute inset-[5px] bg-[#FAF9F6] z-0"
                  style={{ borderRadius: '115px 16px 115px 16px' }}
                />

                <div
                  className="absolute inset-[9px] bg-accent-gold/40 z-0"
                  style={{ borderRadius: '111px 13px 111px 13px' }}
                />

                {/* Image Container */}
                <div
                  className="absolute inset-[11px] bg-[#FAF9F6] z-10 overflow-hidden"
                  style={{ borderRadius: '109px 11px 109px 11px' }}
                >
                  {/* Inner glow effect */}
                  <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(212,175,55,0.25)] z-20 pointer-events-none" />
                  <img loading="lazy" decoding="async"
                    src={astrologerImg}
                    alt="Professional Astrologer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Floating Stars / Decorations */}
                <div className="absolute -top-6 right-[15%] text-accent-gold z-30 pointer-events-none animate-float" style={{ animationDuration: '4s' }}>
                  <Sparkles className="w-10 h-10 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                </div>
                <div className="absolute bottom-[8%] -left-8 text-accent-pink z-30 pointer-events-none animate-float" style={{ animationDuration: '5s' }}>
                  <Star className="w-8 h-8 fill-current drop-shadow-[0_0_10px_rgba(195,158,160,0.5)]" />
                </div>
                <div className="absolute top-[20%] -left-2 text-primary z-30 pointer-events-none animate-float" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>
                  <Sparkles className="w-5 h-5 drop-shadow-[0_0_8px_rgba(250,37,94,0.4)]" />
                </div>

              </div>
            </motion.div>

            {/* Added Information Below Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10 lg:mt-12 text-center px-4"
            >
              <div className="inline-flex items-center justify-center gap-2 mb-4">
                <Star className="w-4 h-4 text-accent-gold fill-accent-gold" />
                <Star className="w-4 h-4 text-accent-gold fill-accent-gold" />
                <Star className="w-4 h-4 text-accent-gold fill-accent-gold" />
                <Star className="w-4 h-4 text-accent-gold fill-accent-gold" />
                <Star className="w-4 h-4 text-accent-gold fill-accent-gold" />
              </div>
              <p className="text-lg md:text-xl font-heading font-medium text-gray-800 italic leading-relaxed">
                "Astrology is not about predicting fate, but empowering your soul's journey with clarity and purpose."
              </p>
              <h4 className="text-primary font-bold uppercase tracking-[0.2em] text-sm mt-5">
                — Pandith Saidev
              </h4>
            </motion.div>

          </div>

          {/* Right Column: Information Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="flex flex-col h-full justify-center lg:order-2 order-2"
          >
            {/* Info Card */}
            <div className="bg-[#F0EFEB]/70 backdrop-blur-xl border border-accent-gold/20 rounded-[2rem] p-8 lg:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] relative overflow-hidden">
              {/* Card internal glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

              <motion.div variants={fadeUp} className="flex items-center gap-4 mb-4">
                <span className="text-accent-gold tracking-[0.2em] uppercase text-xs font-semibold">
                  Meet The Astrologer
                </span>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-accent-gold/50 to-transparent" />
              </motion.div>

              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-heading font-bold mb-3 text-gray-900 tracking-[0.5px]">
                Pandith Saidev
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg md:text-xl text-primary font-semibold mb-6 tracking-[0.3px]">
                Master Vedic Astrologer & Spiritual Guide
              </motion.p>

              {/* Badges/Tags */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-8">
                {['20+ Years Exp.', 'Certified Jyotish', 'English, Hindi, Sanskrit', 'Vedic & Western'].map((tag, idx) => (
                  <span key={idx} className="px-4 py-1.5 bg-white/80 rounded-full text-xs font-medium text-gray-700 border border-gray-200 shadow-sm">
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-5 text-gray-600 leading-[1.7] text-[16px] font-medium mb-10">
                <p className="text-gray-800 font-bold text-[17px] border-l-2 border-accent-gold pl-4 italic">
                  "Best World Renowned Astrologer & Psychic Reader, Trinidad. Generation to Generation Astrologer – Now 29th Generation Astrologer."
                </p>
                <p>
                  Rooted in authentic Vedic Astrology, my spiritual mission is to illuminate the paths of those seeking clarity. For over two decades, I have provided personalized astrological guidance to help individuals decode their cosmic karma.
                </p>
                <p>
                  From intricate birth chart analyses to compassionate spiritual counseling, every consultation is designed to empower you to align your life with the wisdom of the stars.
                </p>
              </motion.div>

              {/* Trust Badges */}
              <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trustBadges.map((badge, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUp}
                    className="bg-white/90 backdrop-blur shadow-sm p-4 rounded-2xl flex items-center gap-4 border border-gray-100 hover:border-accent-gold/50 hover:bg-white hover:shadow-[0_4px_20px_rgba(212,175,55,0.1)] transition-all duration-300 group cursor-default"
                  >
                    <div className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <badge.icon className="w-6 h-6 text-primary group-hover:text-accent-gold transition-colors duration-300" />
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-gray-900 leading-tight tracking-[0.3px] group-hover:text-primary transition-colors">{badge.value}</div>
                      <div className="text-[13px] text-gray-500 font-medium">{badge.label}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
