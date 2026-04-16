import { motion } from 'motion/react';
import { ArrowLeft, Brain, Heart, MessageCircle, FileText, AlertTriangle, Camera } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const hrData = [
  { time: '8am', value: 72 }, { time: '10am', value: 85 }, { time: '12pm', value: 110 },
  { time: '2pm', value: 95 }, { time: '4pm', value: 115 }, { time: '6pm', value: 88 },
];

export default function PatientDetailScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full w-full bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-bold text-slate-900 dark:text-white">Sarah Jenkins</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">Critical Risk</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <MessageCircle className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Patient Info */}
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg">34 Years Old</span>
          <span className="px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg">Hypertension</span>
          <span className="px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg">Asthma</span>
        </div>

        {/* AI Clinical Summary */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-bold mb-3">
            <Brain className="w-5 h-5" />
            AI Clinical Summary
          </div>
          <p className="text-[13px] text-red-900 dark:text-red-200 leading-relaxed mb-3">
            Patient shows increased stress and irregular sleep this week. Heart rate spiked to 115 bpm during low-activity periods. High sodium intake detected in recent meals.
          </p>
          <div className="flex items-center gap-2 text-[11px] font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" /> Suggested Action: Schedule Telehealth
          </div>
        </div>

        {/* Wearable Analytics */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" /> Heart Rate Trends
            </h3>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-md">Today</span>
          </div>
          <div className="h-40 w-full min-h-[160px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <LineChart data={hrData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Food & Nutrition Analysis */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Camera className="w-4 h-4 text-blue-500" /> Recent Meal Log
          </h3>
          <div className="flex gap-4">
            <img src="https://picsum.photos/seed/burger/200/200" alt="Meal" className="w-20 h-20 rounded-xl object-cover" />
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Cheeseburger & Fries</h4>
              <p className="text-xs text-slate-500 mb-2">Logged at 1:30 PM</p>
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold uppercase rounded-md">
                <AlertTriangle className="w-3 h-3" /> High Sodium
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-6">
          <button className="py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold text-sm flex items-center justify-center gap-2">
            <FileText className="w-4 h-4" /> View Full Report
          </button>
          <button className="py-3 bg-blue-500 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
            <MessageCircle className="w-4 h-4" /> Message Patient
          </button>
        </div>
      </div>
    </div>
  );
}
