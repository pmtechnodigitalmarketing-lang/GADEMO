import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProcessSection = () => {
  return (
    <section className="py-12 relative bg-[#FAF9F6] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[30rem] bg-accent-gold/5 rounded-[100%] blur-[120px]" />
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* CTA Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto bg-white p-10 lg:p-16 rounded-[2.5rem] border border-gray-200 relative overflow-hidden group shadow-xl"
        >
          {/* Inner Glow Hover Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/10 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-6 relative z-10 tracking-wide">
            Begin Your Journey Today
          </h3>
          <p className="text-gray-600 font-light text-lg mb-10 relative z-10 max-w-2xl mx-auto leading-relaxed">
            Take the first step toward clarity and confidence with a personalized astrology consultation tailored to your unique life path.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center relative z-10 px-12 py-5 bg-gradient-to-r from-primary to-accent-gold rounded-full text-white font-bold uppercase tracking-widest text-sm transition-all duration-500 hover:shadow-[0_0_40px_rgba(250,37,94,0.4)] hover:-translate-y-1 overflow-hidden group/btn"
          >
            <span className="relative z-10">Book Your Consultation</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-500" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default ProcessSection;
