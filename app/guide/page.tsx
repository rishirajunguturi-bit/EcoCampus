import { Info, BookOpen } from 'lucide-react';

export default function Guide() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-blue-100 p-4 rounded-2xl">
          <BookOpen className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Waste Disposal Guide</h1>
          <p className="text-gray-600 mt-1">Learn how to properly sort and dispose of your waste.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Plastic */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-transform hover:scale-[1.02]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <h2 className="text-xl font-bold text-gray-800">Plastic</h2>
          </div>
          <p className="text-gray-600 mb-4">Bottles, containers, and clean packaging.</p>
          <ul className="list-disc list-inside text-sm text-gray-500 space-y-2">
            <li>Rinse containers before recycling</li>
            <li>Remove caps and lids</li>
            <li>No plastic bags or wrap</li>
          </ul>
          <div className="mt-6 pt-4 border-t border-gray-100 text-sm font-bold text-green-600 bg-green-50/50 -mx-6 -mb-6 px-6 pb-6 rounded-b-2xl">
            Reward: 10 points/item
          </div>
        </div>

        {/* Paper */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-transform hover:scale-[1.02]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
            <h2 className="text-xl font-bold text-gray-800">Paper & Cardboard</h2>
          </div>
          <p className="text-gray-600 mb-4">Newspapers, magazines, boxes, and office paper.</p>
          <ul className="list-disc list-inside text-sm text-gray-500 space-y-2">
            <li>Flatten cardboard boxes</li>
            <li>Keep dry and clean</li>
            <li>No food-soiled paper (e.g., greasy pizza boxes)</li>
          </ul>
          <div className="mt-6 pt-4 border-t border-gray-100 text-sm font-bold text-green-600 bg-green-50/50 -mx-6 -mb-6 px-6 pb-6 rounded-b-2xl">
            Reward: 5 points/item
          </div>
        </div>

        {/* Metal */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-transform hover:scale-[1.02]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-4 h-4 rounded-full bg-gray-500"></div>
            <h2 className="text-xl font-bold text-gray-800">Metal</h2>
          </div>
          <p className="text-gray-600 mb-4">Aluminum cans, tin cans, and clean foil.</p>
          <ul className="list-disc list-inside text-sm text-gray-500 space-y-2">
            <li>Empty and rinse cans</li>
            <li>Crush cans to save space if possible</li>
            <li>No aerosol cans with hazardous materials</li>
          </ul>
          <div className="mt-6 pt-4 border-t border-gray-100 text-sm font-bold text-green-600 bg-green-50/50 -mx-6 -mb-6 px-6 pb-6 rounded-b-2xl">
            Reward: 15 points/item
          </div>
        </div>

        {/* E-Waste */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-transform hover:scale-[1.02]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-4 h-4 rounded-full bg-purple-500"></div>
            <h2 className="text-xl font-bold text-gray-800">E-Waste</h2>
          </div>
          <p className="text-gray-600 mb-4">Batteries, old phones, cables, and electronics.</p>
          <ul className="list-disc list-inside text-sm text-gray-500 space-y-2">
            <li>Use designated e-waste bins only</li>
            <li>Tape battery terminals before disposal</li>
            <li>Wipe personal data from devices</li>
          </ul>
          <div className="mt-6 pt-4 border-t border-gray-100 text-sm font-bold text-green-600 bg-green-50/50 -mx-6 -mb-6 px-6 pb-6 rounded-b-2xl">
            Reward: 50 points/item
          </div>
        </div>
      </div>

      <div className="mt-10 bg-blue-50 p-6 rounded-2xl flex gap-4 items-start border border-blue-100">
        <Info className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-bold text-blue-900 mb-2 text-lg">Why Sorting Matters</h3>
          <p className="text-blue-800">
            Properly sorted waste reduces contamination at recycling facilities, ensuring more materials are actually recycled instead of ending up in landfills. Your effort directly contributes to a cleaner environment!
          </p>
        </div>
      </div>
    </div>
  );
}
