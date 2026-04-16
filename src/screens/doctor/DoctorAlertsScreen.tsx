import { motion } from 'motion/react';
import { AlertTriangle, Clock, Activity, Pill } from 'lucide-react';

export default function DoctorAlertsScreen() {
  const alerts = [
    { id: 1, patient: 'Sarah Jenkins', type: 'Vitals', message: 'Heart rate spiked to 115 bpm during rest.', time: '10 mins ago', priority: 'high', icon: Activity },
    { id: 2, patient: 'Michael Chen', type: 'Medication', message: 'Missed morning Metformin dose.', time: '2 hours ago', priority: 'medium', icon: Pill },
    { id: 3, patient: 'Emma Thompson', type: 'Behavior', message: 'Reported high anxiety levels.', time: '5 hours ago', priority: 'low', icon: AlertTriangle },
  ];

  return (
    <div className="px-6 py-4 space-y-6">
      <h1 className="text-xl font-bold text-slate-900 dark:text-white">Active Alerts</h1>
      
      <div className="space-y-4">
        {alerts.map((alert, i) => {
          const Icon = alert.icon;
          const isHigh = alert.priority === 'high';
          const isMedium = alert.priority === 'medium';
          
          return (
            <motion.div 
              key={alert.id}
              initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
              className={`p-4 rounded-2xl border shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex gap-4 ${
                isHigh ? 'bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-800/50' : 
                isMedium ? 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-100 dark:border-yellow-800/50' : 
                'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                isHigh ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 
                isMedium ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' : 
                'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`font-bold text-sm ${isHigh ? 'text-red-900 dark:text-red-100' : isMedium ? 'text-yellow-900 dark:text-yellow-100' : 'text-slate-900 dark:text-white'}`}>
                    {alert.patient}
                  </h3>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {alert.time}</span>
                </div>
                <p className={`text-[13px] ${isHigh ? 'text-red-800 dark:text-red-200' : isMedium ? 'text-yellow-800 dark:text-yellow-200' : 'text-slate-700 dark:text-slate-300'}`}>
                  {alert.message}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
