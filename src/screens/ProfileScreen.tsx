import { User, Settings, Shield, Bell, Moon, ChevronRight, LogOut } from 'lucide-react';

export default function ProfileScreen({ 
  onNavigate, 
  isDarkMode, 
  setIsDarkMode,
  userRole,
  setUserRole
}: { 
  onNavigate: (s: string) => void, 
  isDarkMode: boolean, 
  setIsDarkMode: (v: boolean) => void,
  userRole?: 'patient' | 'doctor',
  setUserRole?: (role: 'patient' | 'doctor') => void
}) {
  return (
    <div className="px-6 py-4 space-y-6">
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/50 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 text-2xl font-bold">
          A
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Alex Johnson</h1>
          <p className="text-slate-500 dark:text-slate-400">alex.j@example.com</p>
          <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-md text-xs font-medium">
            Premium Member
          </div>
        </div>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Account</h3>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50 overflow-hidden">
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors border-b border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-slate-700 dark:text-slate-200">Personal Info</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button 
              onClick={() => onNavigate('privacy')}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-slate-700 dark:text-slate-200">Privacy & Sharing</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Preferences</h3>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50 overflow-hidden">
            <div className="w-full flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-slate-700 dark:text-slate-200">Notifications</span>
              </div>
              <div className="w-10 h-6 bg-blue-500 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="w-full flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-slate-700 dark:text-slate-200">Dark Mode</span>
              </div>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`w-10 h-6 rounded-full relative transition-colors ${isDarkMode ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isDarkMode ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {setUserRole && (
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">App Mode</h3>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700/50 overflow-hidden">
              <div className="w-full flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-slate-700 dark:text-slate-200">Doctor Portal</span>
                </div>
                <button 
                  onClick={() => {
                    const newRole = userRole === 'doctor' ? 'patient' : 'doctor';
                    setUserRole(newRole);
                    onNavigate(newRole === 'doctor' ? 'doctor-dashboard' : 'dashboard');
                  }}
                  className={`w-10 h-6 rounded-full relative transition-colors ${userRole === 'doctor' ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${userRole === 'doctor' ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>
            </div>
          </div>
        )}

        <button className="w-full flex items-center justify-center gap-2 p-4 text-red-500 font-medium hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-colors mt-8">
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </div>
  );
}
