import React, { useState } from 'react';
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  // 1. Logic: State to hold what the user types
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Custom CSS for the Zoom Effect (No Fading)
  const zoomAnimationStyle = {
    animation: 'constantZoom 2s ease-in-out infinite',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const cleanEmail = email.trim();
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: cleanEmail,
        password
      }, { withCredentials: true });

      if (response.status === 200) {
        // Storing the user object exactly as in your original code
        localStorage.setItem("user", JSON.stringify(response.data.user));
        alert("Login Successful!");
        navigate("/appointment");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Invalid Email or Password");
    }
  };

  return (
    <div className="container mx-auto py-20 px-4 min-h-screen flex items-center justify-center">
      
      {/* Injecting Keyframes for the Zoom Animation */}
      <style>
        {`
          @keyframes constantZoom {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.15); }
          }
        `}
      </style>

      <div className="flex justify-center w-full">
        <div 
          className="bg-white shadow-2xl p-10 w-full max-w-md border border-gray-100 transition-all hover:shadow-blue-100" 
          style={{ borderRadius: '20px' }}
        >
          <h2 className="text-center text-3xl font-bold mb-8 text-blue-600">Login</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 pl-1">Email</label>
              <input 
                type="email" 
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" 
                placeholder="Enter your email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 pl-1">Password</label>
              <input 
                type="password" 
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" 
                placeholder="Enter your password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-4 rounded-full font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
            >
              Login
            </button>
          </form>

          {/* THE ZOOMING SENTENCE SECTION */}
          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm">
              Don't have an account? {" "}
              <Link 
                to="/register" 
                style={zoomAnimationStyle}
                className="text-blue-600 font-bold inline-block hover:underline"
              >
                Create an account first →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;