import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustFeatures from './components/TrustFeatures';
import About from './components/About';
import RoomShowcase from './components/RoomShowcase';
import Facilities from './components/Facilities';
import WhyChooseUs from './components/WhyChooseUs';
import ParentTrust from './components/ParentTrust';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import Widgets from './components/Widgets';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFDFC] text-[#1A1A1A] font-sans selection:bg-[#FF5D8F] selection:text-white pb-12 md:pb-0 overflow-x-hidden">
      {/* 1. Header/Navbar */}
      <Navbar />

      {/* 2. Cloned Hero Section */}
      <Hero />

      {/* 3. Core Trust features list */}
      <TrustFeatures />

      {/* 4. About the mess, history since 2001 */}
      <About />

      {/* 5. Deluxe Boutique Room showcase */}
      <RoomShowcase />

      {/* 6. Premium Secondary amenities */}
      <Facilities />

      {/* 7. Sanchari vs local ordinary mess comparisons */}
      <WhyChooseUs />

      {/* 8. Dedicated parent security reassurance section */}
      <ParentTrust />

      {/* 9. Testimonials & Google Ratings (4.0/5 star) */}
      <Testimonials />

      {/* 10. FAQ Accordions */}
      <FAQ />

      {/* 11. WhatsApp lead capture form */}
      <ContactForm />

      {/* 12. Embedded Google Maps & landmarks distance table */}
      <MapSection />

      {/* 13. Footer */}
      <Footer />

      {/* 14. Mobile sticky action bars & Floating WhatsApp button */}
      <Widgets />
    </div>
  );
}
