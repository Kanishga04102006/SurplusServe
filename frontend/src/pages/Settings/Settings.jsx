import React from 'react';
import { User, Bell, Palette, Shield } from 'lucide-react';

export default function Settings() {
  return (
    <div className="p-8 animate-fade-in max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Account Settings</h1>
        <p className="text-sm text-dark-muted">Manage your profile, preferences, and system configuration.</p>
      </div>

      <div className="space-y-6">
        
        {/* Profile Settings */}
        <div className="glass-panel p-6 rounded-2xl border border-dark-border">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <User size={20} className="text-primary-500" /> Profile Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Organization Name</label>
              <input type="text" defaultValue="Hostel Block A Mess" className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2 px-4 text-white focus:outline-none focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Email Address</label>
              <input type="email" defaultValue="mess_a@univ.edu" className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2 px-4 text-dark-muted cursor-not-allowed" disabled />
            </div>
          </div>
          <button className="mt-4 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-xl text-sm font-medium smooth-transition">
            Save Changes
          </button>
        </div>

        {/* Notifications */}
        <div className="glass-panel p-6 rounded-2xl border border-dark-border">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Bell size={20} className="text-orange-500" /> Notification Preferences
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-xl border border-dark-border cursor-pointer">
              <div>
                <p className="text-sm font-medium text-white">Email Alerts</p>
                <p className="text-xs text-dark-muted">Receive daily summary of donations.</p>
              </div>
              <div className="w-10 h-5 bg-primary-500 rounded-full relative">
                <div className="absolute right-1 top-1 bg-white w-3 h-3 rounded-full"></div>
              </div>
            </label>
            <label className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-xl border border-dark-border cursor-pointer">
              <div>
                <p className="text-sm font-medium text-white">Critical Expiry Alerts</p>
                <p className="text-xs text-dark-muted">Get immediately notified if food is about to expire.</p>
              </div>
              <div className="w-10 h-5 bg-primary-500 rounded-full relative">
                <div className="absolute right-1 top-1 bg-white w-3 h-3 rounded-full"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Appearance */}
        <div className="glass-panel p-6 rounded-2xl border border-dark-border">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Palette size={20} className="text-purple-500" /> Appearance
          </h2>
          <div className="flex gap-4">
            <button className="flex-1 py-3 bg-dark-bg border-2 border-primary-500 rounded-xl text-white font-medium flex items-center justify-center gap-2">
              <div className="w-4 h-4 rounded-full bg-dark-card border border-dark-border"></div> Dark Mode
            </button>
            <button className="flex-1 py-3 bg-white/5 border border-dark-border rounded-xl text-dark-muted hover:text-white smooth-transition font-medium flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
              <div className="w-4 h-4 rounded-full bg-white border border-gray-300"></div> Light Mode (Coming Soon)
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
