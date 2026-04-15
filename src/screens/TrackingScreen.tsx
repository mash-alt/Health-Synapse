import { useState } from 'react';
import { motion } from 'motion/react';
import { Pill, Droplets, Smile, Frown, Meh, Activity } from 'lucide-react';

export default function TrackingScreen() {
  const [mood, setMood] = useState<string | null>(null);
  const [water, setWater] = useState(3);

  return (
    <div className="px-6 py-4 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Daily Tracking</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Log your health metrics for today</p>
      </div>

      {/* Mood Tracking */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">How are you feeling?</h2>
        <div className="flex justify-between">
          {[
            { id: 'sad', icon: Frown, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
            { id: 'meh', icon: Meh, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
            { id: 'good', icon: Smile, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
            { id: 'great', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          ].map((m) => {
            const Icon = m.icon;
            const isSelected = mood === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMood(m.id)}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
                  isSelected ? `${m.bg} ring-2 ring-current ${m.color}` : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-8 h-8" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Water Intake */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-slate-900 dark:text-white">Water Intake</h2>
          <span className="text-sm font-medium text-blue-500">{water} / 8 glasses</span>
        </div>
        <div className="flex justify-between gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((glass) => (
            <button
              key={glass}
              onClick={() => setWater(glass)}
              className={`flex-1 aspect-square rounded-xl flex items-center justify-center transition-all ${
                glass <= water 
                  ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-300 dark:text-slate-500'
              }`}
            >
              <Droplets className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Medication */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Medication</h2>
        <div className="space-y-3">
          {[
            { name: 'Vitamin D3', time: '8:00 AM', taken: true },
            { name: 'Omega 3', time: '1:00 PM', taken: false },
            { name: 'Magnesium', time: '9:00 PM', taken: false },
          ].map((med, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-2xl border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${med.taken ? 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'}`}>
                  <Pill className="w-5 h-5" />
                </div>
                <div>
                  <p className={`font-medium ${med.taken ? 'text-slate-900 dark:text-white line-through opacity-50' : 'text-slate-900 dark:text-white'}`}>{med.name}</p>
                  <p className="text-xs text-slate-500">{med.time}</p>
                </div>
              </div>
              <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${med.taken ? 'bg-green-500 border-green-500' : 'border-slate-300 dark:border-slate-600'}`}>
                {med.taken && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
