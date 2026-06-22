import { Phone, MessageSquare } from 'lucide-react';

export default function Widgets() {
  return (
    <>
      {/* 1. Floating WhatsApp Button - Visible on all pages */}
      <a 
        href="https://wa.me/919641536671"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden md:flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-115 hover:rotate-6 group animate-custom-pulse"
        aria-label="Contact Warden on WhatsApp"
      >
        <MessageSquare className="w-7 h-7 fill-white group-hover:scale-105 transition-transform" />
      </a>

      {/* 2. Sticky Mobile Action Bar - Locked at bottom of viewports < 768px */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/80 backdrop-blur-lg border-t border-slate-200 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] py-3 px-4 flex gap-4">
        
        {/* Call Now Button */}
        <a 
          href="tel:+919641536671"
          className="flex-1 flex items-center justify-center gap-2 border border-primary text-primary py-3 rounded-xl font-sans font-bold text-sm tracking-wide transition-all duration-300 hover:bg-primary/5 active:scale-[0.98] min-h-[48px]"
        >
          <Phone className="w-4 h-4 text-primary" />
          📞 কল করুন (Call Now)
        </a>

        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919641536671?text=Hello%20Sanchari%20Girls%20Mess%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-[#FF5D8F] hover:bg-[#FF7AA2] text-white py-3 rounded-xl font-sans font-bold text-sm tracking-wide transition-all duration-300 active:scale-[0.98] min-h-[48px] shadow-md shadow-[#FF5D8F]/15"
        >
          <MessageSquare className="w-4 h-4 fill-white" />
          💬 হোয়াটসঅ্যাপ (WhatsApp)
        </a>

      </div>
    </>
  );
}
