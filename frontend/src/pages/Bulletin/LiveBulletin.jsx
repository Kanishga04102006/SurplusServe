import React, { useState } from 'react';
import { Search, Filter, Clock, MapPin, CheckCircle2 } from 'lucide-react';

const bulletinData = [
  { id: 1, name: "Fresh Rotis & Mixed Veg", donor: "Hostel Block A", category: "Cooked Meal", quantity: "20 kgs", timeRemaining: "2h 15m", status: "urgent" },
  { id: 2, name: "Assorted Sandwiches", donor: "Campus Cafe", category: "Snacks", quantity: "50 pieces", timeRemaining: "4h 30m", status: "normal" },
  { id: 3, name: "Boiled Rice & Dal", donor: "Mega Mess", category: "Cooked Meal", quantity: "40 kgs", timeRemaining: "45m", status: "critical" },
];

export default function LiveBulletin() {
  const [items, setItems] = useState(bulletinData);

  const handleClaim = (id) => {
    if(window.confirm("Confirm you want to claim this food batch for pickup?")) {
      setItems(items.filter(item => item.id !== id));
      alert("Batch claimed successfully! Check Pickup Management.");
    }
  };

  return (
    <div className="p-8 animate-fade-in h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Live Food Bulletin</h1>
          <p className="text-sm text-dark-muted">Real-time feed of surplus food awaiting pickup.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-muted" />
            <input 
              type="text" 
              placeholder="Search food or donor..." 
              className="w-full bg-dark-card border border-dark-border rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-xl text-dark-muted hover:text-white smooth-transition flex items-center gap-2">
            <Filter size={18} />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </div>
      </div>

      {/* Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="glass-panel p-1 rounded-2xl relative overflow-hidden group">
            {/* Status Top Bar */}
            <div className={`h-1.5 w-full rounded-t-xl absolute top-0 left-0 ${
              item.status === 'critical' ? 'bg-red-500 animate-pulse' : 
              item.status === 'urgent' ? 'bg-orange-500' : 'bg-primary-500'
            }`}></div>
            
            <div className="p-5 mt-1">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-dark-bg border border-dark-border text-dark-muted uppercase tracking-wider">
                  {item.category}
                </span>
                
                {/* Critical Flashing Beacon */}
                {item.status === 'critical' && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-500 bg-red-500/10 px-2 py-1 rounded-md">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-beacon"></div>
                    EXPIRING SOON
                  </div>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
              <div className="flex items-center gap-1.5 text-sm text-dark-muted mb-4">
                <MapPin size={14} /> {item.donor}
              </div>

              <div className="flex justify-between items-center p-3 bg-dark-bg/50 rounded-xl border border-dark-border mb-5">
                 <div className="text-center flex-1 border-r border-dark-border">
                   <p className="text-xs text-dark-muted mb-1">Quantity</p>
                   <p className="font-bold text-white">{item.quantity}</p>
                 </div>
                 <div className="text-center flex-1">
                   <p className="text-xs text-dark-muted mb-1 flex justify-center items-center gap-1"><Clock size={12}/> Time Left</p>
                   <p className={`font-bold ${item.status === 'critical' ? 'text-red-400' : item.status === 'urgent' ? 'text-orange-400' : 'text-primary-400'}`}>
                     {item.timeRemaining}
                   </p>
                 </div>
              </div>

              <button 
                onClick={() => handleClaim(item.id)}
                className="w-full py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-medium rounded-xl shadow-lg shadow-primary-500/20 smooth-transition flex items-center justify-center gap-2 group-hover:scale-[1.02]"
              >
                <CheckCircle2 size={18} />
                Claim for Pickup
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="col-span-full py-20 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-dark-card border border-dark-border flex items-center justify-center mb-4">
              <CheckCircle2 size={32} className="text-primary-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">All Clear!</h3>
            <p className="text-dark-muted">No surplus food available at the moment. Excellent!</p>
          </div>
        )}
      </div>
    </div>
  );
}
