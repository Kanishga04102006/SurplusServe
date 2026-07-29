import React from 'react';
import { Outlet } from 'react-router-dom';
import { Utensils } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#0a0f1d] flex flex-col justify-center items-center p-4 relative overflow-hidden text-dark-text selection:bg-primary-500/30">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-500/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md animate-fade-in relative z-10">
        <div className="flex flex-col items-center mb-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-green-400 flex items-center justify-center shadow-lg shadow-primary-500/20 mb-4">
              <Utensils size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Surplus<span className="text-primary-500">Logger</span></h1>
            <p className="text-sm text-dark-muted mt-1 font-medium">Connect. Share. Minimize Waste.</p>
        </div>

        <Outlet />
      </div>
    </div>
  );
}
