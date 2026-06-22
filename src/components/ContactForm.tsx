import React, { useState } from 'react';
import { MessageSquare, Calendar, User, Phone, GraduationCap, FileText } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    college: '',
    requirement: 'Single Deluxe Room',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    college: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Reset specific error
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    let tempErrors = { name: '', phone: '', college: '' };
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "নাম প্রদান করা আবশ্যক (Name is required)";
      isValid = false;
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "ফোন নম্বর আবশ্যক (Phone is required)";
      isValid = false;
    } else if (formData.phone.length < 10) {
      tempErrors.phone = "সঠিক ফোন নম্বর লিখুন (Valid phone required)";
      isValid = false;
    }
    if (!formData.college.trim()) {
      tempErrors.college = "কলেজ/কর্মক্ষেত্রের নাম লিখুন (College is required)";
      isValid = false;
    }

    if (!isValid) {
      setErrors(tempErrors);
      return;
    }

    // Build pre-filled text
    const text = `Hello Sanchari Chatri Nibas,

I would like to inquire about room availability.

Name: ${formData.name}
Phone: ${formData.phone}
College/Workplace: ${formData.college}
Room Requirement: ${formData.requirement}
Message: ${formData.message || 'No additional message.'}

Please contact me regarding availability and pricing.`;

    // Open WhatsApp
    const waUrl = `https://wa.me/919641536671?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 px-5 md:px-10 bg-[#FFEAF1]/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & Trust Seals */}
          <div className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start">
            <p className="font-bengali text-xs uppercase tracking-widest text-[#FF5D8F] font-bold mb-2">
              বুকিং ফর্ম (Lead Form)
            </p>
            <h2 className="text-3xl sm:text-4xl font-playfair font-semibold text-brandText leading-tight mb-6">
              মেস পরিদর্শনের আবেদন করুন
            </h2>
            <p className="font-sans text-sm text-brandText/80 leading-relaxed mb-6">
              Fill out this quick form, and click to send an inquiry directly to S. Mam on WhatsApp. We will contact you immediately to schedule a room visit or confirm booking details.
            </p>

            <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-[#FF5D8F]/15 shadow-sm max-w-sm">
              <Calendar className="w-10 h-10 text-[#FF5D8F] shrink-0" />
              <div className="text-left">
                <h4 className="font-bengali text-sm font-bold text-brandText leading-none">রুম ভিজিট শিডিউল</h4>
                <p className="font-sans text-[11px] text-brandText/60 mt-1 leading-normal">
                  Schedule your visit on Sunday or weekday evenings.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Form Card */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 border border-white/60 shadow-xl max-w-xl mx-auto">
              <h3 className="font-playfair text-2xl font-bold text-brandText mb-1 text-center">
                Room Inquiry Form
              </h3>
              <p className="font-bengali text-xs text-[#FF5D8F] font-bold mb-8 text-center">
                হোয়াটসঅ্যাপের মাধ্যমে যোগাযোগ করুন
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div className="relative">
                  <label className="font-bengali text-xs font-bold text-brandText/80 block mb-1.5">
                    আপনার নাম (Full Name) *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FF5D8F]" />
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Priyanjana Das" 
                      className={`w-full bg-[#FFFDFC] border rounded-xl py-3 pl-11 pr-4 font-sans text-sm text-brandText placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF5D8F] ${
                        errors.name ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-[11px] text-rose-500 font-semibold mt-1">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div className="relative">
                  <label className="font-bengali text-xs font-bold text-brandText/80 block mb-1.5">
                    ফোন নম্বর (WhatsApp Number) *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FF5D8F]" />
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9641536671" 
                      className={`w-full bg-[#FFFDFC] border rounded-xl py-3 pl-11 pr-4 font-sans text-sm text-brandText placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF5D8F] ${
                        errors.phone ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="text-[11px] text-rose-500 font-semibold mt-1">{errors.phone}</p>}
                </div>

                {/* College / Workplace */}
                <div className="relative">
                  <label className="font-bengali text-xs font-bold text-brandText/80 block mb-1.5">
                    কলেজ / কর্মক্ষেত্র (College Name) *
                  </label>
                  <div className="relative">
                    <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FF5D8F]" />
                    <input 
                      type="text" 
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      placeholder="e.g. Midnapore College" 
                      className={`w-full bg-[#FFFDFC] border rounded-xl py-3 pl-11 pr-4 font-sans text-sm text-brandText placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF5D8F] ${
                        errors.college ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {errors.college && <p className="text-[11px] text-rose-500 font-semibold mt-1">{errors.college}</p>}
                </div>

                {/* Room Requirement dropdown */}
                <div className="relative">
                  <label className="font-bengali text-xs font-bold text-brandText/80 block mb-1.5">
                    রুমের ধরণ (Room Type Requirement)
                  </label>
                  <select 
                    name="requirement"
                    value={formData.requirement}
                    onChange={handleChange}
                    className="w-full bg-[#FFFDFC] border border-slate-200 rounded-xl py-3 px-4 font-sans text-sm text-brandText focus:outline-none focus:ring-1 focus:ring-[#FF5D8F]"
                  >
                    <option value="Single Deluxe Room">সিঙ্গেল ডিলাক্স রুম (Single Sharing)</option>
                    <option value="Double Sharing Room">ডবল শেয়ারিং রুম (Double Sharing)</option>
                    <option value="Triple Sharing Room">ট্রিপল শেয়ারিং রুম (Triple Sharing)</option>
                  </select>
                </div>

                {/* Message */}
                <div className="relative">
                  <label className="font-bengali text-xs font-bold text-brandText/80 block mb-1.5">
                    অতিরিক্ত বার্তা (Optional Message)
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-4 w-4 h-4 text-[#FF5D8F]" />
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="কোনো বিশেষ জিজ্ঞাসা বা বার্তা থাকলে লিখুন..." 
                      className="w-full bg-[#FFFDFC] border border-slate-200 rounded-xl py-3 pl-11 pr-4 font-sans text-sm text-brandText placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF5D8F]"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-[#FF7AA2] text-white py-4 rounded-xl font-sans font-bold text-sm tracking-wide transition-all duration-300 shadow-md shadow-primary/25 cursor-pointer flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  হোয়াটসঅ্যাপে ইনকোয়ারি পাঠান (Send WhatsApp Inquiry)
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
