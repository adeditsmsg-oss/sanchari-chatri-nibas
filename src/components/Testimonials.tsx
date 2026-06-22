import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Taniya Sen",
      status: "Student (Midnapore College)",
      rating: 5,
      bengaliQuote: "মেদিনীপুর কলেজের খুব কাছে হওয়ায় যাতায়াতে সুবিধা হয়। S. Mam খুব ভালো এবং এখানে পড়াশোনার শান্ত পরিবেশ আছে।",
      englishQuote: "Being very close to Midnapore College makes commuting super easy. The study environment is very quiet and disciplined."
    },
    {
      name: "Pradip Mukherjee",
      status: "Parent (Bankura)",
      rating: 5,
      bengaliQuote: "মেয়ের সুরক্ষার ব্যাপারে আমি খুবই নিশ্চিন্ত। এখানকার খাবার স্বাস্থ্যকর এবং মেস প্রাঙ্গণ সবসময় পরিষ্কার-পরিচ্ছন্ন থাকে।",
      englishQuote: "I am completely relieved about my daughter's safety. The food is hygienic, and the premises are cleaned daily."
    },
    {
      name: "Mousumi Pal",
      status: "Ex-Student (Vidyasagar University)",
      rating: 4,
      bengaliQuote: "২ বছর এখানে ছিলাম। করিডোর ও রুমগুলো খুব সুন্দর। মেদিনীপুরের অন্য পিজির তুলনায় এখানকার খাবার অনেক ভালো ও ঘরের মতো স্বাদ।",
      englishQuote: "Stayed here for 2 years. The rooms and corridor are beautiful. Food quality is much better than other messes in Midnapore."
    }
  ];

  return (
    <section className="py-20 px-5 md:px-10 bg-[#FFEAF1]/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with ratings highlight */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
            ছাত্রী ও অভিভাবকদের মতামত (Google Reviews)
          </p>
          <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight">
            শত শত পরিবারের গভীর বিশ্বাস
          </h2>
          
          {/* Average Rating Banner */}
          <div className="flex items-center justify-center gap-2 mt-4 bg-white px-5 py-2 rounded-full shadow-sm border border-[#FF5D8F]/10 w-fit mx-auto">
            <span className="font-sans text-[#1A1A1A] font-bold text-sm">4.0 / 5.0</span>
            <div className="flex text-amber-400">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <Star className="w-4 h-4 text-slate-200 fill-slate-200" />
            </div>
            <span className="font-sans text-xs text-brandText/60 font-semibold border-l border-slate-200 pl-2">
              98+ Reviews
            </span>
          </div>
          
          <div className="w-12 h-[3px] bg-primary mx-auto mt-6 rounded-full" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl p-8 border border-[#FF5D8F]/10 shadow-md hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex text-amber-400 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                
                {/* Bengali Quote */}
                <p className="font-bengali text-sm font-semibold text-brandText mb-3 leading-relaxed">
                  "{rev.bengaliQuote}"
                </p>
                
                {/* English Quote */}
                <p className="font-sans text-xs text-brandText/70 leading-relaxed mb-6 italic">
                  "{rev.englishQuote}"
                </p>
              </div>

              {/* Reviewer Meta */}
              <div className="border-t border-slate-100 pt-4 mt-auto">
                <p className="font-sans text-sm font-bold text-brandText leading-none">
                  {rev.name}
                </p>
                <p className="font-sans text-[11px] text-[#FF5D8F] font-bold mt-1.5 leading-none">
                  {rev.status}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
