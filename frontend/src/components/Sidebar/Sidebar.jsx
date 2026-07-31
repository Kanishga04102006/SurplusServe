import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  FiHome, FiGrid, FiMap, FiList, FiSettings, 
  FiUsers, FiFileText, FiLogOut, FiMenu, FiChevronLeft,
  FiClock, FiGlobe
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const Sidebar = ({ isOpen, isMobile, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const roleLinks = {
    'Admin': [
      { path: '/admin',    label: 'Dashboard',     icon: <FiHome /> },
      { path: '/admin/users', label: 'Users',       icon: <FiUsers /> },
      { path: '/admin/logs',  label: 'Activity Logs', icon: <FiList /> },
      { path: '/reports',  label: 'Reports',       icon: <FiFileText /> },
      { path: '/network',  label: 'Network',       icon: <FiGlobe /> },
      { path: '/history',  label: 'History',       icon: <FiClock /> },
    ],
    'Food Provider': [
      { path: '/provider', label: 'Dashboard',     icon: <FiHome /> },
      { path: '/board',    label: 'Live Board',    icon: <FiGrid /> },
      { path: '/map',      label: 'Map View',      icon: <FiMap /> },
      { path: '/history',  label: 'History',       icon: <FiClock /> },
    ],
    'NGO': [
      { path: '/ngo',      label: 'Dashboard',     icon: <FiHome /> },
      { path: '/board',    label: 'Available Food', icon: <FiGrid /> },
      { path: '/map',      label: 'Map View',      icon: <FiMap /> },
      { path: '/history',  label: 'My Pickups',    icon: <FiClock /> },
    ]
  };

  const links = user ? roleLinks[user.role] || [] : [];
  const isActuallyCollapsed = collapsed && !isMobile;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''} ${isActuallyCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar__header">
        <div className="sidebar__brand">
          <div className="sidebar__logo">
            <span className="sidebar__logo-icon">S</span>
            {!isActuallyCollapsed && <span className="sidebar__logo-text">SurplusServe</span>}
          </div>
        </div>
        
        {isMobile ? (
          <button className="sidebar__close btn-icon btn-ghost" onClick={onClose}>
            <FiChevronLeft size={24} />
          </button>
        ) : (
          <button className="sidebar__toggle btn-icon btn-ghost" onClick={() => setCollapsed(!collapsed)}>
            <FiMenu size={20} />
          </button>
        )}
      </div>

      <nav className="sidebar__nav scroll-y">
        <ul className="sidebar__list">
          {links.map((link) => (
            <li key={link.path} className="sidebar__item">
              <NavLink 
                to={link.path} 
                end={link.path === '/admin' || link.path === '/provider' || link.path === '/ngo'}
                className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}
                onClick={isMobile ? onClose : undefined}
                title={isActuallyCollapsed ? link.label : undefined}
              >
                <span className="sidebar__icon">{link.icon}</span>
                {!isActuallyCollapsed && <span className="sidebar__text">{link.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="divider" style={{ margin: '16px 24px' }}></div>

        <ul className="sidebar__list">
          <li className="sidebar__item">
            <NavLink 
              to="/settings" 
              className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}
              onClick={isMobile ? onClose : undefined}
              title={isActuallyCollapsed ? 'Settings' : undefined}
            >
              <span className="sidebar__icon"><FiSettings /></span>
              {!isActuallyCollapsed && <span className="sidebar__text">Settings</span>}
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar__footer">
        {user && (
          <div className="sidebar__user" onClick={handleLogout} title={isActuallyCollapsed ? 'Logout' : undefined}>
            <div className="avatar avatar--sm">{user.name.charAt(0).toUpperCase()}</div>
            {!isActuallyCollapsed && (
              <div className="sidebar__user-info">
                <div className="sidebar__user-name">{user.name}</div>
                <div className="sidebar__user-role">{user.role}</div>
              </div>
            )}
            {!isActuallyCollapsed && (
              <div className="sidebar__logout-icon">
                <FiLogOut size={16} />
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
