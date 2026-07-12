import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);

  // 1. SMART TRIAGE LOGIC: Scans for emergency keywords
  const getPriority = (reason) => {
    if (!reason) return null;
    const emergencyWords = ['chest pain', 'breathing', 'accident', 'emergency', 'unconscious', 'bleeding', 'fracture', 'heart', 'severe'];
    const lowerReason = reason.toLowerCase();
    
    // Check if any emergency word exists in the patient's symptoms
    const isUrgent = emergencyWords.some(word => lowerReason.includes(word));
    return isUrgent ? (
      <span className="ml-2 bg-red-600 text-white text-[9px] px-2 py-0.5 rounded animate-pulse font-black">
        URGENT
      </span>
    ) : null;
  };

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/admin/appointments", { withCredentials: true });
        setAppointments(res.data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchAppointments();
  }, []);

  const handleConfirm = async (id, finalTime) => {
    if (!finalTime) {
      alert("Please select a time first");
      return;
    }
    try {
      await axios.put(`http://localhost:5000/api/auth/admin/update-slot/${id}`, { assignedTime: finalTime });
      alert("Slot Confirmed!");
      window.location.reload(); 
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Doctor's Admin Dashboard</h2>
          <p className="mt-2 text-gray-500 font-medium">Prioritize patients based on symptoms</p>
        </div>

        <div className="bg-white shadow-2xl rounded-[30px] border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-900 text-white text-[11px] uppercase tracking-widest font-black">
                  <th className="px-6 py-5">Patient Name</th>
                  <th className="px-6 py-5">Symptoms / Reason</th>
                  <th className="px-6 py-5">Preferred Time</th>
                  <th className="px-6 py-5">Assign Final Slot</th>
                  <th className="px-6 py-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {appointments.map((appt) => (
                  <tr key={appt._id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-5 font-bold text-gray-800">{appt.patientName}</td>

                    {/* Symptoms Column with Smart Triage Badge */}
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <div className="flex items-center">
                          <span className="text-xs font-bold text-gray-400 mr-2 uppercase">Reason:</span>
                          {getPriority(appt.reason)}
                        </div>
                        <p className="text-sm text-gray-600 italic mt-1 line-clamp-1" title={appt.reason}>
                          {appt.reason || "General Checkup"}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-xs font-bold uppercase">
                        {appt.time}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-col space-y-2">
                        {appt.assignedTime && (
                          <div className="text-[10px] font-bold text-green-600 uppercase">
                            Current: {appt.assignedTime}
                          </div>
                        )}
                        <div className="flex items-center space-x-2">
                          <input
                            type="time"
                            id={`time-${appt._id}`}
                            defaultValue={appt.assignedTime || ""}
                            className="border border-gray-200 rounded-xl px-3 py-2 text-sm"
                          />
                          <button
                            onClick={() => handleConfirm(appt._id, document.getElementById(`time-${appt._id}`).value)}
                            className="bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-black"
                          >
                            {appt.status === 'Confirmed' ? 'Update' : 'Confirm'}
                          </button>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-center">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        appt.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {appt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;