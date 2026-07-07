import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import AstroInsights from '../components/UI/AstroInsights';

const Insights = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.state?.restoreInsights) {
      window.scrollTo(0, 0);
    }
  }, [location.state]);

  return (
    <motion.main 
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="pt-28 min-h-screen bg-background"
    >
      <AstroInsights />
    </motion.main>
  );
};

export default Insights;
