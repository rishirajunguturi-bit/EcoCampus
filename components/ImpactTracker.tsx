'use client';
import { Cloud, Recycle } from 'lucide-react';

export default function ImpactTracker({ totalItems = 0 }: { totalItems: number }) {
  // Dummy calculation: 0.5 kg CO2 saved per item
  const co2Saved = (totalItems * 0.5).toFixed(1);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-transform hover:scale-[1.02]">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Environmental Impact</h2>
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
          <div className="bg-green-200 p-3 rounded-full text-green-700">
            <Cloud className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-green-800 font-medium">CO2 Saved</p>
            <p className="text-2xl font-bold text-green-700">{co2Saved} kg</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <div className="bg-blue-200 p-3 rounded-full text-blue-700">
            <Recycle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-blue-800 font-medium">Total Recycled</p>
            <p className="text-2xl font-bold text-blue-700">{totalItems} items</p>
          </div>
        </div>
      </div>
    </div>
  );
}
