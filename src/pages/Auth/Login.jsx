import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="glass-panel p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-primary-400"></div>
      
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Welcome back</h2>
        <p className="text-sm text-dark-muted">Sign in to your account to continue</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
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

        <div>
          <div className="flex justify-between items-center mb-1.5 ml-1 mr-1">
            <label className="block text-sm font-medium text-dark-muted">Password</label>
            <Link to="/login" className="text-xs font-medium text-primary-500 hover:text-primary-400 smooth-transition">Forgot password?</Link>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-dark-muted">
              <Lock size={18} />
            </div>
            <input 
              type={showPassword ? "text" : "password"} 
              required
              className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 pl-10 pr-10 text-white placeholder-dark-muted/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 smooth-transition"
              placeholder="••••••••"
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-dark-muted hover:text-white smooth-transition"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full mt-2 bg-primary-600 hover:bg-primary-500 text-white font-medium py-2.5 rounded-xl shadow-lg shadow-primary-500/25 smooth-transition flex items-center justify-center gap-2 group"
        >
          Sign In
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-dark-muted">
        Don't have an account?{' '}
        <Link to="/register" className="font-medium text-primary-500 hover:text-primary-400 smooth-transition">Create an account</Link>
      </div>
    </div>
  );
}
