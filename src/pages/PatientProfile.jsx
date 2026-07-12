import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function PatientProfile() {
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [isEditing, setIsEditing] = useState(false); // Naya: Edit mode ke liye
  const [phone, setPhone] = useState(""); // Naya: Phone number ke liye
  const navigate = useNavigate();

  // 1. Fetch User Data on Load
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const profileRes = await axios.get("http://localhost:5000/api/auth/profile", { withCredentials: true });
        setUser(profileRes.data.user);
        setPhone(profileRes.data.user.phone || ""); // DB se phone set karein

        const appointRes = await axios.get(`http://localhost:5000/api/appointments/my-appointments/${profileRes.data.user.email}`);
        setAppointments(appointRes.data);
      } catch (err) {
        console.error("Not logged in or error fetching data");
        navigate("/login");
      }
    };
    fetchUserData();
  }, [navigate]);

  // 2. Logout Function
  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
      localStorage.removeItem("user");
      window.location.href = "/login";
    } catch (err) {
      console.error("Logout process failed:", err);
    }
  };

  // 3. Profile Update Function
  const handleUpdate = async () => {
    try {
      const res = await axios.put("http://localhost:5000/api/auth/update-profile", { phone }, { withCredentials: true });
      setUser(res.data.user);
      setIsEditing(false);
      alert("Profile Updated Successfully!");
    } catch (err) {
      alert("Update failed!");
    }
  };

  return (
    <div className="container mx-auto py-12 px-4 page-enter">
      <div className="flex flex-wrap -mx-4">
        
        {/* LEFT COLUMN: User Info */}
        <div className="w-full md:w-4/12 px-4 mb-8">
          <div 
            className="bg-white border border-gray-100 shadow-lg p-8 text-center hover:shadow-xl transition-shadow" 
            style={{ borderRadius: '15px' }}
          >
            <div className="text-6xl mb-4 text-blue-600 flex justify-center">👤</div>
            <h4 className="font-bold text-2xl mb-1">{user ? user.name : "Loading..."}</h4>
            <p className="text-gray-400 text-sm mb-4">Member since 2026</p>
            <hr className="my-4 border-gray-100" />
            
            <div className="text-left space-y-3">
              <p className="text-gray-700"><strong>Email:</strong> {user ? user.email : "..."}</p>
              
              {isEditing ? (
                <div className="mt-2">
                  <label className="text-xs font-bold text-gray-500">Update Phone:</label>
                  <input 
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg mt-1 outline-none focus:ring-2 focus:ring-blue-500"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <button onClick={handleUpdate} className="mt-4 w-full bg-green-600 text-white py-2 rounded-xl text-sm font-black uppercase tracking-widest shadow-lg shadow-green
                  -100 hover:bg-green-700 transition-all active:scale-95">Save Changes</button>
                </div>
              ) : (
                <p className="text-gray-700"><strong>Phone:</strong> {user?.phone || "Not provided"} 
                  <button onClick={() => setIsEditing(true)} className="ml-4 px-4 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded-full
                  text-xs font-bold uppercase tracking-wider hover:bg-blue-600 hover:text-white hover:shadow-md transition-all active:scale-95">Edit</button>
                </p>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <button 
                className="w-full border border-red-500 text-red-500 hover:bg-red-500 hover:text-white py-2 rounded-lg font-bold text-sm transition-colors"
                onClick={handleLogout}
              >
                Logout Account
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Appointment History */}
        <div className="w-full md:w-8/12 px-4">
          <h4 className="font-bold text-2xl mb-6 text-gray-800">Appointment History</h4>
          
          {appointments.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((app, index) => (
                <div 
                  key={index} 
                  className="bg-white border-0 shadow-sm p-6 hover:shadow-md transition-shadow" 
                  style={{ borderRadius: '12px', borderLeft: '6px solid #3b82f6' }}
                >
                  <div className="flex flex-wrap justify-between items-center gap-4">
                    <div>
                      <h5 className="font-bold text-lg text-gray-800">{app.patientName}</h5>
                      <small className="text-blue-600 font-medium">{app.doctorName}</small>
                    </div>
                    <span className="px-4 py-1 rounded-full text-xs font-bold border border-blue-200 bg-blue-50 text-blue-700">
                      {app.status || "Scheduled"}
                    </span>
                  </div>
                  
                  <hr className="my-4 border-gray-50" />
                  
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div className="text-gray-600">
                      <span className="font-bold text-gray-800">Date:</span> {app.date}
                    </div>
                    <div className="text-gray-600">
                      <span className="font-bold text-gray-800">Time:</span> 
                      {app.status === "Confirmed" ? (
                        <span className="text-green-600 font-bold ml-1">
                          {app.assignedTime} <small className="text-gray-400 font-normal">(Updated by Doctor)</small>
                        </span>
                      ) : (
                        <span className="text-gray-500 ml-1">{app.time} <small className="text-gray-400 font-normal">(Requested)</small></span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 text-center py-12 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-medium text-lg">No appointments found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientProfile;