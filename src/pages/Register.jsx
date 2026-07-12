import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  
  // 1. Define all states (Make sure 'role' is here!)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("patient"); // Default is patient
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userData = { name, email, password, phone, role };

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", userData);
      if (res.status === 201) {
        alert("Registration Successful! Please Login.");
        navigate("/login");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">
        <h2 className="text-center text-3xl font-extrabold text-blue-900 mb-8">
          Create Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 ml-1">Full Name</label>
            <input
              type="text"
              required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your Name"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 ml-1">Email Address</label>
            <input
              type="email"
              required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password & Phone Row */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-sm font-bold text-gray-700 mb-1 ml-1">Password</label>
              <input
                type="password"
                required
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-bold text-gray-700 mb-1 ml-1">Phone</label>
              <input
                type="text"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* 2. THE ROLE SELECTION (The Fix for your issue) */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 ml-1"></label>
            <select
              className="w-full p-3 bg-blue-50 border border-blue-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-blue-900"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="patient">Patient (Seeking Treatment)</option>
              <option value="doctor">Doctor (Clinic Staff)</option>
            </select>
            <p className="text-[10px] text-gray-400 mt-1 ml-1 italic">
              *Choose 'Doctor' only if you are an authorized Elite Care medical professional.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-bold text-white transition-all shadow-lg ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700 active:scale-95"
            }`}
          >
            {loading ? "Creating Account..." : "Register Now"}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-500">
          Already have an account?{" "}
          <button onClick={() => navigate("/login")} className="text-blue-600 font-bold hover:underline">
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
                