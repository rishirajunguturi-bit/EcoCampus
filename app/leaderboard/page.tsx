'use client';

import { useEffect, useState } from 'react';
import { Trophy, Medal, RefreshCw } from 'lucide-react';
import { generateLeaderboardData, User } from '@/lib/userData';

export default function Leaderboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserName, setCurrentUserName] = useState('User');

  const loadData = () => {
    setLoading(true);
    // Simulate a tiny delay for realism
    setTimeout(() => {
      const storedName = localStorage.getItem('eco_user') || 'User';
      setCurrentUserName(storedName);
      setUsers(generateLeaderboardData(storedName));
      setLoading(false);
    }, 300);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 mb-4">
          <Trophy className="h-8 w-8 text-yellow-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Leaderboard</h1>
        <p className="text-gray-600 mt-2">Top eco-warriors making a difference</p>
        <button 
          onClick={loadData}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors font-medium"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Scores
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <ul className="divide-y divide-gray-100">
          {users.map((user, index) => {
            const isCurrentUser = user.name === currentUserName;
            return (
              <li 
                key={user.id} 
                className={`flex items-center justify-between p-6 transition-colors hover:bg-gray-50
                  ${isCurrentUser ? 'bg-green-50/50 border-l-4 border-green-500' : ''}
                  ${index < 3 && !isCurrentUser ? 'bg-gray-50/30' : ''}
                `}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                    ${index === 0 ? 'bg-yellow-100 text-yellow-600' : 
                      index === 1 ? 'bg-gray-200 text-gray-600' : 
                      index === 2 ? 'bg-orange-100 text-orange-600' : 
                      'bg-gray-100 text-gray-500'}`}>
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                  </div>
                  <div>
                    <p className={`font-bold text-lg ${isCurrentUser ? 'text-green-700' : 'text-gray-800'}`}>
                      {user.name} {isCurrentUser && <span className="text-xs ml-2 bg-green-200 text-green-800 px-2 py-0.5 rounded-full">You</span>}
                    </p>
                    {index === 0 && <p className="text-xs text-yellow-600 font-medium uppercase tracking-wider">Top Recycler</p>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">{user.points}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Points</p>
                </div>
              </li>
            );
          })}
          {users.length === 0 && (
            <li className="p-8 text-center text-gray-500">No users on the leaderboard yet. Be the first!</li>
          )}
        </ul>
      </div>
    </div>
  );
}
