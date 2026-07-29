import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiSettings, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './Dropdowns.css';

const ProfileDropdown = ({ onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
    onClose();
  };

  return (
    <div className="dropdown__menu profile-dropdown" ref={ref}>
      <div className="profile-dropdown__header">
        <div className="profile-dropdown__name">{user.name}</div>
        <div className="profile-dropdown__email">{user.email}</div>
      </div>
      
      <div className="dropdown__divider"></div>
      
      <div 
        className="dropdown__item" 
        onClick={() => { navigate('/profile'); onClose(); }}
      >
        <FiUser className="text-muted" /> My Profile
      </div>
      <div 
        className="dropdown__item" 
        onClick={() => { navigate('/settings'); onClose(); }}
      >
        <FiSettings className="text-muted" /> Settings
      </div>
      
      <div className="dropdown__divider"></div>
      
      <div 
        className="dropdown__item dropdown__item--danger" 
        onClick={handleLogout}
      >
        <FiLogOut /> Logout
      </div>
    </div>
  );
};

export default ProfileDropdown;
