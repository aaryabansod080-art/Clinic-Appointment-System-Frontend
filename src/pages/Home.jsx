import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page-enter">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 md:px-20 py-20 
rounded-[30px] shadow-xl flex flex-col items-center justify-center text-center ">

  <h1 className="text-4xl md:text-6xl font-bold text-white text-center mb-6">
    Your Health, Our Priority
  </h1>

  <p className="text-gray-200 max-w-2xl text-center">
    Experience world-class healthcare with Elite Care Clinic.
    Easy appointments, expert doctors, and personalized care.
  </p>

  <div className="mt-6 flex gap-4 flex-wrap justify-center">
    
    <a 
      href="#services" 
      className="bg-white text-blue-800 px-6 py-2 rounded-full hover:bg-gray-100 transition"
    >
      Our Services
    </a>

    <Link 
      to="/about" 
      className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-blue-800 transition"
    >
      Learn More
    </Link>

  </div>

</div>

      
      <div id="services" className="container mx-auto px-4 py-12">
  <h2 className="text-2xl md:text-4xl font-bold text-center mb-10 text-gray-800">Why Choose Us?</h2>
  
  {/* The Parent Grid: This keeps them horizontal */}
  <div className="flex flex-wrap -mx-4 justify-center text-center">
    
    {/* Card 1: Easy Booking */}
    <div className="w-full md:w-1/3 px-4 mb-8">
      <div className="bg-white border-0 shadow-sm p-6 rounded-xl h-full transition-transform hover:scale-105">
        <div className="text-4xl mb-3">🗓️</div>
        <h4 className="text-xl font-extrabold mb-2 text-gray-900">Easy Booking</h4>
        <p className="text-gray-500">Book your slot in less than 2 minutes through our portal.</p>
      </div>
    </div>

    {/* Card 2: Expert Doctors */}
    <div className="w-full md:w-1/3 px-4 mb-8">
      <div className="bg-white border-0 shadow-sm p-6 rounded-xl h-full transition-transform hover:scale-105">
        <div className="text-4xl mb-3">👨‍⚕️</div>
        <h4 className="text-xl font-extrabold mb-2 text-gray-900">Expert Doctors</h4>
        <p className="text-gray-500">Our specialists are highly qualified with years of experience.</p>
      </div>
    </div>

    {/* Card 3: 24/7 Support */}
    <div className="w-full md:w-1/3 px-4 mb-8">
      <div className="bg-white border-0 shadow-sm p-6 rounded-xl h-full transition-transform hover:scale-105">
        <div className="text-4xl mb-3">💬</div>
        <h4 className="text-xl font-extrabold mb-2 text-gray-900">24/7 Support</h4>
        <p className="text-gray-500">We are always here to help you with your medical needs.</p>
      </div>
    </div>

  </div>
</div>
</div>
  );
}

export default Home;