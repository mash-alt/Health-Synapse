/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BottomNav from './components/BottomNav';
import OnboardingScreen from './screens/OnboardingScreen';
import DashboardScreen from './screens/DashboardScreen';
import ChatScreen from './screens/ChatScreen';
import FoodScreen from './screens/FoodScreen';
import TrackingScreen from './screens/TrackingScreen';
import ProfileScreen from './screens/ProfileScreen';
import WearableScreen from './screens/WearableScreen';
import ReportScreen from './screens/ReportScreen';
import PrivacyScreen from './screens/PrivacyScreen';

import DoctorBottomNav from './components/DoctorBottomNav';
import DoctorDashboardScreen from './screens/doctor/DoctorDashboardScreen';
import PatientDetailScreen from './screens/doctor/PatientDetailScreen';
import DoctorAlertsScreen from './screens/doctor/DoctorAlertsScreen';
import DoctorMessagesScreen from './screens/doctor/DoctorMessagesScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userRole, setUserRole] = useState<'patient' | 'doctor'>('patient');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderScreen = () => {
    if (userRole === 'doctor') {
      switch (currentScreen) {
        case 'doctor-dashboard': return <DoctorDashboardScreen onNavigate={setCurrentScreen} />;
        case 'patient-detail': return <PatientDetailScreen onBack={() => setCurrentScreen('doctor-dashboard')} />;
        case 'doctor-alerts': return <DoctorAlertsScreen />;
        case 'doctor-messages': return <DoctorMessagesScreen />;
        case 'profile': return <ProfileScreen onNavigate={setCurrentScreen} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} userRole={userRole} setUserRole={setUserRole} />;
        default: return <DoctorDashboardScreen onNavigate={setCurrentScreen} />;
      }
    }

    switch (currentScreen) {
      case 'onboarding': return <OnboardingScreen onComplete={(role) => {
        setUserRole(role);
        setCurrentScreen(role === 'doctor' ? 'doctor-dashboard' : 'dashboard');
      }} />;
      case 'dashboard': return <DashboardScreen onNavigate={setCurrentScreen} />;
      case 'chat': return <ChatScreen />;
      case 'food': return <FoodScreen onBack={() => setCurrentScreen('dashboard')} />;
      case 'tracking': return <TrackingScreen />;
      case 'profile': return <ProfileScreen onNavigate={setCurrentScreen} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} userRole={userRole} setUserRole={setUserRole} />;
      case 'wearable': return <WearableScreen onBack={() => setCurrentScreen('dashboard')} />;
      case 'report': return <ReportScreen onBack={() => setCurrentScreen('dashboard')} />;
      case 'privacy': return <PrivacyScreen onBack={() => setCurrentScreen('profile')} />;
      default: return <DashboardScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center p-4 sm:p-8 font-sans text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Mobile Device Mockup Container */}
      <div className="relative w-full max-w-[400px] h-[850px] max-h-[100dvh] bg-slate-50 dark:bg-slate-950 sm:rounded-[40px] sm:border-[8px] border-slate-800 dark:border-slate-800 overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.12)] flex flex-col transition-colors duration-300">
        
        {/* Status Bar Mockup */}
        <div className="h-7 w-full flex justify-between items-center px-6 pt-2 text-[11px] font-medium text-slate-900 dark:text-slate-100 z-50 bg-transparent absolute top-0 pointer-events-none">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-3 rounded-sm border border-current flex items-center justify-center">
              <div className="w-2.5 h-1.5 bg-current rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {/* Screen Content */}
        <div className={`flex-1 overflow-y-auto overflow-x-hidden relative scrollbar-hide ${currentScreen === 'onboarding' || currentScreen === 'food' ? 'pt-0 pb-0' : 'pt-8 pb-20'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="min-h-full h-full flex flex-col w-full"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        {currentScreen !== 'onboarding' && currentScreen !== 'food' && currentScreen !== 'patient-detail' && (
          userRole === 'doctor' 
            ? <DoctorBottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
            : <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
        )}
      </div>
    </div>
  );
}
