import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Building, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Register() {
  const [role, setRole] = useState('donor'); // 'donor' or 'ngo'
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="glass-panel p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-primary-400"></div>
      
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Create an account</h2>
        <p className="text-sm text-dark-muted">Join the network to minimize food waste</p>
      </div>

      {/* Role Selection */}
      <div className="flex gap-3 mb-6 p-1 bg-dark-bg/50 rounded-xl border border-dark-border/50">
        <button 
          type="button"
          onClick={() => setRole('donor')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium smooth-transition ${
            role === 'donor' 
            ? 'bg-dark-card text-white shadow-sm border border-dark-border' 
            : 'text-dark-muted hover:text-white'
          }`}
        >
          <Building size={16} />
          Donor (Food Add)
        </button>
        <button 
          type="button"
          onClick={() => setRole('ngo')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium smooth-transition ${
            role === 'ngo' 
            ? 'bg-dark-card text-white shadow-sm border border-dark-border' 
            : 'text-dark-muted hover:text-white'
          }`}
        >
          <User size={16} />
          NGO Partner
        </button>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        
        {/* Name Fields based on Role */}
        <div>
          <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">
            {role === 'donor' ? 'Hostel / Canteen Name' : 'NGO Organization Name'}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-dark-muted">
              {role === 'donor' ? <Building size={18} /> : <User size={18} />}
            </div>
            <input 
              type="text" 
              required
              className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-dark-muted/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 smooth-transition"
              placeholder={role === 'donor' ? "e.g., Hostel Block A Mess" : "e.g., Hope Foundation"}
            />
          </div>
        </div>

        {/* Common Fields */}
        <div>
          <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-dark-muted">
              <Mail size={18} />
            </div>
            <input 
              type="email" 
              required
              className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-dark-muted/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 smooth-transition"
              placeholder="name@example.com"
            />
          </div>
        </div>

        {/* Specific Identifiers */}
        {role === 'ngo' && (
           <div>
             <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Registration ID / Darpan ID</label>
             <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-dark-muted">
                 <CheckCircle2 size={18} />
               </div>
               <input 
                 type="text" 
                 required
                 className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-dark-muted/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 smooth-transition"
                 placeholder="NGO Registration Number"
               />
             </div>
           </div>
        )}

        <div>
          <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-dark-muted">
              <Lock size={18} />
            </div>
            <input 
              type="password" 
              required
              className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-dark-muted/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 smooth-transition"
              placeholder="Create a strong password"
            />
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full mt-4 bg-primary-600 hover:bg-primary-500 text-white font-medium py-2.5 rounded-xl shadow-lg shadow-primary-500/25 smooth-transition flex items-center justify-center gap-2 group"
        >
          Create Account
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-dark-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-primary-500 hover:text-primary-400 smooth-transition">Sign In</Link>
      </div>
    </div>
  );
}
