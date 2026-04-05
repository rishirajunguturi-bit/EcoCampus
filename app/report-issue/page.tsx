'use client';
import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function ReportIssue() {
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setLocation('');
    setDescription('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
        <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
          <div className="bg-red-100 p-4 rounded-2xl">
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Report an Issue</h1>
            <p className="text-gray-500 mt-1">Help us keep the campus clean by reporting overflowing or damaged bins.</p>
          </div>
        </div>

        {submitted && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 text-sm font-medium border border-green-200 shadow-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
            <CheckCircle2 className="w-5 h-5" />
            Issue reported successfully! Thank you for your help.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Library Area Bin"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issue Description</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. The plastic bin is overflowing."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-4 px-4 rounded-xl hover:bg-red-700 transition-colors font-bold text-lg shadow-md shadow-red-600/20 mt-4"
          >
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}
