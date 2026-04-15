import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mic, Brain, Sparkles } from 'lucide-react';

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi Alex! I noticed your sleep was a bit short last night. How are you feeling today?", sender: 'ai' },
    { id: 2, text: "A bit tired, honestly. I have a headache.", sender: 'user' },
    { id: 3, text: "I'm sorry to hear that. Make sure to stay hydrated. Would you like me to suggest a quick 5-minute relaxation exercise to help with the headache?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: 'user' }]);
    setInput('');
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: "I've noted that. Let's keep an eye on it. Remember to take breaks from screens today.", 
        sender: 'ai' 
      }]);
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col w-full bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 dark:text-white">Health Companion</h1>
            <p className="text-[10px] text-green-600 dark:text-green-400 flex items-center gap-1 font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
            </p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
          <Sparkles className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl ${
              msg.sender === 'user' 
                ? 'bg-blue-500 text-white rounded-br-sm' 
                : 'bg-green-50 dark:bg-green-900/20 text-slate-800 dark:text-slate-200 rounded-bl-sm'
            }`}>
              <p className="text-[13px] leading-relaxed">{msg.text}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 sticky bottom-0 mt-auto">
        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-500 transition-colors">
            <Mic className="w-5 h-5" />
          </button>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your symptoms..."
            className="flex-1 bg-transparent border-none focus:outline-none text-slate-900 dark:text-white placeholder-slate-400 text-[13px]"
          />
          <button 
            onClick={handleSend}
            className="w-10 h-10 bg-blue-500 text-white rounded-xl flex items-center justify-center hover:bg-blue-600 transition-colors shadow-sm"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
