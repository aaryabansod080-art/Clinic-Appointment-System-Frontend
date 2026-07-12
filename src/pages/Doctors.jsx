import { useState } from "react";
import { Link } from "react-router-dom";
import { doctorData } from "../doctorData";

function Doctors() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  if (selectedDoc) {
    return (
      <div className="container mx-auto py-12 px-4 page-enter">
        <div className="bg-white border-0 shadow-lg p-8 mx-auto text-center" style={{ maxWidth: '700px', borderRadius: '25px' }}>
          <img 
            src={selectedDoc.img} 
            className="rounded-full mx-auto mb-4" 
            style={{ width: '150px', height: '150px', objectFit: 'cover' }} 
          />
          <h2 className="text-2xl font-bold">{selectedDoc.name}</h2>
          <p className="text-blue-600 text-xl mb-4">{selectedDoc.specialty}</p>
          
          <div className="bg-gray-100 p-6 rounded-lg text-left mb-4">
            <h6 className="font-bold">About:</h6>
            <p className="text-gray-500">{selectedDoc.bio}</p>
            <p className="mb-0 text-gray-800"><strong className="font-bold">Experience:</strong> {selectedDoc.exp}</p>
          </div>

          <div className="flex gap-3 justify-center">
            <button 
              className="border border-gray-500 text-gray-600 hover:bg-gray-500 hover:text-white rounded-full px-6 py-2 transition" 
              onClick={() => setSelectedDoc(null)}
            >
              Back to List
            </button>
            <Link 
              to="/appointment" 
              className="bg-blue-600 text-white hover:bg-blue-700 rounded-full px-6 py-2 transition"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4">
      <h2 className="text-center text-3xl font-bold mb-10">Our Medical Specialists</h2>
      
      {/* Grid wrapper replaces 'row g-4' */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {doctorData.map((doc) => (
          <div className="w-full" key={doc.id}>
            <div 
              className="bg-white border-0 shadow-sm p-6 text-center h-full transition-transform hover:scale-105" 
              style={{ borderRadius: '20px' }}
            >
              <img 
                src={doc.img} 
                className="rounded-full mx-auto mb-3" 
                style={{ width: '110px', height: '110px', objectFit: 'cover' }} 
              />
              <h5 className="text-lg font-bold">{doc.name}</h5>
              <p className="text-gray-500 text-sm mb-4">{doc.specialty}</p>
              
              {/* Stacked buttons */}
              <div className="grid gap-2">
                <button 
                  className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-sm rounded-full py-2 transition" 
                  onClick={() => setSelectedDoc(doc)}
                >
                  View Profile
                </button>
                <Link 
                  to="/appointment" 
                  state={{ selectedDocName: doc.name }}
                  className="bg-blue-600 text-white hover:bg-blue-700 text-sm rounded-full py-2 transition"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;