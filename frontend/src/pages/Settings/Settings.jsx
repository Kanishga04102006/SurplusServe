import React, { useState, useEffect } from 'react';
import { FiUser, FiLock, FiSave } from 'react-icons/fi';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import { toast } from 'react-toastify';

const Settings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ name: '', phone: '', organization: '', address: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get('/auth/me');
        const u = res.data.data;
        setProfile({ name: u.name || '', phone: u.phone || '', organization: u.organization || '', address: u.address || '' });
      } catch {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await api.put('/auth/me', profile);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwords.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setSavingPw(true);
    try {
      await api.put('/auth/password', {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword
      });
      toast.success('Password changed successfully!');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to change password');
    } finally {
      setSavingPw(false);
    }
  };

  if (loading) return <div className="page-loader"><Spinner size="xl" /></div>;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '720px', margin: '0 auto', padding: 'var(--space-4) var(--space-4) var(--space-8)' }}>
      <div className="page-header">
        <Breadcrumb />
        <h1 className="page-header__title" style={{ marginTop: '8px' }}>Settings</h1>
        <p className="page-header__subtitle">Manage your profile and account security</p>
      </div>

      {/* PROFILE INFO */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div className="avatar" style={{ width: '48px', height: '48px', fontSize: '20px', flexShrink: 0 }}>
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <div className="text-section">{user?.name}</div>
            <div className="text-meta text-muted">
              {user?.email} · <span className="badge badge-neutral">{user?.role}</span>
            </div>
          </div>
        </div>

        <h3 className="text-label" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiUser /> Profile Information
        </h3>

        <form onSubmit={handleProfileSave}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <Input
              label="Full Name"
              value={profile.name}
              onChange={e => setProfile({ ...profile, name: e.target.value })}
              required
            />
            <Input
              label="Phone Number"
              value={profile.phone}
              onChange={e => setProfile({ ...profile, phone: e.target.value })}
              required
            />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <Input
              label="Organization"
              value={profile.organization}
              onChange={e => setProfile({ ...profile, organization: e.target.value })}
              required
            />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <Input
              label="Address"
              value={profile.address}
              onChange={e => setProfile({ ...profile, address: e.target.value })}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label" style={{ position: 'static', fontSize: 'var(--text-label)', marginBottom: '6px', display: 'block' }}>
              Email Address
            </label>
            <input
              type="email"
              className="form-control"
              value={user?.email}
              disabled
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            />
            <span className="text-meta text-muted" style={{ marginTop: '4px', display: 'block' }}>
              Email cannot be changed.
            </span>
          </div>

          <Button type="submit" icon={<FiSave />} isLoading={savingProfile}>
            Save Profile
          </Button>
        </form>
      </div>

      {/* CHANGE PASSWORD */}
      <div className="card">
        <h3 className="text-label" style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiLock /> Change Password
        </h3>

        <form onSubmit={handlePasswordSave}>
          {/* Input with type="password" — eye toggle is built into Input itself */}
          <div style={{ marginBottom: '16px' }}>
            <Input
              label="Current Password"
              type="password"
              value={passwords.currentPassword}
              onChange={e => setPasswords({ ...passwords, currentPassword: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <Input
              label="New Password"
              type="password"
              value={passwords.newPassword}
              onChange={e => setPasswords({ ...passwords, newPassword: e.target.value })}
              required
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={passwords.confirmPassword}
              onChange={e => setPasswords({ ...passwords, confirmPassword: e.target.value })}
              required
            />
          </div>

          <Button type="submit" variant="secondary" icon={<FiLock />} isLoading={savingPw}>
            Update Password
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
