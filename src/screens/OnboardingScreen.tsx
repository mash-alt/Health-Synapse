import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, ArrowRight, Brain, HeartPulse, User, Stethoscope } from 'lucide-react';

export default function OnboardingScreen({ onComplete }: { onComplete: (role: 'patient' | 'doctor') => void }) {
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  return (
    <div className="flex flex-col h-full px-6 py-12 justify-between bg-slate-50 dark:bg-slate-900">
      <div className="flex-1 flex flex-col items-center justify-center text-center mt-12">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-24 h-24 bg-white dark:bg-slate-800 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800 flex items-center justify-center mb-8 relative"
        >
          <Activity className="w-12 h-12 text-blue-500" strokeWidth={2.5} />
        </motion.div>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-slate-900 dark:text-white mb-4"
        >
          Health Synapse
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-slate-500 dark:text-slate-400 text-lg max-w-[280px]"
        >
          Your AI-powered companion for a healthier, balanced life.
        </motion.p>

        <div className="mt-10 space-y-6 w-full text-left">
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-50 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Smart Insights</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">AI analyzes your daily habits</p>
            </div>
          </motion.div>
          
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Holistic Tracking</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Monitor vitals, mood, and diet</p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="w-full mt-10 shrink-0"
      >
        <AnimatePresence mode="wait">
          {!showRoleSelection ? (
            <motion.div 
              key="buttons"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <button 
                onClick={() => setShowRoleSelection(true)}
                className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl font-semibold text-lg shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-all flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setShowRoleSelection(true)}
                className="w-full py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl font-semibold text-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
              >
                Log In
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="roles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-4 text-center">I am a...</h3>
              <button 
                onClick={() => onComplete('patient')}
                className="w-full p-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl font-semibold text-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
                  <User className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-slate-900 dark:text-white">Patient</div>
                  <div className="text-xs text-slate-500 font-normal">Track health & get insights</div>
                </div>
              </button>
              <button 
                onClick={() => onComplete('doctor')}
                className="w-full p-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl font-semibold text-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-500">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-slate-900 dark:text-white">Doctor</div>
                  <div className="text-xs text-slate-500 font-normal">Monitor patients & alerts</div>
                </div>
              </button>
              <button 
                onClick={() => setShowRoleSelection(false)}
                className="w-full py-2 text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                Back
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
