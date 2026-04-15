import { motion } from 'motion/react';
import { Camera, Zap, AlertTriangle, CheckCircle2, X, Brain } from 'lucide-react';
import { useState } from 'react';

export default function FoodScreen({ onBack }: { onBack: () => void }) {
  const [scanned, setScanned] = useState(false);

  return (
    <div className="h-full flex flex-col w-full bg-black">
      {/* Camera Viewfinder */}
      <div className="flex-1 relative overflow-hidden">
        <img 
          src="https://picsum.photos/seed/healthyfood/800/800" 
          alt="Food" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        
        {/* UI Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 pt-10">
          <div className="flex justify-between items-center z-10 relative">
            <button 
              onClick={onBack}
              className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" /> Auto-detect
            </div>
          </div>

          {!scanned ? (
            <div className="flex flex-col items-center pb-20">
              <div className="w-64 h-64 border-2 border-white/50 rounded-2xl relative mb-8">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-400 rounded-tl-2xl"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-400 rounded-tr-2xl"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-400 rounded-bl-2xl"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-400 rounded-br-2xl"></div>
              </div>
              <button 
                onClick={() => setScanned(true)}
                className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full border-4 border-white flex items-center justify-center"
              >
                <div className="w-14 h-14 bg-white rounded-full"></div>
              </button>
              <p className="text-white mt-4 font-medium">Point at your meal</p>
            </div>
          ) : (
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 mb-20 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Avocado Toast & Egg</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Estimated 420 kcal</p>
                </div>
                <div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-2 rounded-xl">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl text-center">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">18g</div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Protein</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl text-center">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">32g</div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Carbs</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl text-center">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">24g</div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Fat</div>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-4 rounded-2xl flex gap-3 mb-6">
                <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <p className="text-[13px] text-slate-800 dark:text-slate-200">
                  Great choice! High in healthy fats and protein. This aligns well with your heart-health goals.
                </p>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setScanned(false)}
                  className="flex-1 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800"
                >
                  Retake
                </button>
                <button className="flex-1 py-3 rounded-xl font-semibold text-white bg-blue-500 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                  Log Meal
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
