import { motion } from 'motion/react';
import { Bell, ChevronRight, Activity, Moon, Utensils, Smile, Watch, FileText } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const activityData = [
  { value: 40 }, { value: 30 }, { value: 60 }, { value: 50 }, { value: 80 }, { value: 65 }, { value: 90 }
];

export default function DashboardScreen({ onNavigate }: { onNavigate: (screen: string) => void }) {
  return (
    <div className="px-6 py-4 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Good Morning,</p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Alex</h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center relative">
          <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
        </button>
      </div>

      {/* AI Insight Card */}
      <motion.div 
        initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-100 dark:border-blue-800/50"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">AI Insight</span>
        </div>
        <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed mb-4">
          You've been more stressed this week. Consider a 10-minute meditation today.
        </p>
        <button 
          onClick={() => onNavigate('chat')}
          className="text-blue-600 dark:text-blue-400 text-sm font-semibold flex items-center gap-1 w-fit"
        >
          Chat with Synapse <ChevronRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Daily Summary Grid */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Daily Summary</h2>
        <div className="grid grid-cols-2 gap-4">
          {/* Steps */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center gap-2 text-orange-500 mb-2">
              <Activity className="w-5 h-5" />
              <span className="font-semibold text-sm">Steps</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">6,240</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Goal: 10k</div>
            <div className="h-10 mt-2 -mx-2 min-h-[40px]">
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <LineChart data={activityData}>
                  <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sleep */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center gap-2 text-indigo-500 mb-2">
              <Moon className="w-5 h-5" />
              <span className="font-semibold text-sm">Sleep</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">6h 45m</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Fair quality</div>
            <div className="mt-4 w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
              <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-3">
          <button onClick={() => onNavigate('food')} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center">
              <Utensils className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Log Food</span>
          </button>
          <button onClick={() => onNavigate('tracking')} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 rounded-2xl flex items-center justify-center">
              <Smile className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Log Mood</span>
          </button>
          <button onClick={() => onNavigate('wearable')} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center">
              <Watch className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Devices</span>
          </button>
          <button onClick={() => onNavigate('report')} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
