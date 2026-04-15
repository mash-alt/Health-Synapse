import { Home, MessageCircle, Camera, Activity, User } from 'lucide-react';

interface BottomNavProps {
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
}

export default function BottomNav({ currentScreen, setCurrentScreen }: BottomNavProps) {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'chat', icon: MessageCircle, label: 'AI Chat' },
    { id: 'food', icon: Camera, label: 'Food' },
    { id: 'tracking', icon: Activity, label: 'Track' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-6 pt-3 px-6 flex justify-between items-center z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setCurrentScreen(item.id)}
            className={`flex flex-col items-center p-1 rounded-xl transition-all duration-300 ${
              isActive 
                ? 'text-blue-500 dark:text-blue-400 font-semibold' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Icon className="w-6 h-6 mb-1" strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
