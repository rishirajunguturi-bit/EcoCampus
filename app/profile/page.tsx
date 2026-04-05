'use client';

import { useState, useEffect } from 'react';
import { Mail, MapPin, GraduationCap, Shield, Trophy, Medal, Edit2, Save, X, Award, User as UserIcon } from 'lucide-react';
import { generateLeaderboardData, User as UserType } from '@/lib/userData';
import BadgeSystem from '@/components/BadgeSystem';
import ActivityHistory from '@/components/ActivityHistory';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [user, setUser] = useState<UserType | null>(null);
  const [rank, setRank] = useState<number>(0);
  
  const [formData, setFormData] = useState({
    name: '',
    college: '',
    email: '',
    location: '',
  });

  useEffect(() => {
    const currentUserName = localStorage.getItem('eco_user') || 'User';
    const users = generateLeaderboardData(currentUserName);
    const currentUserIndex = users.findIndex(u => u.name === currentUserName);
    const currentUser = currentUserIndex !== -1 ? users[currentUserIndex] : users[0];
    
    setUser(currentUser);
    setRank(currentUserIndex !== -1 ? currentUserIndex + 1 : 1);
    
    setFormData({
      name: currentUser.name,
      college: currentUser.college || '',
      email: currentUser.email || '',
      location: currentUser.location || '',
    });
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      setUser({
        ...user,
        name: formData.name,
        college: formData.college,
        email: formData.email,
        location: formData.location,
      });
      
      // Update local storage if name changed
      if (formData.name !== user.name) {
        localStorage.setItem('eco_user', formData.name);
      }
    }
    setIsEditing(false);
    setSuccessMsg('Profile updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const cancelEdit = () => {
    if (user) {
      setFormData({
        name: user.name,
        college: user.college || '',
        email: user.email || '',
        location: user.location || '',
      });
    }
    setIsEditing(false);
  };

  if (!user) {
    return <div className="min-h-[60vh] flex items-center justify-center">Loading profile...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {successMsg && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-2 shadow-sm transition-all animate-in fade-in slide-in-from-top-4">
          <Award className="h-5 w-5" />
          <p className="font-medium">{successMsg}</p>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
        {/* Header Background */}
        <div className="h-32 bg-gradient-to-r from-green-400 to-green-600"></div>
        
        <div className="px-8 pb-8">
          {/* Avatar & Top Info */}
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 bg-white rounded-full p-1 shadow-md">
                <div className="w-full h-full bg-green-100 rounded-full flex items-center justify-center text-green-600 text-3xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="pb-2">
                <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
                <p className="text-gray-500 font-medium flex items-center gap-1">
                  <Shield className="w-4 h-4" /> {user.role}
                </p>
              </div>
            </div>
            
            {!isEditing && (
              <button 
                onClick={() => setIsEditing(true)}
                className="mb-2 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl transition-colors font-medium text-sm"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </button>
            )}
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-green-50 rounded-2xl p-5 flex items-center gap-4 border border-green-100">
              <div className="bg-green-200 p-3 rounded-full text-green-700">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-green-800 font-medium">Total Points</p>
                <p className="text-2xl font-bold text-green-700">{user.points}</p>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-2xl p-5 flex items-center gap-4 border border-yellow-100">
              <div className="bg-yellow-200 p-3 rounded-full text-yellow-700">
                <Medal className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-yellow-800 font-medium">Leaderboard Rank</p>
                <p className="text-2xl font-bold text-yellow-700">#{rank}</p>
              </div>
            </div>
          </div>

          {/* Details / Edit Form */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 transition-all duration-300">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-gray-500" />
              {isEditing ? 'Edit Details' : 'Profile Details'}
            </h2>

            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-4 animate-in fade-in duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">College Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.college}
                      onChange={(e) => setFormData({...formData, college: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input 
                      type="text" 
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end gap-3 pt-4 mt-4 border-t border-gray-200">
                  <button 
                    type="button"
                    onClick={cancelEdit}
                    className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium transition-colors flex items-center gap-2"
                  >
                    <X className="w-4 h-4" /> Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-xl font-medium transition-colors flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-gray-200 p-2 rounded-xl text-gray-600">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Email Address</p>
                    <p className="text-gray-800 font-medium">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-gray-200 p-2 rounded-xl text-gray-600">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">College Name</p>
                    <p className="text-gray-800 font-medium">{user.college}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-gray-200 p-2 rounded-xl text-gray-600">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Location</p>
                    <p className="text-gray-800 font-medium">{user.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-2 rounded-xl text-green-600">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Badges</p>
                    <span className="inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-bold mt-1 border border-green-200">
                      Recycling Champion 🌍
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Add-ons */}
      <div className="mt-8 space-y-8">
        <BadgeSystem points={user.points} />
        <ActivityHistory />
      </div>
    </div>
  );
}
