import { MessageCircle, Check } from 'lucide-react';

export default function RoomShowcase() {
  const rooms = [
    {
      image: "./assets/room-single.jpg",
      title: "সিঙ্গেল ডিলাক্স রুম (Single Deluxe)",
      subtitle: "For students seeking maximum privacy & focus",
      price: "₹৩,০০০ / মাস থেকে (Starting)",
      features: [
        "Private Study Desk & Ergonomic Chair",
        "Sunlit Window with Curtains",
        "Individual Wardrobe",
        "High-Speed Wi-Fi Access"
      ],
      whatsappText: "Hello Sanchari Girls Mess, I am interested in inquiring about the Single Deluxe Room availability."
    },
    {
      image: "./assets/room-double.jpg",
      title: "ডবল শেয়ারিং রুম (Double Sharing Suite)",
      subtitle: "Comfortable shared space with individual privacy",
      price: "₹২,৫০০ / মাস থেকে (Starting)",
      features: [
        "Two Independent Single Beds",
        "Individual Wooden Reading Desks",
        "Dedicated Power Sockets",
        "Spacious Ventilation Window"
      ],
      whatsappText: "Hello Sanchari Girls Mess, I am interested in inquiring about the Double Sharing Room availability."
    },
    {
      image: "./assets/room-triple.jpg",
      title: "ট্রিপল শেয়ারিং রুম (Triple Budget Sharing)",
      subtitle: "Spacious academic group living on a budget",
      price: "₹১,৮০০ / মাস থেকে (Starting)",
      features: [
        "Three Single Traditional Beds",
        "Wooden Study Tables & Storage Shelves",
        "Bright Cozy Lighting & Ceiling Fan",
        "Affordable Premium Standard Stays"
      ],
      whatsappText: "Hello Sanchari Girls Mess, I am interested in inquiring about the Triple Sharing Room availability."
    }
  ];

  return (
    <section id="rooms" className="py-20 px-5 md:px-10 bg-[#FFEAF1]/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
            রুমের ধরণসমূহ (Available Packages)
          </p>
          <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight">
            আপনার জন্য উপযুক্ত রুমটি বেছে নিন
          </h2>
          <p className="font-sans text-sm text-[#1A1A1A]/70 mt-3">
            Boutique styled rooms built around student necessities. Choose your perfect sharing plan.
          </p>
          <div className="w-12 h-[3px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#FF5D8F]/10 hover:shadow-2xl hover:translate-y-[-8px] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                {/* Floating Pricing Badge */}
                <div className="absolute top-4 right-4 bg-primary text-white font-bengali text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  {room.price}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-bengali text-lg font-bold text-brandText mb-1">
                    {room.title}
                  </h3>
                  <p className="font-sans text-xs text-brandText/60 mb-4 leading-normal italic">
                    {room.subtitle}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {room.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#FF5D8F] shrink-0" />
                        <span className="font-sans text-xs text-brandText/80 font-medium">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA */}
                <a 
                  href={`https://wa.me/919641536671?text=${encodeURIComponent(room.whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full bg-[#FFEAF1] hover:bg-primary text-primary hover:text-white py-3 rounded-xl font-sans font-semibold text-xs transition-all duration-300 border border-[#FF5D8F]/15 hover:border-transparent hover:shadow-md hover:shadow-primary/10"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  ইনকোয়ারি করুন (Check Availability)
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
