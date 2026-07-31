import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, getDashboardPath } from '../../context/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { FiMail, FiLock, FiUser, FiBriefcase, FiMapPin, FiPhone, FiArrowRight, FiArrowLeft, FiHeart, FiBox } from 'react-icons/fi';
import './Auth.css';
import { toast } from 'react-toastify';

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', role: '', organization: '', address: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      toast.error('Please fill in all personal details');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.role) {
      toast.error('Please select a role (Food Provider or NGO)');
      return;
    }
    if (!formData.organization || !formData.address) {
      toast.error('Please complete all organization details');
      return;
    }

    setIsLoading(true);
    const newUser = await register(formData);
    setIsLoading(false);

    if (newUser) {
      // Redirect to the correct dashboard based on role
      navigate(getDashboardPath(newUser.role), { replace: true });
    }
    // If registration failed, AuthContext already showed the toast error
  };

  const getPasswordStrength = () => {
    const pw = formData.password;
    if (pw.length === 0) return 0;
    if (pw.length < 6) return 1;
    let strength = 1;
    if (pw.match(/[A-Z]/)) strength++;
    if (pw.match(/[0-9]/)) strength++;
    if (pw.match(/[^A-Za-z0-9]/)) strength++;
    return Math.min(strength, 4);
  };

  const strength = getPasswordStrength();
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['#D64545', '#F2A900', '#2E8B57', '#2E7D32'];

  return (
    <div className="auth-page">
      <div className="auth-page__brand hide-mobile">
        <div className="auth-page__brand-content">
          <div className="sidebar__logo-icon" style={{ width: 64, height: 64, fontSize: 32, marginBottom: 24 }}>S</div>
          <h1 className="text-hero text-inverse">Join the Movement.</h1>
          <p className="text-heading text-inverse" style={{ opacity: 0.8, marginTop: 16 }}>
            Redistribute surplus food efficiently and make a real impact on the environment and society.
          </p>
        </div>
      </div>

      <div className="auth-page__form-container">
        <div className="auth-form-wrapper animate-slide-right">
          <div className="hide-desktop" style={{ marginBottom: 32, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="sidebar__logo-icon">S</div>
            <span className="sidebar__logo-text">SurplusServe</span>
          </div>

          {/* Step indicator */}
          <div className="auth-steps">
            <div className={`auth-step ${step >= 1 ? 'active' : ''}`}>1</div>
            <div className={`auth-step-line ${step >= 2 ? 'active' : ''}`}></div>
            <div className={`auth-step ${step >= 2 ? 'active' : ''}`}>2</div>
          </div>

          <h2 className="auth-title">
            {step === 1 ? 'Create your account' : 'Organization Details'}
          </h2>
          <p className="auth-subtitle">
            {step === 1 ? 'Start your journey to zero food waste.' : 'Tell us more about how you operate.'}
          </p>

          <form onSubmit={step === 2 ? handleSubmit : (e) => e.preventDefault()} className="auth-form">

            {/* STEP 1: Personal Details */}
            {step === 1 && (
              <div className="animate-fade-in">
                <Input type="text" name="name" label="Full Name" value={formData.name} onChange={handleChange} icon={<FiUser />} required autoComplete="name" />
                <Input type="email" name="email" label="Email Address" value={formData.email} onChange={handleChange} icon={<FiMail />} required autoComplete="email" />
                <Input type="text" name="phone" label="Phone Number (10-digit)" value={formData.phone} onChange={handleChange} icon={<FiPhone />} required autoComplete="tel" />

                <div style={{ marginBottom: formData.password ? '24px' : '0' }}>
                  <Input type="password" name="password" label="Password" value={formData.password} onChange={handleChange} icon={<FiLock />} required autoComplete="new-password" />
                  {formData.password && (
                    <div className="password-meter animate-fade-in" style={{ position: 'relative', marginTop: '4px' }}>
                      <div className="password-meter__bars">
                        {[...Array(4)].map((_, i) => (
                          <div key={i} className="password-meter__bar" style={{ background: i < strength ? strengthColors[strength - 1] : 'var(--color-surface-3)' }}></div>
                        ))}
                      </div>
                      <span className="text-meta" style={{ color: strengthColors[Math.max(0, strength - 1)] }}>{strengthLabels[Math.max(0, strength - 1)]}</span>
                    </div>
                  )}
                </div>

                <Button type="button" size="lg" onClick={handleNextStep} style={{ width: '100%', marginTop: '16px' }} icon={<FiArrowRight />} iconPosition="right">
                  Next Step
                </Button>
              </div>
            )}

            {/* STEP 2: Organization Details */}
            {step === 2 && (
              <div className="animate-slide-left">
                {/* Role selection */}
                <div className="role-selector">
                  <div
                    className={`role-card ${formData.role === 'Food Provider' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, role: 'Food Provider' })}
                    role="button"
                    tabIndex={0}
                  >
                    <FiBox size={24} className="role-card__icon" />
                    <div className="role-card__title">Food Provider</div>
                    <div className="role-card__desc">Hostel mess, canteen, event</div>
                  </div>
                  <div
                    className={`role-card ${formData.role === 'NGO' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, role: 'NGO' })}
                    role="button"
                    tabIndex={0}
                  >
                    <FiHeart size={24} className="role-card__icon" />
                    <div className="role-card__title">Verified NGO</div>
                    <div className="role-card__desc">Collect and distribute food</div>
                  </div>
                </div>

                <Input type="text" name="organization" label="Organization / Mess Name" value={formData.organization} onChange={handleChange} icon={<FiBriefcase />} required />
                <Input type="textarea" name="address" label="Full Address" value={formData.address} onChange={handleChange} icon={<FiMapPin />} required />

                <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                  <Button type="button" variant="secondary" size="lg" onClick={() => setStep(1)} icon={<FiArrowLeft />} iconPosition="left">
                    Back
                  </Button>
                  <Button type="submit" size="lg" isLoading={isLoading} style={{ flex: 1 }}>
                    Complete Registration
                  </Button>
                </div>
              </div>
            )}
          </form>

          <div className="auth-footer">
            <span className="text-secondary">Already have an account? </span>
            <Link to="/login" className="text-primary font-medium hover-underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
