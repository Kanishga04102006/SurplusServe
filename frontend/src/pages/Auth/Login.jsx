import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, getDashboardPath } from '../../context/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    const loggedInUser = await login(email, password);
    setIsLoading(false);

    if (loggedInUser) {
      // Redirect to the correct dashboard based on role
      navigate(getDashboardPath(loggedInUser.role), { replace: true });
    }
    // If login failed, AuthContext already showed the toast error — do nothing here
  };

  return (
    <div className="auth-page">
      <div className="auth-page__brand hide-mobile">
        <div className="auth-page__brand-content">
          <div className="sidebar__logo-icon" style={{ width: 64, height: 64, fontSize: 32, marginBottom: 24 }}>S</div>
          <h1 className="text-hero text-inverse">Welcome Back.</h1>
          <p className="text-heading text-inverse" style={{ opacity: 0.8, marginTop: 16 }}>
            Together we can eliminate food waste and support our community.
          </p>
        </div>
      </div>

      <div className="auth-page__form-container">
        <div className="auth-form-wrapper animate-slide-up">
          <div className="hide-desktop" style={{ marginBottom: 32, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="sidebar__logo-icon">S</div>
            <span className="sidebar__logo-text">SurplusServe</span>
          </div>

          <h2 className="auth-title">Log in to your account</h2>
          <p className="auth-subtitle">Enter your credentials to access your dashboard.</p>

          <form onSubmit={handleSubmit} className="auth-form">
            <Input
              type="email"
              label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<FiMail />}
              required
              autoComplete="email"
            />

            <div style={{ position: 'relative' }}>
              <Input
                type={showPassword ? 'text' : 'password'}
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<FiLock />}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="btn-icon btn-ghost password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>

            <div className="auth-options">
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <span className="text-meta text-secondary">Remember me</span>
              </label>
            </div>

            <Button type="submit" size="lg" isLoading={isLoading} style={{ width: '100%' }}>
              Sign In
            </Button>
          </form>

          <div className="auth-footer">
            <span className="text-secondary">Don't have an account? </span>
            <Link to="/register" className="text-primary font-medium hover-underline">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
