'use client';
import { MapPin, Navigation } from 'lucide-react';

export default function BinLocations() {
  const locations = [
    { name: "Hostel Block A", desc: "Main entrance, near the security desk.", types: ["Plastic", "Paper", "General"] },
    { name: "Library Area", desc: "Back exit, next to the printing station.", types: ["Paper", "E-Waste"] },
    { name: "Canteen Zone", desc: "Behind the main seating area.", types: ["Organic", "Plastic", "Metal"] },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-blue-100 p-4 rounded-2xl">
          <MapPin className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Bin Locations</h1>
          <p className="text-gray-600 mt-1">Find the nearest recycling bins on campus.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((loc, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-transform hover:scale-[1.02]">
            <div className="flex items-center gap-2 mb-3">
              <Navigation className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-bold text-gray-800">{loc.name}</h2>
            </div>
            <p className="text-gray-600 text-sm mb-4">{loc.desc}</p>
            <div className="flex flex-wrap gap-2">
              {loc.types.map((type, tIdx) => (
                <span key={tIdx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-semibold border border-gray-200">
                  {type}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
