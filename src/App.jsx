import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import SEO from './components/SEO/SEO';
import FloatingContactButtons from './components/UI/FloatingContactButtons';
import ErrorBoundary from './ErrorBoundary';

// Lazy loaded pages
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Services = React.lazy(() => import('./pages/Services'));
const Insights = React.lazy(() => import('./pages/Insights'));
const Contact = React.lazy(() => import('./pages/Contact'));
const BlogDetail = React.lazy(() => import('./pages/BlogDetail'));
const ServiceDetails = React.lazy(() => import('./pages/ServiceDetails'));
const LocationDetails = React.lazy(() => import('./pages/LocationDetails'));

const LazyRoute = ({ children }) => (
  <Suspense fallback={
    <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin"></div>
        <div className="text-gray-500 font-heading text-sm tracking-widest uppercase">Loading...</div>
      </div>
    </div>
  }>
    {children}
  </Suspense>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LazyRoute><Home /></LazyRoute>} />
        <Route path="/about" element={<LazyRoute><About /></LazyRoute>} />
        <Route path="/services" element={<LazyRoute><Services /></LazyRoute>} />
        <Route path="/insights" element={<LazyRoute><Insights /></LazyRoute>} />
        <Route path="/blog/:slug" element={<LazyRoute><BlogDetail /></LazyRoute>} />
        <Route path="/service/:id" element={<LazyRoute><ServiceDetails /></LazyRoute>} />
        <Route path="/locations/:id" element={<LazyRoute><LocationDetails /></LazyRoute>} />
        <Route path="/contact" element={<LazyRoute><Contact /></LazyRoute>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <SEO 
        title="Pandith Saidev | Premium Astrologer"
        description="Discover your true path with our premium astrological insights and spiritual guidance."
      />
      <div className="min-h-screen flex flex-col overflow-hidden">
        <FloatingContactButtons />
        <Header />
        <ErrorBoundary>
          <div className="flex-grow">
            <AnimatedRoutes />
          </div>
        </ErrorBoundary>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
