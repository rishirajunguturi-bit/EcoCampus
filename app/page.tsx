'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trophy, Recycle, Calendar, PlusCircle, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { generateLeaderboardData, User } from '@/lib/userData';
import ImpactTracker from '@/components/ImpactTracker';
import SmartSuggestions from '@/components/SmartSuggestions';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setLoading(true);
    setTimeout(() => {
      const currentUserName = localStorage.getItem('eco_user') || 'User';
      const users = generateLeaderboardData(currentUserName);
      const currentUser = users.find(u => u.name === currentUserName) || users[0];
      setUser(currentUser);
      
      // Mock logs for frontend-only
      setLogs([
        { _id: '1', date: new Date().toISOString(), wasteType: 'plastic', quantity: 5, location: 'Cafeteria', points: 50 },
        { _id: '2', date: new Date(Date.now() - 86400000).toISOString(), wasteType: 'paper', quantity: 2, location: 'Library', points: 10 },
      ]);
      setLoading(false);
    }, 300);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center">Loading dashboard...</div>;
  }

  const totalWasteLogged = logs.reduce((sum, log) => sum + log.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}</h1>
          <p className="text-gray-600 mt-1">Here&apos;s your eco-impact summary.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={loadData}
            className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-200 transition font-medium"
          >
            <RefreshCw className="h-5 w-5" />
            Refresh
          </button>
          <Link href="/logwaste" className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition font-medium shadow-sm shadow-green-600/20">
            <PlusCircle className="h-5 w-5" />
            Log Waste
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:scale-[1.02]">
          <div className="bg-green-100 p-4 rounded-full">
            <Trophy className="h-8 w-8 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Points</p>
            <p className="text-3xl font-bold text-gray-800">{user?.points || 0}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:scale-[1.02]">
          <div className="bg-blue-100 p-4 rounded-full">
            <Recycle className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Waste Logged</p>
            <p className="text-3xl font-bold text-gray-800">{totalWasteLogged} <span className="text-lg font-normal text-gray-500">items</span></p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:scale-[1.02]">
          <div className="bg-purple-100 p-4 rounded-full">
            <Calendar className="h-8 w-8 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Entries</p>
            <p className="text-3xl font-bold text-gray-800">{logs.length}</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
        </div>
        
        {logs.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>You haven&apos;t logged any waste yet.</p>
            <Link href="/logwaste" className="text-green-600 hover:underline mt-2 inline-block font-medium">
              Make your first entry
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Quantity</th>
                  <th className="px-6 py-4 font-semibold">Location</th>
                  <th className="px-6 py-4 font-semibold">Points Earned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                      {format(new Date(log.date), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <span className="capitalize bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold border border-gray-200">
                        {log.wasteType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-800 font-medium">{log.quantity}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{log.location}</td>
                    <td className="px-6 py-4 font-bold text-green-600">+{log.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* New Add-ons */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <ImpactTracker totalItems={totalWasteLogged} />
        <SmartSuggestions />
      </div>
    </div>
  );
}
