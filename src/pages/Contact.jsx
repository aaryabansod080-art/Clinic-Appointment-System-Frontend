import React, { useState } from 'react';

function Contact() {
  // State for FAQ Accordion logic (Replaces Bootstrap JS)
  const [openId, setOpenId] = useState(null);

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="container mx-auto py-16 px-6 max-w-7xl">
      {/* Page Heading */}
      <h2 className="text-center font-bold text-4xl mb-16 text-gray-800 tracking-tight">
        Contact & Support
      </h2>

      {/* PARENT FLEX WRAPPER: This is what keeps the layout horizontal on desktop */}
      <div className="flex flex-wrap -mx-4 items-start">
        
        {/* --- LEFT COLUMN: Clinic Info & Map --- */}
        <div className="w-full md:w-5/12 px-4 space-y-8 mb-12 md:mb-0">
          
          {/* Clinic Details Card with Hover Lift */}
          <div className="bg-white p-10 shadow-xl rounded-[30px] border border-gray-100 hover:-translate-y-2 transition-all duration-300 min-h-[280px] flex flex-col justify-center">
            <h4 className="font-bold text-2xl mb-6 text-blue-600">Clinic Details</h4>
            <div className="space-y-5 text-lg text-gray-600">
              <p className="flex items-center">
                <span className="bg-blue-100 p-2 rounded-full mr-4 text-xl">📍</span> 
                597 Medical Square, Gondia
              </p>
              <p className="flex items-center">
                <span className="bg-blue-100 p-2 rounded-full mr-4 text-xl">📞</span> 
                +91 98765 43210
              </p>
              <p className="flex items-center">
                <span className="bg-blue-100 p-2 rounded-full mr-4 text-xl">📧</span> 
                elitecare597@gmail.com
              </p>
            </div>
          </div>

          {/* Real Google Map Embed with Hover Lift */}
          <div className="rounded-[30px] shadow-lg overflow-hidden bg-gray-50 border border-gray-100 h-[320px] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
            <iframe
              title="Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119104.14818784405!2d80.12604218844458!3d21.455005933615174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2baea4e0f494f1%3A0xc3e18583b632057d!2sGondia%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1711543210000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* --- RIGHT COLUMN: Message Form & Guidelines --- */}
        <div className="w-full md:w-7/12 px-4 space-y-8">
          
          {/* Message Form Card with Hover Lift */}
          <div className="bg-white p-10 shadow-2xl rounded-[30px] border border-gray-100 hover:-translate-y-2 transition-all duration-300">
            <h4 className="font-bold text-2xl mb-8 text-gray-800">Send us a Message</h4>
            <form className="space-y-6">
              <input 
                type="text" 
                className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-lg" 
                placeholder="Your Full Name" 
              />
              <input 
                type="email" 
                className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-lg" 
                placeholder="Email Address" 
              />
              <textarea 
                className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-lg" 
                rows="5" 
                placeholder="How can we assist you today?"
              ></textarea>
              <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-xl hover:bg-blue-700 hover:shadow-blue-300 shadow-lg transition-all transform active:scale-95">
                Send Message
              </button>
            </form>
          </div>

          {/* Guidelines Card with Hover Lift */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-10 rounded-[30px] shadow-xl text-white hover:-translate-y-2 transition-all duration-300">
            <div className="flex items-center mb-6">
              <span className="text-4xl mr-4 text-blue-200">📋</span>
              <h5 className="font-bold text-2xl m-0">Essential Patient Guidelines</h5>
            </div>
            <ul className="space-y-5 text-lg text-blue-50">
              <li className="flex items-start bg-white/10 p-4 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors">
                <span className="font-black mr-4 text-blue-200">01.</span> 
                Arrive 15 minutes prior to your scheduled slot for check-in.
              </li>
              <li className="flex items-start bg-white/10 p-4 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors">
                <span className="font-black mr-4 text-blue-200">02.</span> 
                Kindly carry your Digital ID or Appointment Confirmation.
              </li>
              <li className="flex items-start bg-white/10 p-4 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors">
                <span className="font-black mr-4 text-blue-200">03.</span> 
                Cancellations must be made at least 2 hours in advance.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- FAQ SECTION: Below the side-by-side content --- */}
      <div className="mt-24 max-w-4xl mx-auto">
        <h3 className="font-bold text-3xl text-center mb-12 text-gray-800 underline decoration-blue-500 decoration-4 underline-offset-8">
          Frequently Asked Questions
        </h3>
        
        <div className="space-y-6">
          {[
            { id: "q1", q: "How do I book an appointment?", a: "To book, simply log into your account, navigate to the 'Doctors' tab, select your preferred specialist, and choose an available time slot." },
            { id: "q2", q: "Do you accept walk-in patients?", a: "Yes, walk-ins are welcome! However, we recommend booking online to ensure a specialist is available." },
            { id: "q3", q: "What should I do if I miss my appointment?", a: "Please call our reception at +91 98765 43210 immediately to reschedule your slot." }
          ].map((item) => (
            <div key={item.id} className="group bg-white border border-gray-100 rounded-[30px] shadow-sm hover:shadow-md transition-all overflow-hidden">
              <button 
                onClick={() => toggleAccordion(item.id)}
                className="w-full flex justify-between items-center p-8 text-left font-bold text-xl text-gray-700 group-hover:text-blue-600 transition-colors"
              >
                <span>{item.q}</span>
                <span className={`text-3xl transition-transform duration-500 ${openId === item.id ? 'rotate-180 text-blue-600' : 'text-gray-300'}`}>
                  {openId === item.id ? '−' : '+'}
                </span>
              </button>
              <div 
                className={`transition-all duration-500 ease-in-out ${openId === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-gray-50`}
              >
                <div className="p-8 text-gray-500 text-lg leading-relaxed border-t border-gray-100">
                  {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Contact;