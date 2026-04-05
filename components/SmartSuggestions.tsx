'use client';
import { Lightbulb, CheckCircle2 } from 'lucide-react';

export default function SmartSuggestions() {
  const tips = [
    "Reduce plastic usage by carrying a reusable water bottle.",
    "Rinse containers before recycling to prevent contamination.",
    "Use both sides of paper to reduce paper waste.",
    "E-waste contains hazardous materials, always use designated bins."
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-transform hover:scale-[1.02]">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-6 h-6 text-yellow-500" />
        <h2 className="text-xl font-bold text-gray-800">Smart Suggestions</h2>
      </div>
      <ul className="space-y-3">
        {tips.map((tip, index) => (
          <li key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <span className="text-gray-700 text-sm font-medium">{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
