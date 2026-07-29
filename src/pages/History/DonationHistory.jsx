import React from 'react';
import { Download, Search, CheckCircle2 } from 'lucide-react';

export default function DonationHistory() {
  const historyData = [
    { id: "DON-102", date: "29 Jul 2026", item: "Rice & Curry", donor: "Block A Mess", receiver: "Hope Foundation", qty: "15 kg", status: "Delivered" },
    { id: "DON-101", date: "28 Jul 2026", item: "Bakery Surplus", donor: "Campus Cafe", receiver: "Sewa NGO", qty: "20 items", status: "Delivered" },
    { id: "DON-100", date: "28 Jul 2026", item: "Fresh Veggies", donor: "Mess C", receiver: "None", qty: "5 kg", status: "Spoiled" },
    { id: "DON-099", date: "27 Jul 2026", item: "Catered Buffet", donor: "Event Hall", receiver: "Hope Foundation", qty: "40 kg", status: "Delivered" },
  ];

  return (
    <div className="p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Donation History</h1>
          <p className="text-sm text-dark-muted">Log of all past donations, claims, and deliveries.</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-dark-text hover:text-white bg-dark-card border border-dark-border px-4 py-2 rounded-lg smooth-transition">
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden border border-dark-border">
        {/* Toolbar */}
        <div className="p-4 border-b border-dark-border flex justify-between items-center bg-dark-bg/50">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-muted" />
            <input 
              type="text" 
              placeholder="Search by ID or Donor..." 
              className="bg-dark-card border border-dark-border rounded-lg py-1.5 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-primary-500 w-64"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-dark-muted">
            <thead className="bg-dark-bg/80 text-xs uppercase tracking-wider text-dark-muted font-semibold border-b border-dark-border">
              <tr>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Food Item</th>
                <th className="px-6 py-4">Source</th>
                <th className="px-6 py-4">Receiver</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {historyData.map((row) => (
                <tr key={row.id} className="hover:bg-dark-card/50 smooth-transition">
                  <td className="px-6 py-4 font-medium text-white">{row.id}</td>
                  <td className="px-6 py-4">{row.date}</td>
                  <td className="px-6 py-4">{row.item}</td>
                  <td className="px-6 py-4">{row.donor}</td>
                  <td className="px-6 py-4">{row.receiver}</td>
                  <td className="px-6 py-4 font-medium">{row.qty}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold ${
                      row.status === 'Delivered' ? 'bg-primary-500/10 text-primary-500 border border-primary-500/20' : 
                      'bg-red-500/10 text-red-500 border border-red-500/20'
                    }`}>
                      {row.status === 'Delivered' && <CheckCircle2 size={12} />}
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
