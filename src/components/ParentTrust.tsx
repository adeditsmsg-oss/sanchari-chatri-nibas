import { ShieldCheck, Heart, ShieldAlert, BadgeCheck } from 'lucide-react';

export default function ParentTrust() {
  const points = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      title: "Gated Security (নিরাপত্তা গেট ও রেজিস্টার)",
      desc: "Strict entry logs maintained. No unauthorized visitors or strangers allowed inside."
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-primary" />,
      title: "CCTV Surveillance (সিসিটিভি ক্যামেরা)",
      desc: "Corridors, entrance, and courtyard under continuous CCTV monitoring for total safety."
    },
    {
      icon: <Heart className="w-5 h-5 text-primary" />,
      title: "Warden Oversight (S. Mam-এর ব্যক্তিগত যত্ন)",
      desc: "Constant maternal supervision ensuring proper study habits, discipline, and emotional comfort."
    },
    {
      icon: <BadgeCheck className="w-5 h-5 text-primary" />,
      title: "Medical Assistance (অসুস্থতায় বিশেষ যত্ন)",
      desc: "Immediate doctor-on-call facility and individual care in case a student falls sick."
    }
  ];

  return (
    <section id="parent-trust" className="py-20 px-5 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Box with Glassmorphism Pink accents */}
        <div className="glass-card-pink rounded-3xl p-8 md:p-12 max-w-5xl mx-auto border border-[#FF5D8F]/10 shadow-xl relative overflow-hidden">
          
          {/* Decorative element */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/20 rounded-full blur-2xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Content column */}
            <div className="md:col-span-7">
              <p className="font-sans text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
                Reassurance for Parents (অভিভাবকদের প্রতি বার্তা)
              </p>
              <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight mb-4">
                Your Daughter's Security is Our First Priority
              </h2>
              <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed mb-8">
                We understand that sending your daughter away for college is a major decision. At Sanchari Chatri Nibas, we act as local guardians. Under the care of S. Mam, we ensure she eats nutritious food, sleeps safely, and studies in a disciplined, secure environment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {points.map((point, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm text-primary">
                      {point.icon}
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-bold text-brandText mb-1">
                        {point.title}
                      </h3>
                      <p className="font-sans text-xs text-brandText/70 leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right badge column (Seal of Trust) */}
            <div className="md:col-span-5 flex flex-col items-center justify-center text-center bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/50 shadow-md">
              <div className="w-16 h-16 rounded-full bg-[#FFEAF1] flex items-center justify-center mb-4">
                {/* Custom stamp/badge svg */}
                <svg className="w-10 h-10 text-[#FF5D8F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-playfair text-xl font-bold text-[#1A1A1A] mb-1">
                Parent Approved
              </h3>
              <p className="font-bengali text-xs text-[#FF5D8F] font-bold mb-4">
                ১০০% নিরাপদ ছাত্রীনিবাস
              </p>
              <div className="w-full border-t border-slate-100 my-4" />
              <p className="font-sans text-xs text-brandText/60 leading-normal italic">
                "We haven't had a single security concern in over 24 years of operation in Midnapore."
              </p>
              <p className="font-sans text-xs font-bold text-[#1A1A1A] mt-2">
                — S. Mam (Warden)
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
