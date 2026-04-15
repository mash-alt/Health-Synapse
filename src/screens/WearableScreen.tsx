import { ArrowLeft, Watch, Activity, Heart, Moon, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function WearableScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Devices</h1>
      </div>

      {/* Connected Device Card */}
      <div className="bg-slate-800 rounded-2xl p-6 text-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
        
        <div className="flex justify-between items-start mb-8 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-green-400 mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Connected</span>
            </div>
            <h2 className="text-2xl font-bold">Apple Watch S8</h2>
            <p className="text-slate-400 text-sm">Last synced: 2 mins ago</p>
          </div>
          <Watch className="w-12 h-12 text-slate-300 opacity-50" />
        </div>

        <div className="grid grid-cols-3 gap-4 relative z-10">
          <div className="bg-white/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10">
            <Heart className="w-5 h-5 text-red-400 mb-2" />
            <div className="text-xl font-bold">72</div>
            <div className="text-[10px] text-slate-400 uppercase">BPM</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10">
            <Activity className="w-5 h-5 text-orange-400 mb-2" />
            <div className="text-xl font-bold">6.2k</div>
            <div className="text-[10px] text-slate-400 uppercase">Steps</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10">
            <Moon className="w-5 h-5 text-indigo-400 mb-2" />
            <div className="text-xl font-bold">6.5</div>
            <div className="text-[10px] text-slate-400 uppercase">Hours</div>
          </div>
        </div>

        <button className="w-full mt-6 py-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl flex items-center justify-center gap-2 text-sm font-medium backdrop-blur-sm border border-white/10">
          <RefreshCw className="w-4 h-4" /> Sync Now
        </button>
      </div>

      {/* Available Devices */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Available Devices</h3>
        <div className="space-y-3">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center">
                <Watch className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Oura Ring Gen3</p>
                <p className="text-xs text-slate-500">Not connected</p>
              </div>
            </div>
            <button className="text-blue-600 dark:text-blue-400 text-sm font-semibold px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              Connect
            </button>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Fitbit Charge 5</p>
                <p className="text-xs text-slate-500">Not connected</p>
              </div>
            </div>
            <button className="text-blue-600 dark:text-blue-400 text-sm font-semibold px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              Connect
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
