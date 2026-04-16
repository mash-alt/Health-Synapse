import { motion } from 'motion/react';
import { Search, ChevronRight } from 'lucide-react';

export default function DoctorMessagesScreen() {
  const chats = [
    { id: 1, name: 'Sarah Jenkins', lastMessage: 'Thank you, I will schedule the telehealth appointment.', time: '10:42 AM', unread: 0 },
    { id: 2, name: 'Michael Chen', lastMessage: 'I missed my medication because I was traveling.', time: 'Yesterday', unread: 1 },
    { id: 3, name: 'Emma Thompson', lastMessage: 'The new breathing exercises are helping.', time: 'Mon', unread: 0 },
  ];

  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Messages</h1>
        <button className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-700">
          <Search className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        </button>
      </div>

      <div className="space-y-3">
        {chats.map((chat, i) => (
          <motion.div 
            key={chat.id}
            initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700 flex items-center gap-4 cursor-pointer"
          >
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-lg font-bold text-blue-600 dark:text-blue-400 shrink-0">
              {chat.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className={`font-bold text-sm truncate ${chat.unread > 0 ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>{chat.name}</h3>
                <span className={`text-[10px] ${chat.unread > 0 ? 'text-blue-500 font-bold' : 'text-slate-400'}`}>{chat.time}</span>
              </div>
              <p className={`text-[13px] truncate ${chat.unread > 0 ? 'text-slate-800 dark:text-slate-200 font-medium' : 'text-slate-500'}`}>
                {chat.lastMessage}
              </p>
            </div>
            {chat.unread > 0 ? (
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                {chat.unread}
              </div>
            ) : (
              <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
