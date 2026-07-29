import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { AlertCircle, LayoutDashboard, Utensils, History, Users, Settings, LogOut, FileText, CalendarClock } from 'lucide-react';

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-dark-bg text-dark-text font-sans selection:bg-primary-500/30">
      {/* Sidebar */}
      <aside className="w-64 glass-panel border-r border-dark-border flex flex-col h-full sticky top-0 z-10">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-green-400 flex items-center justify-center shadow-lg shadow-primary-500/20 animate-fade-in">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight">Surplus<span className="text-primary-500">Logger</span></h1>
            </div>
          </div>
          
          <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-2">
            <div className="text-xs font-semibold text-dark-muted uppercase tracking-wider mb-2 px-3 mt-4">Overview</div>
            <NavItem to="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <NavItem to="/bulletin" icon={<AlertCircle size={18} />} label="Live Bulletin" />
            
            <div className="text-xs font-semibold text-dark-muted uppercase tracking-wider mb-2 px-3 mt-6">Management</div>
            <NavItem to="/donations" icon={<Utensils size={18} />} label="Manage Food" />
            <NavItem to="/tracker" icon={<CalendarClock size={18} />} label="Shelf-Life Tracker" />
            <NavItem to="/history" icon={<History size={18} />} label="History" />
            <NavItem to="/reports" icon={<FileText size={18} />} label="Reports" />
            
            <div className="text-xs font-semibold text-dark-muted uppercase tracking-wider mb-2 px-3 mt-6">Administration</div>
            <NavItem to="/network" icon={<Users size={18} />} label="NGO Network" />
            <NavItem to="/settings" icon={<Settings size={18} />} label="Settings" />
          </nav>
          
          <div className="p-4 border-t border-dark-border mt-auto">
            <Link to="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-dark-border/50 smooth-transition cursor-pointer text-sm font-medium text-dark-muted hover:text-red-400 group">
              <LogOut size={18} className="group-hover:scale-110 transition-transform" />
              <span>Sign Out</span>
            </Link>
          </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#0a0f1d] relative">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl smooth-transition group ${
        isActive 
        ? 'bg-primary-500/10 text-primary-500' 
        : 'hover:bg-dark-card hover:text-white text-dark-muted'
      }`}
    >
      <span className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
        {icon}
      </span>
      <span className="font-medium text-sm">{label}</span>
      {isActive && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
      )}
    </Link>
  );
}
