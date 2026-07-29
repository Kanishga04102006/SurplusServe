import React from 'react';
import { AlertTriangle, Clock, RefreshCw } from 'lucide-react';

const trackedItems = [
  { id: 1, name: "Cooked Rice Batch B", location: "Hostel Mess C", expiryTime: "2026-07-29T20:00:00", status: "expiring" },
  { id: 2, name: "Mixed Veg Curry", location: "Hostel Mess A", expiryTime: "2026-07-29T22:30:00", status: "pickup_soon" },
  { id: 3, name: "Fresh Breads", location: "Canteen 1", expiryTime: "2026-07-30T10:00:00", status: "fresh" },
  { id: 4, name: "Boiled Eggs", location: "Sports Complex", expiryTime: "2026-07-29T18:00:00", status: "expired" },
];

export default function ShelfLifeTracker() {
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'fresh': return 'border-primary-500/50 bg-primary-500/10 text-primary-500';
      case 'pickup_soon': return 'border-orange-500/50 bg-orange-500/10 text-orange-500';
      case 'expiring': return 'border-red-500/50 bg-red-500/10 text-red-500';
      case 'expired': return 'border-dark-border bg-dark-bg text-dark-muted';
      default: return 'border-dark-border bg-dark-bg text-white';
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'fresh': return 'Fresh';
      case 'pickup_soon': return 'Pickup Soon';
      case 'expiring': return 'Expiring Critical';
      case 'expired': return 'Expired / Spoiled';
      default: return 'Unknown';
    }
  };

  return (
    <div className="p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Shelf-Life Tracker</h1>
          <p className="text-sm text-dark-muted">Monitor computed expiration thresholds for all active batches.</p>
        </div>
        <button className="flex items-center gap-2 text-sm text-primary-500 hover:text-white bg-primary-500/10 px-4 py-2 rounded-lg smooth-transition">
          <RefreshCw size={16} /> Sync Real-Time
        </button>
      </div>

      <div className="space-y-4">
        {trackedItems.map((item) => (
          <div key={item.id} className={`glass-panel p-5 rounded-2xl border-l-4 flex items-center justify-between ${
            item.status === 'expiring' ? 'border-l-red-500 shadow-[0_0_15px_rgba(239,68,68,0.15)]' :
            item.status === 'pickup_soon' ? 'border-l-orange-500' :
            item.status === 'fresh' ? 'border-l-primary-500' : 'border-l-dark-muted opacity-60'
          }`}>
            
            <div className="flex items-center gap-6">
               <div className={`w-14 h-14 rounded-full flex items-center justify-center border ${getStatusColor(item.status)}`}>
                 {item.status === 'expiring' ? (
                   <AlertTriangle size={24} className="animate-beacon" />
                 ) : (
                   <Clock size={24} />
                 )}
               </div>
               
               <div>
                 <div className="flex items-center gap-3 mb-1">
                   <h3 className="text-lg font-bold text-white">{item.name}</h3>
                   <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${getStatusColor(item.status)}`}>
                     {getStatusBadge(item.status)}
                   </span>
                 </div>
                 <p className="text-sm text-dark-muted">Location: {item.location}</p>
               </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-dark-muted mb-1 uppercase tracking-widest font-semibold">Expiry Threshold</p>
              <p className={`text-xl font-mono font-bold ${
                item.status === 'expiring' ? 'text-red-500 animate-pulse' :
                item.status === 'expired' ? 'text-dark-muted line-through' : 'text-white'
              }`}>
                {new Date(item.expiryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
