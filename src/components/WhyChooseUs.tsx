import { CheckCircle2, XCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const advantages = [
    { sanchari: "25+ Years Legacy (Estd. 2001 থেকে বিশ্বস্ত)", ordinary: "No legacy or established accountability" },
    { sanchari: "Govt. License Approved (সরকারী লাইসেন্সপ্রাপ্ত)", ordinary: "Unregistered and unapproved rooms" },
    { sanchari: "Under warden care of S. Mam (মাতৃস্নেহে সার্বক্ষণিক তত্ত্বাবধান)", ordinary: "No warden or supervision on site" },
    { sanchari: "Fresh, hygienic, home-cooked meals daily", ordinary: "Irregular and unhygienic catering food" },
    { sanchari: "Quiet, study-focused discipline rules", ordinary: "Noisy, unmonitored hostel atmosphere" },
    { sanchari: "Prime Ashok Nagar location near colleges", ordinary: "Far away locations with high travel expenses" }
  ];

  return (
    <section className="py-20 px-5 md:px-10 bg-[#FFEAF1]/25 border-t border-[#FF5D8F]/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
            তুলনামূলক বিশ্লেষণ (Comparison Guide)
          </p>
          <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight">
            কেন সঞ্চারী ছাত্রীনিবাস সেরা পছন্দ?
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Sanchari Column */}
          <div className="bg-white rounded-3xl p-8 border-2 border-[#FF5D8F] shadow-xl relative overflow-hidden flex flex-col justify-between">
            {/* Corner Badge */}
            <div className="absolute top-0 right-0 bg-[#FF5D8F] text-white font-sans font-bold text-[10px] tracking-wider py-1.5 px-4 rounded-bl-2xl uppercase">
              Highly Recommended
            </div>
            <div>
              <h3 className="font-playfair text-2xl font-bold text-brandText mb-1">
                Sanchari Chatri Nibas
              </h3>
              <p className="font-bengali text-xs text-[#FF5D8F] font-bold mb-6">
                সুনিশ্চিত সুরক্ষা ও উন্নত লাইফস্টাইল
              </p>
              <ul className="space-y-4">
                {advantages.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="font-bengali text-sm font-semibold text-brandText/90">
                      {item.sanchari}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ordinary Mess Column */}
          <div className="bg-white/60 rounded-3xl p-8 border border-slate-200 opacity-80 flex flex-col justify-between">
            <div>
              <h3 className="font-playfair text-2xl font-bold text-slate-500 mb-1">
                Ordinary Mess / PG
              </h3>
              <p className="font-bengali text-xs text-slate-500 font-bold mb-6">
                সাধারণ মেস বা পিজি
              </p>
              <ul className="space-y-4">
                {advantages.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <span className="font-sans text-sm text-slate-600">
                      {item.ordinary}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
