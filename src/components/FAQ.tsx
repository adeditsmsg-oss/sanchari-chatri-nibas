import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "মেদিনীপুর কলেজ ও বিদ্যাসাগর ইউনিভার্সিটি থেকে দূরত্ব কত? (Distance from Colleges?)",
      a: "Midnapore College is just 1.2 km away (approx. 5 mins by cycle/Toto). Vidyasagar University is 2.5 km away. Direct e-rickshaws (Toto) are available right outside our gate, making transportation effortless."
    },
    {
      q: "মেসে কি অভিভাবকরা থাকতে পারবেন? পুরুষদের প্রবেশের অনুমতি আছে কি? (Visitor Policies?)",
      a: "For security, no male visitors (including fathers) are permitted inside the rooms. Mothers or female guardians may visit during daytime hours (10 AM to 5 PM). Security registers must be signed upon entry."
    },
    {
      q: "খাবারের মেনুতে কি কি থাকে এবং মান কেমন? (Food Menu & Quality?)",
      a: "We serve breakfast, lunch, and dinner daily. The meals are 100% home-cooked, healthy, and hygienic. S. Mam personally inspects the kitchen to ensure that students receive nutritious, delicious food."
    },
    {
      q: "ভাড়া পরিশোধের নিয়ম ও সিকিউরিটি ডিপোজিট কত? (Rent & Booking Fee?)",
      a: "Rent is payable between the 1st and 5th of every month. A small security deposit is collected at booking, which is refundable upon a 1-month checkout notice. Booking is finalized after deposit verification."
    }
  ];

  return (
    <section id="faq" className="py-20 px-5 md:px-10 bg-white border-t border-[#FF5D8F]/10">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
            সাধারণ প্রশ্নাবলী (Frequently Asked Questions)
          </p>
          <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight">
            সচরাচর জিজ্ঞাসিত প্রশ্নসমূহ
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className="border border-[#FF5D8F]/10 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm bg-[#FFFDFC]"
              >
                {/* Header click bar */}
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-[#FFEAF1]/30 transition-colors gap-4"
                >
                  <span className="font-bengali text-base font-bold text-brandText leading-tight">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#FF5D8F] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#FF5D8F] shrink-0" />
                  )}
                </button>

                {/* Answer content */}
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] border-t border-[#FF5D8F]/5' : 'max-h-0'
                  }`}
                >
                  <p className="p-6 font-sans text-sm text-brandText/80 leading-relaxed bg-white">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
