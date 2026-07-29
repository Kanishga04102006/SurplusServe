import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Utensils } from 'lucide-react';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// Auth Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

// Management Pages
import FoodDonations from './pages/Management/FoodDonations';
import Dashboard from './pages/Dashboard/Dashboard';
import LiveBulletin from './pages/Bulletin/LiveBulletin';
import ShelfLifeTracker from './pages/Tracker/ShelfLifeTracker';
import DonationHistory from './pages/History/DonationHistory';
import Reports from './pages/Reports/Reports';
import Network from './pages/Network/Network';
import Settings from './pages/Settings/Settings';

function App() {
  return (
    <Router>
       <Routes>
         {/* Auth Routes */}
         <Route element={<AuthLayout />}>
           <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />
         </Route>

         {/* Main App Routes */}
         <Route element={<MainLayout />}>
           <Route path="/" element={<Navigate to="/dashboard" replace />} />
           <Route path="/dashboard" element={<Dashboard />} />
           <Route path="/bulletin" element={<LiveBulletin />} />
           <Route path="/donations" element={<FoodDonations />} />
           <Route path="/tracker" element={<ShelfLifeTracker />} />
           <Route path="/history" element={<DonationHistory />} />
           <Route path="/reports" element={<Reports />} />
           <Route path="/network" element={<Network />} />
           <Route path="/settings" element={<Settings />} />
         </Route>
       </Routes>
    </Router>
  );
}

function Placeholder({ title }) {
  return (
    <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-8 animate-fade-in text-center">
       <div className="w-24 h-24 mb-6 rounded-full bg-dark-card border border-dark-border flex items-center justify-center shadow-[0_0_50px_-12px_rgba(34,197,94,0.15)] relative">
         <Utensils size={40} className="text-primary-500 opacity-80" />
         <div className="absolute inset-0 rounded-full border-2 border-primary-500/20 animate-beacon"></div>
       </div>
       <h2 className="text-3xl font-bold mb-3">{title}</h2>
       <p className="text-dark-muted max-w-md leading-relaxed">This module is under construction. The sleek, dark-themed UI components for this section will be assembled shortly.</p>
    </div>
  )
}

export default App;
