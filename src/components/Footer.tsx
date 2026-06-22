import { Phone, Mail, MapPin, Award } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white/80 pt-16 pb-28 md:pb-12 px-5 md:px-10 border-t-4 border-[#FF5D8F]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Column 1: Brand & Logo */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center p-1 shadow-sm">
                <img 
                  src="./assets/logo.png" 
                  alt="SCN Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
            <div className="flex flex-col">
              <span className="font-cormorant font-bold text-xl leading-none tracking-wide text-white">
                SANCHARI
              </span>
              <span className="font-sans text-[9px] uppercase tracking-widest text-[#FF7AA2] font-semibold mt-0.5">
                CHATRI NIBAS
              </span>
            </div>
            </div>
            
            <p className="font-sans text-xs text-white/60 leading-relaxed mb-6 max-w-sm">
              Providing safe, secure, and comfortable accommodation for female students in Midnapore since 2001. Government licensed girls' residence.
            </p>

            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
              <Award className="w-3.5 h-3.5 text-[#FF7AA2]" />
              <span className="font-bengali text-[10px] font-bold text-white/90 uppercase tracking-wider">
                সরকারী লাইসেন্স অনুমোদিত
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-playfair text-base font-bold text-white mb-4 tracking-wide">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5">
              <a href="#about" className="font-sans text-xs hover:text-[#FF7AA2] transition-colors">আমাদের পরিচিতি (About)</a>
              <a href="#rooms" className="font-sans text-xs hover:text-[#FF7AA2] transition-colors">রুমের ধরণ (Rooms)</a>
              <a href="#facilities" className="font-sans text-xs hover:text-[#FF7AA2] transition-colors">মেসের সুবিধাসমূহ (Facilities)</a>
              <a href="#parent-trust" className="font-sans text-xs hover:text-[#FF7AA2] transition-colors">অভিভাবক গাইড (Parent Trust)</a>
              <a href="#faq" className="font-sans text-xs hover:text-[#FF7AA2] transition-colors">জিজ্ঞাসিত প্রশ্ন (FAQ)</a>
            </div>
          </div>

          {/* Column 3: Contact details */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-playfair text-base font-bold text-white mb-4 tracking-wide">
              Contact & Address
            </h4>
            <div className="space-y-4 w-full">
              <div className="flex items-start gap-3 justify-center md:justify-start">
                <MapPin className="w-4.5 h-4.5 text-[#FF7AA2] shrink-0 mt-0.5" />
                <span className="font-sans text-xs leading-normal">
                  Ashok Nagar Road, near Sahachari Shiv Mandir, Midnapore, West Bengal - 721101
                </span>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Phone className="w-4.5 h-4.5 text-[#FF7AA2] shrink-0" />
                <a href="tel:+919641536671" className="font-sans text-xs hover:text-[#FF7AA2] transition-colors font-semibold">
                  +91 9641536671 (S. Mam - Warden)
                </a>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Mail className="w-4.5 h-4.5 text-[#FF7AA2] shrink-0" />
                <span className="font-sans text-xs text-white/70">
                  mahachatrinibas@gmail.com
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-sans text-[11px] text-white/40 leading-none">
            © {currentYear} Sanchari Chatri Nibas. All Rights Reserved. Estd. 2001.
          </p>
          <p className="font-bengali text-[10px] text-white/30 leading-none">
            ডিজাইন এবং ডেভেলপমেন্ট - Antigravity AI
          </p>
        </div>

      </div>
    </footer>
  );
}
