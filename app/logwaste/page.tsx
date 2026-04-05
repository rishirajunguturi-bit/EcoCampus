'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Recycle } from 'lucide-react';

export default function LogWaste() {
  const [wasteType, setWasteType] = useState('plastic');
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const calculatePoints = (type: string, qty: number) => {
    const pointsMap: Record<string, number> = {
      plastic: 10,
      paper: 5,
      metal: 15,
      'e-waste': 50,
      organic: 2,
      other: 1,
    };
    return (pointsMap[type] || 1) * qty;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 600));

      const points = calculatePoints(wasteType, quantity);

      setSuccess(`🎉 Success! You earned ${points} points for recycling ${quantity} item(s) of ${wasteType}.`);
      setQuantity(1);
      setLocation('');
      
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        router.push('/');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to log waste');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
        <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
          <div className="bg-green-100 p-4 rounded-2xl">
            <Recycle className="h-8 w-8 text-green-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Log Waste</h1>
            <p className="text-gray-500 mt-1">Help the environment and earn points</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm font-medium border border-red-100">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 text-sm font-medium border border-green-200 shadow-sm animate-in fade-in slide-in-from-top-4">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Waste Type</label>
            <select
              value={wasteType}
              onChange={(e) => setWasteType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white outline-none transition-all"
            >
              <option value="plastic">Plastic (10 pts/item)</option>
              <option value="paper">Paper (5 pts/item)</option>
              <option value="metal">Metal (15 pts/item)</option>
              <option value="e-waste">E-Waste (50 pts/item)</option>
              <option value="organic">Organic (2 pts/item)</option>
              <option value="other">Other (1 pt/item)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (items/kg)</label>
            <input
              type="number"
              min="1"
              required
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location (e.g., Library Bin A)</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
              placeholder="Where did you dispose of this?"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-4 px-4 rounded-xl hover:bg-green-700 transition-colors font-bold disabled:opacity-50 text-lg shadow-md shadow-green-600/20 mt-4"
          >
            {loading ? 'Logging...' : 'Submit & Earn Points'}
          </button>
        </form>
      </div>
    </div>
  );
}
