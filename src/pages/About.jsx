import React, { useState, useEffect } from 'react';

// 1. Ensure these filenames match your sidebar EXACTLY
import lobbyImg from '../assets/images/lobby.avif';
import otRoomImg from '../assets/images/otroom.avif'; 
import operatingDrImg from '../assets/images/operatingdr.avif';

function About() {
  // The Variable Declaration (Fixed the "imageUrls is not defined" error)
  const imageUrls = [lobbyImg, otRoomImg, operatingDrImg];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (imageUrls && imageUrls.length > 0) {
      const timer = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % imageUrls.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [imageUrls.length]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Top Section: Text & Premium Slider */}
      <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900 mb-6">
            About Elite Care Clinic
          </h2>
          <p className="text-xl text-blue-600 font-medium mb-4">
            Providing Compassionate Healthcare Since 2010.
          </p>
          
          {/* Restored Paragraphs */}
          <p className="text-gray-600 leading-relaxed text-lg mb-4">
            Elite Care Clinic was founded on the principle that every patient
            deserves personalized, high-quality medical attention. Our facility is
            equipped with modern technology to ensure accurate diagnosis and 
            effective treatment.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Starting as a small community clinic, we have grown into a multi-specialty
            center, serving over 5,000 patients annually with a team of dedicated
            medical professionals.
          </p>
        </div>

        {/* Image Slider Container */}
        <div className="w-full md:w-1/2 relative group">
          <div className="overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
            <img
              src={imageUrls[currentImageIndex]}
              alt="Elite Care Facility"
              className="w-full h-[400px] object-cover transition-all duration-700 ease-in-out transform hover:scale-105"
            />
          </div>
          
          {/* Navigation Dots */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm">
            {imageUrls.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentImageIndex === index 
                  ? 'bg-white w-8 h-2' 
                  : 'bg-white/50 w-2 h-2 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Cards Section with Premium Hover Effects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {/* Card 1 */}
        <div className="p-8 bg-blue-50 rounded-2xl shadow-sm border border-blue-100 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:bg-white group">
          <h3 className="text-4xl font-bold text-blue-900 group-hover:text-blue-600 transition-colors">15+</h3>
          <p className="text-lg font-semibold text-gray-800 mt-2">Years of Excellence</p>
          <p className="text-gray-500 mt-2 text-sm">Trusted by thousands of families.</p>
        </div>

        {/* Card 2 */}
        <div className="p-8 bg-blue-50 rounded-2xl shadow-sm border border-blue-100 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:bg-white group">
          <h3 className="text-4xl font-bold text-blue-900 group-hover:text-blue-600 transition-colors">25+</h3>
          <p className="text-lg font-semibold text-gray-800 mt-2">Specialist Doctors</p>
          <p className="text-gray-500 mt-2 text-sm">Experts in various medical fields.</p>
        </div>

        {/* Card 3 */}
        <div className="p-8 bg-blue-50 rounded-2xl shadow-sm border border-blue-100 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:bg-white group">
          <h3 className="text-4xl font-bold text-blue-900 group-hover:text-blue-600 transition-colors">100%</h3>
          <p className="text-lg font-semibold text-gray-800 mt-2">Patient Satisfaction</p>
          <p className="text-gray-500 mt-2 text-sm">Our primary focus is your recovery.</p>
        </div>
      </div>
    </div>
  );
}

export default About;