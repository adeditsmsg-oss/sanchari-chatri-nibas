import { ShieldCheck, Utensils, Wifi, Sparkles, MapPin, Smile } from 'lucide-react';

export default function TrustFeatures() {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "सुरक्षित পরিবেশ (Safe Environment)",
      description: "Gated entry, security locks, and 24/7 warden supervision. ছাত্রীদের নিরাপত্তার জন্য আমাদের মেস সম্পূর্ণ সুরক্ষিত।"
    },
    {
      icon: <Utensils className="w-6 h-6 text-primary" />,
      title: "স্বাস্থ্যকর খাবার (Healthy Food)",
      description: "Nutritious, home-cooked, and hygienic meals prepared daily. ঘরের মতো পুষ্টিকর ও সুস্বাদু খাবারের নিশ্চয়তা।"
    },
    {
      icon: <Wifi className="w-6 h-6 text-primary" />,
      title: "হাই-স্পীড ওয়াই-ফাই (Free WiFi)",
      description: "Seamless internet connection throughout the residence for online classes. নির্বিঘ্ন পড়াশোনার জন্য উচ্চ গতির ইন্টারনেট।"
    },
    {
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      title: "প্রতিদিনের পরিচ্ছন্নতা (Daily Cleaning)",
      description: "Daily cleanup of common areas, corridors, and rooms. পরিচ্ছন্ন বাথরুম এবং মার্বেল করিডোর প্রতিদিন পরিষ্কার করা হয়।"
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: "সেরা লোকেশন (Prime Location)",
      description: "Walkable from Midnapore College. Ashok Nagar is close to local markets. মেদিনীপুর কলেজের কাছেই অবস্থিত।"
    },
    {
      icon: <Smile className="w-6 h-6 text-primary" />,
      title: "পড়াশোনার পরিবেশ (Student Friendly)",
      description: "A supportive environment with academic-focused timings. পড়াশোনার জন্য শান্ত ও আদর্শ পরিবেশ।"
    }
  ];

  return (
    <section className="py-20 px-5 md:px-10 bg-white border-t border-[#FF5D8F]/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
            মেসের সেরা সুবিধাসমূহ (Key Facilities)
          </p>
          <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight">
            ঘরের মতো আরাম ও নিখুঁত নিরাপত্তা
          </h2>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="glass-card hover:glass-card-pink rounded-3xl p-8 hover:translate-y-[-6px] transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFEAF1] group-hover:bg-white flex items-center justify-center mb-6 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="font-bengali text-lg font-bold text-brandText mb-3">
                {feature.title}
              </h3>
              <p className="font-sans text-sm text-brandText/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
