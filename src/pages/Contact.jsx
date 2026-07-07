import { useEffect } from 'react';
import ContactSection from '../components/UI/ContactSection';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-28 min-h-screen bg-background">
      <ContactSection />
    </main>
  );
};

export default Contact;
