'use client';
import { Award, Star, Shield, Zap } from 'lucide-react';

export default function BadgeSystem({ points = 0 }: { points: number }) {
  const badges = [
    { name: "Recycling Beginner", icon: Star, color: "text-blue-500", bg: "bg-blue-100", req: 0 },
    { name: "Eco Warrior", icon: Shield, color: "text-green-500", bg: "bg-green-100", req: 50 },
    { name: "Green Champion", icon: Award, color: "text-yellow-500", bg: "bg-yellow-100", req: 100 },
    { name: "Sustainability Master", icon: Zap, color: "text-purple-500", bg: "bg-purple-100", req: 150 },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Your Badges</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {badges.map((badge, index) => {
          const isUnlocked = points >= badge.req;
          const Icon = badge.icon;
          return (
            <div 
              key={index} 
              className={`flex flex-col items-center p-4 rounded-xl border text-center transition-all ${
                isUnlocked ? 'border-gray-200 bg-gray-50' : 'border-gray-100 bg-gray-50/50 opacity-50 grayscale'
              }`}
            >
              <div className={`p-3 rounded-full mb-3 ${isUnlocked ? badge.bg : 'bg-gray-200'}`}>
                <Icon className={`w-8 h-8 ${isUnlocked ? badge.color : 'text-gray-400'}`} />
              </div>
              <p className="text-sm font-bold text-gray-800 leading-tight">{badge.name}</p>
              <p className="text-xs text-gray-500 mt-1">{badge.req} pts</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
