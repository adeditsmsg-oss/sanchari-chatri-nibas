import { Check } from 'lucide-react';

export default function About() {
  const highlights = [
    "Government Licensed & Approved (সরকারী লাইসেন্সপ্রাপ্ত)",
    "25+ Years of Service in Midnapore (২৫ বছরের ঐতিহ্য)",
    "Strict Gated Security & CCTV (কঠোর গেটেড সিকিউরিটি)",
    "Hygienic Homely Meals Daily (ঘরের মতো পুষ্টিকর খাবার)"
  ];

  return (
    <section id="about" className="py-20 px-5 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          
          {/* Left Column: Image with premium styling */}
          <div className="md:col-span-5 order-2 md:order-1 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-[#FFEAF1] aspect-[4/5] max-w-[400px] mx-auto md:mx-0">
              <img 
                src="./assets/gate.jpg" 
                alt="Sanchari Girls Mess Entrance Gate" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Overlay badge celebrating 25+ Years */}
            <div className="absolute -bottom-6 -right-2 md:-right-6 bg-white p-5 rounded-2xl shadow-lg border border-[#FF5D8F]/15 text-center max-w-[150px] hover:scale-105 transition-transform duration-300">
              <span className="font-cormorant text-4xl font-bold text-[#FF5D8F] block leading-none">২৫+</span>
              <span className="font-bengali text-[10px] font-bold tracking-wider text-[#1A1A1A] leading-tight block mt-1">
                বছরের বিশ্বস্ত ঐতিহ্য
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Text */}
          <div className="md:col-span-7 order-1 md:order-2 flex flex-col items-center md:items-start text-center md:text-left">
            <p className="font-sans text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">About Sanchari (আমাদের পরিচিতি)</p>
            <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-[#1A1A1A] leading-tight mb-6">
              Secure & Traditional Girls Residence in Midnapore
            </h2>
            <div className="w-12 h-[3px] bg-[#FF5D8F] mb-6 rounded-full" />
            
            <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed mb-4">
              Founded in 2001 with a government license, Sanchari Chatri Nibas has provided a secure, comfortable, and study-centric home to thousands of girls pursuing higher education in Midnapore.
            </p>
            
            <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed mb-6">
              A highly trusted and secure address for students of Midnapore College & Vidyasagar University. Under S. Mam's motherly care and continuous CCTV surveillance, students study with complete peace of mind (S. Mam-এর মাতৃস্নেহে ও সিসিটিভি নিরাপত্তা)।
            </p>

            <div className="flex flex-col gap-3 w-full text-left mt-4">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FFEAF1] flex items-center justify-center text-[#FF5D8F] shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span className="font-sans text-sm font-semibold text-[#1A1A1A]/90">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
