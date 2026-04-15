import { ArrowLeft, Download, Share2, Calendar, Brain } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const weeklyData = [
  { name: 'Mon', steps: 4000, sleep: 7 },
  { name: 'Tue', steps: 6000, sleep: 6.5 },
  { name: 'Wed', steps: 8000, sleep: 8 },
  { name: 'Thu', steps: 5000, sleep: 6 },
  { name: 'Fri', steps: 9000, sleep: 7.5 },
  { name: 'Sat', steps: 11000, sleep: 9 },
  { name: 'Sun', steps: 7000, sleep: 8 },
];

export default function ReportScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Health Report</h1>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-4 bg-white dark:bg-slate-800 w-fit px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-medium">
        <Calendar className="w-4 h-4" />
        Oct 12 - Oct 18, 2023
      </div>

      {/* AI Summary */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50 rounded-2xl p-5">
        <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold mb-3">
          <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          AI Executive Summary
        </div>
        <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
          Overall health metrics are stable. Activity levels peaked on the weekend, correlating with improved sleep quality. Blood pressure readings remain within normal ranges. Suggest maintaining current hydration levels.
        </p>
      </div>

      {/* Charts */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
        <h3 className="font-bold text-slate-900 dark:text-white mb-4">Activity vs Sleep</h3>
        <div className="h-48 w-full min-h-[192px]">
          <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
            <BarChart data={weeklyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis yAxisId="left" orientation="left" stroke="#f97316" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <YAxis yAxisId="right" orientation="right" stroke="#6366f1" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar yAxisId="left" dataKey="steps" fill="#f97316" radius={[4, 4, 0, 0]} barSize={8} />
              <Bar yAxisId="right" dataKey="sleep" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-4 text-xs font-medium">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <div className="w-2 h-2 rounded-full bg-orange-500"></div> Steps
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Sleep (hrs)
          </div>
        </div>
      </div>

      {/* Doctor Notes */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
        <h3 className="font-bold text-slate-900 dark:text-white mb-2">For Your Doctor</h3>
        <ul className="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-2">
          <li>Experiencing mild headaches on days with &lt; 6hrs sleep.</li>
          <li>Resting heart rate average: 68 bpm.</li>
          <li>Medication adherence: 92% this week.</li>
        </ul>
      </div>
    </div>
  );
}
