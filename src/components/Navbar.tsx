import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Parent Trust', href: '#parent-trust' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Location', href: '#location' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'glass-nav py-3 shadow-md' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border-2 border-primary/20 overflow-hidden bg-white flex items-center justify-center p-1 shadow-sm">
            <img 
              src="./assets/logo.png" 
              alt="SCN Logo" 
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-cormorant font-bold text-lg leading-none tracking-wide text-brandText group-hover:text-primary transition-colors">
              SANCHARI
            </span>
            <span className="font-sans text-[9px] uppercase tracking-widest text-[#FF7AA2] font-semibold mt-0.5">
              CHATRI NIBAS
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-sans text-sm font-medium text-brandText hover:text-primary transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a 
            href="https://wa.me/919641536671"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-primary hover:bg-[#FF7AA2] text-white px-5 py-2.5 rounded-full font-sans font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            Inquire Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-brandText hover:text-primary transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-y-0 right-0 w-64 bg-white/95 backdrop-blur-lg shadow-2xl z-40 transform transition-transform duration-300 md:hidden flex flex-col justify-between py-10 px-6 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col gap-6 mt-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-sans text-lg font-medium text-brandText hover:text-primary transition-colors border-b border-primary/5 pb-2"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <a 
            href="https://wa.me/919641536671"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-primary hover:bg-[#FF7AA2] text-white py-3 rounded-full font-sans font-medium text-base transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            WhatsApp Inquiry
          </a>
          <a 
            href="tel:+919641536671"
            className="flex items-center justify-center gap-2 border border-primary/30 hover:border-primary text-primary py-3 rounded-full font-sans font-medium text-base transition-all duration-300"
          >
            Call Warden
          </a>
        </div>
      </div>
      
      {/* Drawer Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-30 md:hidden"
        />
      )}
    </nav>
  );
}
