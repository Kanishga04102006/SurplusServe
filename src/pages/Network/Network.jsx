import React from 'react';
import { User, Building, MapPin, Phone, Mail } from 'lucide-react';

export default function Network() {
  const ngos = [
    { id: 1, name: "Hope Foundation", type: "Registered NGO", location: "City Center", contact: "+91 9876543210", active: true },
    { id: 2, name: "Sewa Network", type: "Student Vol. Group", location: "Campus South", contact: "+91 9123456780", active: true },
  ];

  const donors = [
    { id: 1, name: "Hostel Block A Mess", type: "Campus Mess", location: "North Campus", contact: "mess_a@univ.edu", active: true },
    { id: 2, name: "Campus Cafe", type: "Canteen", location: "Library Block", contact: "cafe@univ.edu", active: false },
  ];

  const renderCard = (entity, isNgo) => (
    <div key={entity.id} className="glass-panel p-6 rounded-2xl border border-dark-border group hover:border-primary-500/30 smooth-transition flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isNgo ? 'bg-blue-500/20 text-blue-500' : 'bg-green-500/20 text-green-500'}`}>
          {isNgo ? <User size={24} /> : <Building size={24} />}
        </div>
        <span className={`px-2.5 py-1 text-xs font-bold rounded-md ${entity.active ? 'bg-primary-500/10 text-primary-500 border border-primary-500/20' : 'bg-dark-bg text-dark-muted border border-dark-border'}`}>
          {entity.active ? 'Active' : 'Offline'}
        </span>
      </div>
      <h3 className="text-lg font-bold text-white mb-1">{entity.name}</h3>
      <p className="text-xs text-dark-muted uppercase tracking-wider font-semibold mb-4">{entity.type}</p>
      
      <div className="space-y-2 mt-auto">
        <div className="flex items-center gap-2 text-sm text-dark-muted">
          <MapPin size={16} className="text-dark-muted/70" /> {entity.location}
        </div>
        <div className="flex items-center gap-2 text-sm text-dark-muted">
          {isNgo ? <Phone size={16} className="text-dark-muted/70" /> : <Mail size={16} className="text-dark-muted/70" />} 
          {entity.contact}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Network Directory</h1>
        <p className="text-sm text-dark-muted">Manage participating NGOs, volunteer groups, and food donors.</p>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <User className="text-blue-500" /> Receiving Partners (NGOs)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {ngos.map(ngo => renderCard(ngo, true))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Building className="text-green-500" /> Food Generation Points (Donors)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {donors.map(donor => renderCard(donor, false))}
        </div>
      </div>
    </div>
  );
}
