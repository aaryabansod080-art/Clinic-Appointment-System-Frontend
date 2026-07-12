import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({ name: '', rating: '5', comment: '' });

  // 1. Fetch existing reviews
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reviews");
        setReviews(res.data);
      } catch (err) {
        console.error("Error fetching reviews", err);
      }
    };
    fetchReviews();
  }, []);

  // 2. Handle Feedback Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/reviews/add", formData);
      setReviews((prev) => [res.data, ...prev]); 
      setFormData({ name: '', rating: '5', comment: '' });
      alert("Thank you for your feedback!");
    } catch (err) {
      console.error("Submission error:", err);
      alert("Failed to submit feedback.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 font-sans">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">Patient Experiences</h2>
          <p className="text-gray-500 mt-2 font-medium italic">Real stories from our Elite Care community</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* FEEDBACK FORM */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[35px] shadow-xl border border-gray-100 sticky top-10">
              <h3 className="text-xl font-black text-gray-800 mb-6 tracking-tight">Share Your Experience</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Your Name</label>
                  <input 
                    className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Rating</label>
                  <select 
                    className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                    value={formData.rating}
                    onChange={(e) => setFormData({...formData, rating: e.target.value})}
                  >
                    <option value="5"> (Excellent)</option>
                    <option value="4"> (Good)</option>
                    <option value="3"> (Average)</option>
                    <option value="2"> (Fair)</option>
                    <option value="1"> (Poor)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Message</label>
                  <textarea 
                    rows="4"
                    className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="Tell us how we did..."
                    value={formData.comment}
                    onChange={(e) => setFormData({...formData, comment: e.target.value})}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all">
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>

          {/* DYNAMIC REVIEW CARDS WITH 3D FLIP */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.length > 0 ? reviews.map((rev, index) => (
              <div key={rev._id || index} className="group relative [perspective:1000px] h-[280px] w-full self-start">
                
                {/* FLIPPER */}
                <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  
                  {/* FRONT SIDE */}
                  <div className="absolute inset-0 bg-white p-8 rounded-[35px] shadow-sm border border-gray-100 flex flex-col justify-between [backface-visibility:hidden]">
                    <div>
                      {/* Medium Professional Stars */}
                      <div className="flex items-center space-x-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`text-xl ${i < parseInt(rev.rating) ? 'text-amber-400' : 'text-gray-200'}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-gray-600 italic leading-relaxed text-sm line-clamp-4">
                        "{rev.comment}"
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center border-t pt-5 border-gray-50 mt-auto">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-xs shadow-md shadow-blue-100">
                        {rev.name ? rev.name.charAt(0).toUpperCase() : "P"}
                      </div>
                      <div>
                        <h5 className="font-black text-gray-800 text-sm tracking-tight">{rev.name}</h5>
                        <p className="text-gray-400 text-[9px] uppercase font-black tracking-widest">Verified Patient</p>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  {/* BACK SIDE - Professional Icon-Based View */}
<div className="absolute inset-0 h-full w-full bg-blue-600 text-white p-8 rounded-[35px] shadow-2xl flex flex-col items-center justify-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
  
  {/* Professional Vector (SVG) Heart Icon */}
  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl mb-5 shadow-lg shadow-blue-800">
    <svg 
      width="36" 
      height="36" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className="text-red-500 animate-pulse" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  </div>
  
  <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-3">Our Gratitude</h4>
  
  <p className="text-xs font-medium leading-relaxed opacity-95 px-2">
    Thank you for choosing Elite Care. Your professional feedback helps us maintain the highest standards of patient support.
  </p>
</div>
                  
                </div>
              </div>
            )) : (
              <div className="col-span-full text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-black uppercase text-[10px] tracking-[0.3em]">No reviews found yet.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Reviews;