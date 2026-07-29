import React from 'react';
import { TrendingUp, Utensils, Truck, Heart, Clock, ArrowRight, Bell } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: "Total Donations", value: "1,248", icon: <Utensils size={24} />, trend: "+12%", color: "text-blue-500", bg: "bg-blue-500/20" },
    { label: "Available Food (kgs)", value: "45", icon: <Clock size={24} />, trend: "Urgent", color: "text-primary-500", bg: "bg-primary-500/20" },
    { label: "Pickups Today", value: "8", icon: <Truck size={24} />, trend: "2 pending", color: "text-orange-500", bg: "bg-orange-500/20" },
    { label: "People Fed", value: "5.2k", icon: <Heart size={24} />, trend: "+400 this week", color: "text-red-500", bg: "bg-red-500/20" },
  ];

  const activities = [
    { id: 1, title: "Hostel A Mess donated 15 kgs of Rice", time: "10 mins ago", type: "donation" },
    { id: 2, title: "Hope Foundation claimed 5 kgs of Dal", time: "25 mins ago", type: "claim" },
    { id: 3, title: "Pickup confirmed by Volunteer Rahul", time: "1 hour ago", type: "pickup" },
    { id: 4, title: "Canteen 2 added Bakery Items", time: "2 hours ago", type: "donation" },
  ];

  return (
    <div className="p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Dashboard Overview</h1>
          <p className="text-sm text-dark-muted">Welcome back. Here's what's happening today.</p>
        </div>
        <button className="relative p-2.5 bg-dark-card border border-dark-border rounded-xl text-dark-muted hover:text-white smooth-transition">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full animate-ping"></span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full"></span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl group hover:-translate-y-1 smooth-transition">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-xs font-medium text-dark-muted bg-dark-bg px-2 py-1 rounded-lg border border-dark-border">{stat.trend}</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-sm font-medium text-dark-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area Placeholder */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col min-h-[350px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-white">Impact Over Time</h2>
            <select className="bg-dark-bg border border-dark-border rounded-lg text-sm px-3 py-1.5 text-dark-muted focus:outline-none">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="flex-1 border border-dashed border-dark-border rounded-xl bg-dark-bg/50 flex items-center justify-center text-dark-muted">
            <div className="text-center">
              <TrendingUp size={32} className="mx-auto mb-2 opacity-50" />
              <p>Chart Data Visualization (View Reports tab)</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-lg font-bold text-white mb-6">Recent Activity</h2>
          <div className="space-y-6">
            {activities.map((act) => (
              <div key={act.id} className="flex gap-4 relative">
                <div className="w-px h-full bg-dark-border absolute left-[11px] top-6"></div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 shrink-0 ${
                  act.type === 'donation' ? 'bg-primary-500/20 text-primary-500' :
                  act.type === 'claim' ? 'bg-blue-500/20 text-blue-500' : 'bg-orange-500/20 text-orange-500'
                }`}>
                  <div className="w-2 h-2 rounded-full bg-current"></div>
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-1">{act.title}</p>
                  <p className="text-xs text-dark-muted">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 text-sm font-medium text-primary-500 hover:text-white bg-primary-500/10 hover:bg-primary-500 rounded-xl smooth-transition flex items-center justify-center gap-2">
            View All Activities <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
