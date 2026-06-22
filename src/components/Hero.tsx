import { Award, ShieldCheck, Headphones, Wallet, MessageSquare, Globe, Phone, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-[#FFFDFC] overflow-hidden pt-20 pb-10 md:pt-28 md:pb-12">
      {/* Decorative top-left branch outline similar to the plant shadows in the reference */}
      <div className="absolute top-0 left-0 w-48 h-48 opacity-10 pointer-events-none -z-10 select-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-[#FF5D8F] w-full h-full">
          <path d="M0,0 Q30,10 40,30 Q35,45 20,40 C10,35 5,15 0,0 Z M30,10 Q60,20 70,50 C50,60 40,40 30,10 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left Side Column: Clone of the white/content half of reference */}
          <div className="md:col-span-6 lg:col-span-5 flex flex-col items-center md:items-start text-center md:text-left order-1">
            
            {/* Logo area corresponding to 'Book my Acco' */}
            <div className="flex flex-col items-center md:items-start mb-8">
              <div className="flex items-center gap-2">
                <span className="font-cormorant font-bold text-3xl tracking-tight text-[#1A1A1A]">
                  Sanchari
                </span>
                {/* The pink home badge replacing "my" */}
                <div className="bg-[#FF5D8F] text-white px-3 py-1 rounded-md font-sans font-bold text-xs uppercase tracking-wider relative flex items-center justify-center">
                  Chatri
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#FF5D8F] rotate-45" />
                </div>
                <span className="font-cormorant font-bold text-3xl tracking-tight text-[#1A1A1A]">
                  Nibas
                </span>
              </div>
              <div className="flex items-center gap-4 w-full mt-2 justify-center md:justify-start">
                <div className="h-[1px] bg-[#FF5D8F]/30 w-8" />
                <span className="font-sans text-xs tracking-wider text-[#FF5D8F] font-bold">
                  Govt. Licensed Girls Hostel (সরকারী লাইসেন্সপ্রাপ্ত)
                </span>
                <div className="h-[1px] bg-[#FF5D8F]/30 w-8" />
              </div>
            </div>

            {/* Headline Clone: Comfort Meets Convenience */}
            <div className="relative mb-6">
              <span className="font-sans text-sm font-semibold text-[#FF5D8F] block mb-1">
                Safest & Most Comfortable Girls Mess in Midnapore
              </span>
              <h1 className="font-cormorant font-semibold text-5xl sm:text-6xl text-[#1A1A1A] leading-[1.05] tracking-tight">
                Comfort
              </h1>
              <h2 className="font-cormorant font-semibold text-4xl sm:text-5xl text-[#FF5D8F] italic leading-tight my-1">
                Meets
              </h2>
              <h3 className="font-script text-5xl sm:text-6xl text-[#1A1A1A] leading-none py-1">
                Convenience
              </h3>
              {/* Pink curved underline brush stroke */}
              <div className="w-44 h-1 bg-[#FF5D8F] rounded-full mx-auto md:mx-0 mt-2 opacity-80" />
            </div>

            {/* Paragraph Description */}
            <p className="font-sans text-sm text-[#1A1A1A]/80 max-w-sm mb-8 leading-relaxed">
              Premium stays for student success. Gated safety and home-cooked meals near Midnapore College & VU (ঘরের মতো খাবার ও সম্পূর্ণ নিরাপত্তা)।
            </p>

            {/* 4 Trust Features Horizontal Grid with Dividers */}
            <div className="grid grid-cols-4 gap-2 w-full max-w-md mb-8 border-t border-b border-[#FF5D8F]/15 py-4">
              {/* Premium Accommodations */}
              <div className="flex flex-col items-center text-center">
                <div className="w-8 h-8 rounded-full bg-[#FFEAF1] flex items-center justify-center mb-2">
                  <Award className="w-4.5 h-4.5 text-[#FF5D8F]" />
                </div>
                <span className="font-sans text-[9px] font-bold text-[#1A1A1A] leading-tight">
                  Premium Room <br /><span className="font-bengali text-[8px] font-normal text-slate-500">(প্রিমিয়াম রুম)</span>
                </span>
              </div>
              
              {/* Safe & Trusted */}
              <div className="flex flex-col items-center text-center border-l border-[#FF5D8F]/15">
                <div className="w-8 h-8 rounded-full bg-[#FFEAF1] flex items-center justify-center mb-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#FF5D8F]" />
                </div>
                <span className="font-sans text-[9px] font-bold text-[#1A1A1A] leading-tight">
                  Safe Mess <br /><span className="font-bengali text-[8px] font-normal text-slate-500">(সুরক্ষিত মেস)</span>
                </span>
              </div>

              {/* 24/7 Support */}
              <div className="flex flex-col items-center text-center border-l border-[#FF5D8F]/15">
                <div className="w-8 h-8 rounded-full bg-[#FFEAF1] flex items-center justify-center mb-2">
                  <Headphones className="w-4.5 h-4.5 text-[#FF5D8F]" />
                </div>
                <span className="font-sans text-[9px] font-bold text-[#1A1A1A] leading-tight">
                  Warden Care <br /><span className="font-bengali text-[8px] font-normal text-slate-500">(সার্বক্ষণিক যত্ন)</span>
                </span>
              </div>

              {/* Best Price Guarantee */}
              <div className="flex flex-col items-center text-center border-l border-[#FF5D8F]/15">
                <div className="w-8 h-8 rounded-full bg-[#FFEAF1] flex items-center justify-center mb-2">
                  <Wallet className="w-4.5 h-4.5 text-[#FF5D8F]" />
                </div>
                <span className="font-sans text-[9px] font-bold text-[#1A1A1A] leading-tight">
                  Best Budget <br /><span className="font-bengali text-[8px] font-normal text-slate-500">(সেরা বাজেট)</span>
                </span>
              </div>
            </div>

            {/* Large Rounded CTA Button (BOOK NOW style) */}
            <a 
              href="https://wa.me/919641536671?text=Hello%20Sanchari%20Chatri%20Nibas%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#FF5D8F] hover:bg-[#FF7AA2] text-white p-4 rounded-2xl w-full max-w-sm transition-all duration-300 shadow-lg shadow-[#FF5D8F]/25 hover:shadow-xl hover:translate-y-[-2px] group"
            >
              {/* White circular icon container */}
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#FF5D8F] shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                <MessageSquare className="w-6 h-6 fill-[#FF5D8F]" />
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="font-sans font-extrabold text-base tracking-wide leading-none mb-1">
                  BOOK VISIT NOW (বুক করুন)
                </span>
                <span className="font-sans text-[10px] text-white/90 font-medium">
                  Your perfect room is just a click away.
                </span>
              </div>
            </a>
          </div>

          {/* Right Side Column: Full building image in 3:4 aspect ratio */}
          <div className="md:col-span-6 lg:col-span-7 relative flex justify-center md:justify-end order-2 pt-4 md:pt-0">
            {/* Container with rounded corners and a premium solid pink border */}
            <div 
              className="w-full max-w-[380px] aspect-[3/4] overflow-hidden bg-white border-[8px] border-[#FF5D8F] rounded-[32px] relative shadow-2xl"
            >
              <img 
                src="./assets/facade.jpg" 
                alt="Sanchari Chatri Nibas Gated Campus" 
                className="w-full h-full object-cover object-center scale-100 hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            {/* Overlapping Pink Badge - PREMIUM STAYS */}
            <div className="absolute -bottom-4 left-6 md:-left-4 z-20 bg-[#FF5D8F] text-white shadow-2xl rounded-3xl p-6 w-[200px] border border-white/10 hover:translate-y-[-4px] transition-transform duration-300">
              <div className="flex justify-start mb-2">
                {/* SVG Crown Icon */}
                <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                  <path d="M2,4 L5,12 L12,8 L19,12 L22,4 L17,8 L12,2 L7,8 L2,4 Z M12,22 C6.48,22 2,17.52 2,12 C2,11.24 2.09,10.5 2.25,9.78 L6.11,11.33 C6.04,11.55 6,11.77 6,12 C6,15.31 8.69,18 12,18 C15.31,18 18,15.31 18,12 C18,11.77 17.96,11.55 17.89,11.33 L21.75,9.78 C21.91,10.5 22,11.24 22,12 C22,17.52 17.52,22 12,22 Z" />
                </svg>
              </div>
              <h4 className="font-playfair text-xl font-bold tracking-wider uppercase mb-1">
                PREMIUM
              </h4>
              <h5 className="font-sans text-xs tracking-[0.2em] font-semibold uppercase border-b border-white/20 pb-2 mb-2 leading-none">
                — STAYS —
              </h5>
              <p className="font-bengali text-lg text-white/95 leading-normal">
                সম্পূর্ণ নিরাপত্তা
              </p>
            </div>
            
            {/* Small circular design line mirroring the reference */}
            <div className="absolute inset-y-0 right-0 w-[550px] border-2 border-dashed border-[#FF5D8F]/10 pointer-events-none rounded-l-full -z-10 translate-x-32" />
          </div>

        </div>

        {/* Bottom Contact Details Bar: Clone of bottom segment of reference */}
        <div className="mt-12 bg-[#FFEAF1]/60 rounded-2xl py-4 px-6 md:px-8 border border-[#FF5D8F]/10 flex flex-col md:flex-row items-center justify-between gap-4 w-full text-center md:text-left">
          
          {/* Website Link */}
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-[#FF5D8F]" />
            <a 
              href="https://www.sancharigirlsmess.com" 
              className="font-sans text-xs font-semibold text-[#1A1A1A] hover:text-[#FF5D8F] transition-colors"
            >
              www.sancharigirlsmess.com
            </a>
          </div>

          {/* Vertical divider on desktop */}
          <div className="hidden md:block h-6 w-[1px] bg-[#FF5D8F]/25" />

          {/* Contact Number */}
          <div className="flex items-center gap-2.5">
            <Phone className="w-5 h-5 text-[#FF5D8F]" />
            <a 
              href="tel:+919641536671" 
              className="font-sans text-xs font-semibold text-[#1A1A1A] hover:text-[#FF5D8F] transition-colors"
            >
              +91 9641536671
            </a>
          </div>

          {/* Vertical divider on desktop */}
          <div className="hidden md:block h-6 w-[1px] bg-[#FF5D8F]/25" />

          {/* Location */}
          <div className="flex items-center gap-2.5 justify-center md:justify-start">
            <MapPin className="w-5 h-5 text-[#FF5D8F]" />
            <span className="font-bengali text-xs font-semibold text-[#1A1A1A]">
              অশোক নগর রোড, মেদিনীপুর
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
