import { motion } from 'motion/react';
import { Brain, Search, Activity, Heart, Moon, ChevronRight } from 'lucide-react';

export default function DoctorDashboardScreen({ onNavigate }: { onNavigate: (screen: string) => void }) {
  const patients = [
    { id: 1, name: 'Sarah Jenkins', age: 34, condition: 'Hypertension', status: 'critical', hr: '115 bpm', activity: 'Low', sleep: 'Poor' },
    { id: 2, name: 'Michael Chen', age: 45, condition: 'Type 2 Diabetes', status: 'warning', hr: '82 bpm', activity: 'Moderate', sleep: 'Fair' },
    { id: 3, name: 'Emma Thompson', age: 28, condition: 'Anxiety', status: 'stable', hr: '72 bpm', activity: 'High', sleep: 'Good' },
  ];

  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Patients</h1>
        <button className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-700">
          <Search className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        </button>
      </div>

      {/* AI Summary */}
      <motion.div 
        initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-100 dark:border-blue-800/50"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">AI Population Insight</span>
        </div>
        <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
          Patient population shows a 15% increase in stress markers this week. 1 patient requires immediate attention for irregular sleep and elevated heart rates.
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        {['All', 'Critical', 'Warning', 'Stable'].map((filter, i) => (
          <button key={filter} className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${i === 0 ? 'bg-slate-800 text-white dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}`}>
            {filter}
          </button>
        ))}
      </div>

      {/* Patient List */}
      <div className="space-y-4">
        {patients.map((patient, i) => (
          <motion.div 
            key={patient.id}
            initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
            onClick={() => onNavigate('patient-detail')}
            className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700 cursor-pointer hover:border-blue-300 transition-colors"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-lg font-bold text-slate-600 dark:text-slate-300">
                    {patient.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-slate-800 ${
                    patient.status === 'critical' ? 'bg-red-500' : patient.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}></div>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{patient.name}</h3>
                  <p className="text-xs text-slate-500">{patient.age} yrs • {patient.condition}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
            
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-50 dark:border-slate-700/50">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-slate-400 mb-1">
                  <Heart className="w-3 h-3" /> <span className="text-[10px] uppercase font-semibold">HR</span>
                </div>
                <p className={`text-xs font-bold ${patient.status === 'critical' ? 'text-red-500' : 'text-slate-700 dark:text-slate-300'}`}>{patient.hr}</p>
              </div>
              <div className="text-center border-x border-slate-50 dark:border-slate-700/50">
                <div className="flex items-center justify-center gap-1 text-slate-400 mb-1">
                  <Activity className="w-3 h-3" /> <span className="text-[10px] uppercase font-semibold">Activity</span>
                </div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{patient.activity}</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-slate-400 mb-1">
                  <Moon className="w-3 h-3" /> <span className="text-[10px] uppercase font-semibold">Sleep</span>
                </div>
                <p className={`text-xs font-bold ${patient.status === 'critical' ? 'text-red-500' : 'text-slate-700 dark:text-slate-300'}`}>{patient.sleep}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
