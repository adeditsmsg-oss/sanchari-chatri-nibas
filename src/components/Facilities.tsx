import { Zap, Droplets, BookOpen, Sun, Compass, ShieldAlert } from 'lucide-react';

export default function Facilities() {
  const list = [
    {
      icon: <Zap className="w-5 h-5 text-primary" />,
      title: "লোডশেডিং এ জেনারেটর (Power Backup)",
      desc: "Power backup facility during power cuts so that studies are never disrupted. পড়াশোনায় কোনো বাধা থাকবে না।"
    },
    {
      icon: <Droplets className="w-5 h-5 text-primary" />,
      desc: "Safe RO water dispenser on every floor. প্রতি ফ্লোরে বিশুদ্ধ পানীয় জলের ফিল্টার রয়েছে।",
      title: "বিশুদ্ধ পানীয় জল (RO Water)"
    },
    {
      icon: <BookOpen className="w-5 h-5 text-primary" />,
      title: "পড়াশোনার শান্ত পরিবেশ (Quiet Environment)",
      desc: "Disciplined study hours and peaceful environment during exams. পরীক্ষার সময় পড়াশোনার শান্ত ও আদর্শ পরিবেশ।"
    },
    {
      icon: <Sun className="w-5 h-5 text-primary" />,
      title: "আলো-বাতাসযুক্ত বারান্দা (Common Balcony)",
      desc: "Spacious corridors and common balcony areas to refresh your mind. আলো-বাতাসে পরিপূর্ণ খোলা করিডোর।"
    },
    {
      icon: <Compass className="w-5 h-5 text-primary" />,
      title: "সহজ যাতায়াত সুবিধা (Easy Commute)",
      desc: "E-rickshaw (Toto) available right outside the gate to colleges. মেসের গেটের বাইরেই টোটো যাতায়াত ব্যবস্থা।"
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-primary" />,
      title: "সিসিটিভি ক্যামেরা (CCTV Surveillance)",
      desc: "Gated entry points under CCTV coverage to verify safety. সিসিটিভি ক্যামেরা নিয়ন্ত্রিত প্রবেশদ্বার।"
    }
  ];

  return (
    <section id="facilities" className="py-20 px-5 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
            অতিরিক্ত সুবিধাসমূহ (Additional Amenities)
          </p>
          <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight">
            ছাত্রীদের স্বাচ্ছন্দ্যে আমাদের আয়োজন
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((item, idx) => (
            <div 
              key={idx}
              className="flex gap-4 p-5 rounded-2xl border border-[#FF5D8F]/10 hover:border-[#FF5D8F]/25 hover:bg-[#FFEAF1]/10 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FFEAF1] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bengali text-base font-bold text-brandText mb-1.5">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-brandText/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
