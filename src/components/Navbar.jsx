import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex item-centre justify-between bg-white px-6 py-3 shadow-md">
  
  {/* Logo */}
  <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
  🏥 
  <span className="text-blue-700">Elite</span>{" "}
  <span className="text-black">Care</span>
</h1>

  {/* Links */}
  <div className="flex gap-6">
    <Link to="/" className="px-3 py-1 rounded-md text-black hover:bg-blue-100 hover:text-blue-700 
    active:bg-blue-200 transition duration-200">Home</Link>
    <Link to="/about" className="px-3 py-1 rounded-md text-black hover:bg-blue-100 hover:text-blue-700 
    active:bg-blue-200 transition duration-200">About Us</Link>
    <Link to="/doctors" className="px-3 py-1 rounded-md text-black hover:bg-blue-100 hover:text-blue-700 
    active:bg-blue-200 transition duration-200">Doctors</Link>
    <Link to="/contact" className="px-3 py-1 rounded-md text-black hover:bg-blue-100 hover:text-blue-700 
    active:bg-blue-200 transition duration-200">Contact Us</Link>
    <Link to="/reviews" className="px-3 py-1 rounded-md text-black hover:bg-blue-100 hover:text-blue-700 
    active:bg-blue-200 transition duration-200">Reviews</Link>
  </div>

  {/* Buttons */}
  <div className="flex item-center gap-3">
    <Link to="/login" className="border border-blue-600 text-blue-600 px-4 py-1 rounded-full hover:bg-blue-50 transition">
      Login
    </Link>
    <Link to="/appointment" className="bg-blue-600 text-white px-4 py-1 rounded-full hover:bg-blue-700 transition">
      Book Now
    </Link>
    <Link 
  to="/patient-profile" 
  className="border border-gray-300 p-2 rounded-full hover:bg-gray-100 transition"
>
  👤
</Link>
  </div>

</nav>
  );
}

export default Navbar;