import { useEffect } from 'react';
import ServicesSection from '../components/UI/ServicesSection';
import ProcessSection from '../components/UI/ProcessSection';

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <ServicesSection />
      <ProcessSection />
    </main>
  );
};

export default Services;
