import { ArrowLeft, Shield, Lock, Eye, FileKey } from 'lucide-react';
import { useState } from 'react';

export default function PrivacyScreen({ onBack }: { onBack: () => void }) {
  const [doctorAccess, setDoctorAccess] = useState(true);
  const [familyAccess, setFamilyAccess] = useState(false);
  const [researchAccess, setResearchAccess] = useState(false);

  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Privacy & Sharing</h1>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-5 rounded-2xl flex items-start gap-4 border border-green-100 dark:border-green-800/50">
        <Shield className="w-8 h-8 text-green-600 dark:text-green-400 shrink-0" />
        <div>
          <h2 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Your data is encrypted</h2>
          <p className="text-[13px] text-slate-800 dark:text-slate-200">Health Synapse uses end-to-end encryption. Only you and those you explicitly authorize can access your health data.</p>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">Data Access</h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700 overflow-hidden">
          
          <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Primary Doctor</p>
                <p className="text-xs text-slate-500">Dr. Sarah Jenkins</p>
              </div>
            </div>
            <button 
              onClick={() => setDoctorAccess(!doctorAccess)}
              className={`w-12 h-7 rounded-full relative transition-colors ${doctorAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${doctorAccess ? 'right-1' : 'left-1'}`}></div>
            </button>
          </div>

          <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Family Members</p>
                <p className="text-xs text-slate-500">Emergency contacts</p>
              </div>
            </div>
            <button 
              onClick={() => setFamilyAccess(!familyAccess)}
              className={`w-12 h-7 rounded-full relative transition-colors ${familyAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${familyAccess ? 'right-1' : 'left-1'}`}></div>
            </button>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-400">
                <FileKey className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Research Studies</p>
                <p className="text-xs text-slate-500">Anonymized data</p>
              </div>
            </div>
            <button 
              onClick={() => setResearchAccess(!researchAccess)}
              className={`w-12 h-7 rounded-full relative transition-colors ${researchAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${researchAccess ? 'right-1' : 'left-1'}`}></div>
            </button>
          </div>

        </div>
      </div>

      <button className="w-full py-4 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors">
        Download My Data
      </button>
    </div>
  );
}
