'use client';
import { History } from 'lucide-react';

export default function ActivityHistory() {
  const history = [
    { id: 1, type: "Plastic", quantity: 5, date: "2026-04-01" },
    { id: 2, type: "Paper", quantity: 2, date: "2026-03-28" },
    { id: 3, type: "E-Waste", quantity: 1, date: "2026-03-15" },
    { id: 4, type: "Metal", quantity: 3, date: "2026-03-10" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-2 mb-4">
        <History className="w-6 h-6 text-gray-600" />
        <h2 className="text-xl font-bold text-gray-800">Waste Activity History</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 font-semibold rounded-tl-xl">Date</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold rounded-tr-xl">Quantity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {history.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-600 font-medium">{item.date}</td>
                <td className="px-4 py-3">
                  <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-semibold border border-gray-200">
                    {item.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-800">{item.quantity} items</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
