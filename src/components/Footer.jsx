import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    // Replaced red border with a subtle gray one for a cleaner look
    <footer className="w-full bg-gray-900 text-white border-t border-gray-800 clear-both">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-wrap -mx-4 items-start">
          
          {/* 1. Brand Section */}
          <div className="w-full md:w-4/12 px-4 mb-12 md:mb-0">
            <h5 className="text-blue-500 font-bold text-2xl uppercase mb-6 tracking-tighter">
              Elite Care
            </h5>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Providing world-class healthcare services with a patient-first approach. 
              Book your appointments seamlessly with our digital portal.
            </p>
          </div>

          {/* 2. Quick Links Section */}
          <div className="w-full md:w-3/12 px-4 mb-12 md:mb-0">
            <h5 className="text-blue-500 font-bold text-lg uppercase mb-6 tracking-tight">
              Quick Links
            </h5>
            <div className="flex flex-col space-y-3 text-sm font-medium">
              <Link to="/" className="text-gray-400 hover:text-white transition-all hover:translate-x-1 inline-block">Home</Link>
              <Link to="/doctors" className="text-gray-400 hover:text-white transition-all hover:translate-x-1 inline-block">Doctors</Link>
              <Link to="/contact" className="text-gray-400 hover:text-white transition-all hover:translate-x-1 inline-block">Contact Us</Link>
            </div>
          </div>

          {/* 3. Contact & Socials Section */}
          <div className="w-full md:w-5/12 px-4">
            <h5 className="text-blue-500 font-bold text-lg uppercase mb-6 tracking-tight">
              Contact & Socials
            </h5>
            <div className="space-y-4 text-sm text-gray-400">
              <p className="flex items-center"><span className="mr-3">📍</span> 597 Medical Square, Gondia</p>
              <p className="flex items-center"><span className="mr-3">📞</span> +91 98765 43210</p>
              {/* RESTORED: Email Address */}
              <p className="flex items-center"><span className="mr-3">📧</span> elitecare597@gmail.com</p>
              
              {/* NEW: Social Media Links */}
              <div className="pt-4 flex items-center space-x-6">
                <a href="#" className="text-xl hover:text-blue-400 transition-transform hover:-translate-y-1">🌐</a>
                <a href="#" className="text-xl hover:text-blue-400 transition-transform hover:-translate-y-1">📸</a>
                <a href="#" className="text-xl hover:text-blue-400 transition-transform hover:-translate-y-1">🐦</a>
                <a href="#" className="text-xl hover:text-blue-400 transition-transform hover:-translate-y-1">💼</a>
              </div>
            </div>
          </div>

        </div>
        
        {/* Divider */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="text-center">
            {/* ENLARGED: Copyright Sentence */}
            <p className="text-gray-500 text-sm md:text-base font-medium">
              © 2026 <span className="text-gray-300">Elite Care Clinic</span> | Privacy Policy | Terms and Conditions Applied
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;