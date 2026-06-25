import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import GradualBlur from './components/GradualBlur';
import StatisticsSection from './components/StatisticsSection';
import AboutVisionMissionSection from './components/AboutVisionMissionSection';
import ServicesShowcaseSection from './components/ServicesShowcaseSection';
import PortfolioGallerySection from './components/PortfolioGallerySection';
import TechnologyPartnersSection from './components/TechnologyPartnersSection';
import ClientLogosSection from './components/ClientLogosSection';
import TestimonialsSection from './components/TestimonialsSection';
import BlogSection from './components/BlogSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential deceleration
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync scroll triggers (if any) with Lenis
    const handleScroll = () => {
      // Custom sync hooks if needed
    };
    lenis.on('scroll', handleScroll);

    return () => {
      lenis.destroy();
    };
  }, []);
  return (
    <div className="min-h-screen bg-brand-bg-dark font-body antialiased text-white overflow-hidden relative">
      {/* Global Scroll blur overlay transitions */}
      <GradualBlur preset="page-footer" zIndex={40} />

      {/* Floating Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Counter Stats Section */}
        <StatisticsSection />

        {/* Company Vision & Mission About */}
        <AboutVisionMissionSection />

        {/* Expanding Services List */}
        <ServicesShowcaseSection />

        {/* Projects Showcase & Modals */}
        <PortfolioGallerySection />

        {/* Technology Stack Grid */}
        <TechnologyPartnersSection />

        {/* Infinite Client Logos Marquee */}
        <ClientLogosSection />

        {/* Testimonials Slider */}
        <TestimonialsSection />

        {/* Magazine-style Blog Grid */}
        <BlogSection />

        {/* Final Conversion Banner */}
        <FinalCTASection />

        {/* Contact Us Form */}
        <ContactSectionWrapper />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

// Simple wrapper or direct ContactSection mounting
import ContactSection from './components/ContactSection';
function ContactSectionWrapper() {
  return <ContactSection />;
}

export default App;
