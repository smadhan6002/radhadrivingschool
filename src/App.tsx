import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HeroStats } from './components/HeroStats';
import { About } from './components/About';
import { Services } from './components/Services';
import { CarTrainingSection } from './components/CarTrainingSection';
import { ScootyTrainingSection } from './components/ScootyTrainingSection';
import { GenderTraining } from './components/GenderTraining';
import { FeaturedBanner } from './components/FeaturedBanner';
import { Courses } from './components/Courses';
import { LearningProcess } from './components/LearningProcess';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { Reviews } from './components/Reviews';
import { BusinessInfo } from './components/BusinessInfo';
import { LocationMap } from './components/LocationMap';
import { FAQ } from './components/FAQ';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { EnquiryModal } from './components/EnquiryModal';

export function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('Manual Car Driving (₹8,000 with Licence)');

  const handleEnquire = useCallback((serviceName: string) => {
    setSelectedService(serviceName);
    setIsEnquiryOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111827] flex flex-col font-sans selection:bg-[#064E3B] selection:text-white overflow-x-hidden">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow overflow-x-hidden">
        <Hero />
        <HeroStats />
        <About />
        <Services />
        <CarTrainingSection onEnquire={handleEnquire} />
        <ScootyTrainingSection onEnquire={handleEnquire} />
        <GenderTraining />
        <FeaturedBanner />
        <Courses onEnquire={handleEnquire} />
        <LearningProcess />
        <WhyChooseUs />
        <GallerySection />
        <Reviews />
        <BusinessInfo />
        <LocationMap />
        <FAQ />
        <ContactCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Bar on Mobile */}
      <MobileActionBar />

      {/* Fixed WhatsApp Floating Chat Button */}
      <WhatsAppButton />

      {/* Course & Admission Enquiry Modal */}
      <EnquiryModal
        key={isEnquiryOpen ? selectedService : 'closed'}
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}

export default App;
