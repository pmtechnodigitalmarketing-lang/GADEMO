import { useEffect } from 'react';
import AboutSection from '../components/UI/AboutSection';
import WhyChooseUs from '../components/UI/WhyChooseUs';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-36 min-h-screen bg-background flex flex-col items-center">
      <div className="w-full">
        <AboutSection />
        <WhyChooseUs />
      </div>
    </main>
  );
};

export default About;
