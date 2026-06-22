import { MapPin, Navigation, GraduationCap, Train } from 'lucide-react';

export default function MapSection() {
  const landmarks = [
    {
      icon: <GraduationCap className="w-4 h-4 text-primary" />,
      name: "মেদিনীপুর কলেজ (Midnapore College)",
      dist: "1.2 km (5 mins by Toto / Cycle)"
    },
    {
      icon: <GraduationCap className="w-4 h-4 text-primary" />,
      name: "বিদ্যাসাগর ইউনিভার্সিটি (Vidyasagar University)",
      dist: "2.5 km (10 mins by Toto)"
    },
    {
      icon: <GraduationCap className="w-4 h-4 text-primary" />,
      name: "রাজা এন.এল. খান মহিলা কলেজ (Raja N.L. Khan College)",
      dist: "2.8 km (10 mins by Toto)"
    },
    {
      icon: <Train className="w-4 h-4 text-primary" />,
      name: "মেদিনীপুর রেলওয়ে স্টেশন (Midnapore Railway Station)",
      dist: "1.5 km (6 mins by Toto)"
    }
  ];

  return (
    <section id="location" className="py-20 px-5 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Proximity details & directions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
                অবস্থান ও ল্যান্ডমার্ক (Location)
              </p>
              <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight mb-4">
                মেদিনীপুরের প্রাণকেন্দ্রে সুবিধাজনক অবস্থান
              </h2>
              <p className="font-sans text-sm text-brandText/80 leading-relaxed mb-8">
                Situated on Ashok Nagar Road, Sanchari Girls Mess enjoys close proximity to academic institutions, local markets, hospitals, and transit hubs. E-rickshaws (Totos) are always available right outside the gate.
              </p>

              {/* Landmark Table List */}
              <div className="space-y-4 mb-8">
                {landmarks.map((mark, idx) => (
                  <div key={idx} className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FFEAF1] flex items-center justify-center shrink-0">
                      {mark.icon}
                    </div>
                    <div className="flex-grow flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <span className="font-bengali text-xs font-bold text-brandText">
                        {mark.name}
                      </span>
                      <span className="font-sans text-xs text-brandText/70 font-semibold bg-slate-100 px-2 py-0.5 rounded-full w-fit">
                        {mark.dist}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address box and Navigation button */}
            <div className="bg-[#FFEAF1]/40 border border-[#FF5D8F]/10 rounded-2xl p-6">
              <div className="flex items-start gap-3 mb-4 text-left">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bengali text-sm font-bold text-brandText">মেসের ঠিকানা (Address)</h4>
                  <p className="font-sans text-xs text-brandText/80 mt-1">
                    Ashok Nagar Road, near Sahachari Shiv Mandir, Midnapore, West Bengal 721101
                  </p>
                </div>
              </div>
              <a 
                href="https://maps.google.com/?q=Ashok+Nagar+Road,+Midnapore,+West+Bengal+721101"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#FF5D8F] hover:bg-[#FF7AA2] text-white py-3 rounded-xl font-sans font-bold text-xs transition-all duration-300 shadow-md shadow-[#FF5D8F]/15 cursor-pointer"
              >
                <Navigation className="w-4 h-4 fill-white" />
                দিকনির্দেশ পান (Get Directions)
              </a>
            </div>
          </div>

          {/* Right Column: Map Iframe */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-lg border border-slate-100 aspect-[4/3] lg:aspect-auto min-h-[300px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.2625807963!2d87.3228!3d22.4164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d2f628549646b%3A0xe10433230a1bf64c!2sAshok%20Nagar%20Rd%2C%20Midnapore%2C%20West%20Bengal%20721101!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Sanchari Girls Mess Location Map"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
