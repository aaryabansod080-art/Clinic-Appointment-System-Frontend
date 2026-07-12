import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar"; 
import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import Contact from "./pages/Contact";
import Appointment from "./pages/Appointment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientProfile from "./pages/PatientProfile";
import Reviews from "./pages/Reviews";
import Footer from "./components/footer";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
    
      <Navbar /> 
      
          <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/patient-profile" element={<PatientProfile />} />
        <Route path="/Reviews" element={<Reviews />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;