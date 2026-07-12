import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function Appointment() {
  const location = useLocation();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(""); // State to show the conflict message

  // Form States
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [chosenDoctor, setChosenDoctor] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [reason, setReason] = useState("");

  const doctorsList = [
    "Dr. Sharma (Cardiology)",
    "Dr. Verma (Neurology)",
    "Dr. Khan (Pediatrics)"
  ];

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/profile", { withCredentials: true });
        setPatientName(res.data.user.name);
        setPatientEmail(res.data.user.email);
      } catch (err) {
        alert("Security Check: Please Login to book an appointment.");
        navigate("/login");
      }
    };
    checkUser();

    if (location.state && location.state.selectedDoctorName) {
      setChosenDoctor(location.state.selectedDoctorName);
    }
  }, [location, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(""); // Reset error on new attempt

    const bookingData = {
      patientName,
      email: patientEmail,
      doctorName: chosenDoctor,
      date: appointmentDate,
      time: appointmentTime,
      reason
    };

    try {
      // The request goes to your backend which will check for conflicts
      const response = await axios.post(
        "http://localhost:5000/api/appointments/book",
        bookingData,
        { withCredentials: true }
      );

      if (response.status === 201) {
        setSubmitted(true);
      }
    } catch (err) {
      // This part handles the "Same Millisecond" issue
      if (err.response && err.response.status === 409) {
        // 409 Conflict: This means the backend found another pending/confirmed slot
        setErrorMsg("This slot was just requested by another patient a millisecond ago. Please choose a different time.");
      } else {
        setErrorMsg("Booking failed. Please ensure all details are correct and try again.");
      }
      console.error("Booking Error:", err);
    } finally {
      // Simulate a small delay for the "Verification" effect if you want it to be visible
      setTimeout(() => setLoading(false), 1500); 
    }
  };

  // 1. FULL SCREEN LOADING PAGE (Satisfies Faculty Suggestion)
  if (loading) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6"></div>
        <h2 className="text-3xl font-bold text-blue-900 mb-2 italic">Elite Care Verification</h2>
        <p className="text-gray-500 text-lg animate-pulse">
          Securing your slot and checking millisecond availability...
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="container mx-auto py-12 text-center px-4">
        <div className="bg-white shadow-xl p-10 mx-auto border-0 transition-all hover:scale-[1.02]" style={{ maxWidth: '500px', borderRadius: '20px' }}>
          <div className="text-6xl text-green-500 mb-4">✅</div>
          <h2 className="text-3xl font-bold mb-2">Appointment Confirmed!</h2>
          <p className="text-gray-500 mb-6 text-lg">Your request is now <span className="font-bold text-blue-600">Pending</span> doctor approval.</p>
          <button 
            className="bg-blue-600 text-white rounded-full px-8 py-3 font-bold hover:bg-blue-700 transition-all shadow-lg" 
            onClick={() => setSubmitted(false)}
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="bg-white shadow-2xl p-8 mx-auto border-0" style={{ maxWidth: '600px', borderRadius: '24px' }}>
        <h3 className="text-center text-3xl font-extrabold mb-8 text-blue-900">Book Your Session</h3>
        
        {/* Error Notification for Concurrency Conflict */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg shadow-sm animate-bounce">
            <p className="font-bold">Slot Unavailable</p>
            <p className="text-sm">{errorMsg}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-bold mb-2 ml-1">Patient Name</label>
            <input 
              type="text" 
              className="w-full p-4 bg-gray-100 border-none rounded-xl outline-none cursor-not-allowed text-gray-500" 
              value={patientName} 
              readOnly 
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 ml-1">Select Specialist</label>
            <select 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm" 
              value={chosenDoctor} 
              required 
              onChange={(e) => setChosenDoctor(e.target.value)}
            >
              <option value="">-- Select Specialist --</option>
              {doctorsList.map((doc, i) => (
                <option key={i} value={doc}>{doc}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap -mx-2">
            <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
              <label className="block text-gray-700 font-bold mb-2 ml-1">Date</label>
              <input 
                type="date" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm" 
                required 
                onChange={(e) => setAppointmentDate(e.target.value)} 
              />
            </div>
            <div className="w-full md:w-1/2 px-2">
              <label className="block text-gray-700 font-bold mb-2 ml-1">Time</label>
              <input 
                type="time" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm" 
                required 
                onChange={(e) => setAppointmentTime(e.target.value)} 
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 ml-1">Symptoms</label>
            <textarea 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm" 
              rows="2" 
              placeholder="Describe your health concern..." 
              onChange={(e) => setReason(e.target.value)}
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full py-4 bg-blue-900 text-white font-bold rounded-2xl transition-all shadow-xl hover:bg-blue-800 active:scale-95"
          >
            Confirm Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

export default Appointment;